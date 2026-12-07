// End-to-end check of the static build: serves ./out, drives every page with
// Playwright on a phone and a desktop viewport, fails on console errors,
// horizontal overflow, wrong direction, or broken flows. Run after `npm run build`.
import { createServer } from 'node:http';
import { readFile, stat, mkdir } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';
import { createRequire } from 'node:module';

// Uses the locally installed Playwright, or a global one (NODE_PATH).
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const OUT = resolve('out');
const SHOTS = resolve('screenshots');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.woff': 'font/woff', '.txt': 'text/plain', '.ico': 'image/x-icon' };

const server = createServer(async (req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let file = join(OUT, p);
  try {
    if ((await stat(file)).isDirectory()) file = join(file, 'index.html');
  } catch {
    file = join(OUT, '404.html');
    res.statusCode = 404;
  }
  try {
    res.setHeader('Content-Type', TYPES[extname(file)] ?? 'application/octet-stream');
    res.end(await readFile(file));
  } catch {
    res.statusCode = 404;
    res.end('not found');
  }
});
await new Promise((r) => server.listen(0, r));
const BASE = `http://localhost:${server.address().port}`;
await mkdir(SHOTS, { recursive: true });

const failures = [];
const check = (cond, msg) => {
  if (!cond) failures.push(msg);
};

const browser = await chromium.launch();
const viewports = [
  { name: 'mobile', viewport: { width: 375, height: 740 } },
  { name: 'desktop', viewport: { width: 1280, height: 860 } },
];

for (const vp of viewports) {
  const ctx = await browser.newContext({ viewport: vp.viewport, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(String(e)));
  const shot = async (n) => { await page.waitForTimeout(450); await page.screenshot({ path: join(SHOTS, `${vp.name}-${n}.png`), fullPage: true }); };
  const noOverflow = async (where) => {
    const o = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    check(o <= 1, `[${vp.name}] horizontal overflow ${o}px on ${where}`);
  };

  // Home
  await page.goto(BASE + '/');
  check((await page.getAttribute('html', 'dir')) === 'rtl', 'html dir is not rtl');
  check((await page.getAttribute('html', 'lang')) === 'ar', 'html lang is not ar');
  check(await page.getByText('تعلّم البلوت من الصفر').isVisible().catch(() => false) || (await page.locator('h1').innerText()).includes('البلوت'), 'home title missing');
  check(await page.getByText('ما تعرف تلعب بلوت؟').isVisible(), 'home subtitle missing');
  for (const t of ['تعلّم الأساسيات', 'اختبر معلوماتك', 'جرّب اللعب']) check(await page.getByRole('link', { name: new RegExp(t) }).isVisible(), `home option ${t}`);
  await noOverflow('home');
  await shot('01-home');

  // Lessons: go through all 5 lessons completely
  await page.goto(BASE + '/learn/');
  await noOverflow('learn index');
  await shot('02-learn-index');
  const lessonIds = ['cards', 'game', 'play', 'projects', 'scoring'];
  for (const id of lessonIds) {
    await page.goto(`${BASE}/learn/${id}/`);
    let steps = 0;
    while (steps < 30) {
      await noOverflow(`lesson ${id} step ${steps}`);
      if (id === 'cards' && steps === 0) await shot('03-lesson-step1');
      if (id === 'cards' && steps === 4) await shot('04-lesson-ranking');
      if (id === 'play' && steps === 4) await shot('05-lesson-trick');
      const nextBtn = page.getByRole('button', { name: /التالي|أنهيت الدرس/ });
      const label = await nextBtn.innerText();
      await nextBtn.click();
      steps++;
      if (label.includes('أنهيت')) break;
    }
    check(await page.getByText('خلصت الدرس!').isVisible(), `lesson ${id} did not finish`);
  }
  await shot('06-lesson-done');
  // Back/previous button works
  await page.goto(`${BASE}/learn/cards/`);
  await page.getByRole('button', { name: /أعد الدرس/ }).click().catch(() => {});
  await page.getByRole('button', { name: /التالي/ }).click();
  await page.getByRole('button', { name: /السابق/ }).click();
  check((await page.getByText(/^1 \/ \d+$/).count()) > 0, 'previous button did not go back');

  // Progress persisted
  await page.goto(BASE + '/learn/');
  check((await page.locator('text=✓').count()) >= 5, 'lessons not marked done after finishing');

  // Quizzes: answer each question (first option), verify feedback, finish, retry
  for (const id of lessonIds) {
    await page.goto(`${BASE}/quiz/${id}/`);
    for (let i = 0; i < 6; i++) {
      const next = page.getByRole('button', { name: /السؤال التالي|شوف النتيجة/ });
      check(await next.isDisabled(), `quiz ${id}: next enabled before answering`);
      await page.locator('[role=listitem]').first().click();
      check(await page.getByText(/إجابة صحيحة!|إجابة غلط/).isVisible(), `quiz ${id}: no feedback`);
      if (id === 'cards' && i === 2) await shot('07-quiz-feedback');
      const label = await next.innerText();
      await next.click();
      if (label.includes('النتيجة')) break;
    }
    check(await page.getByTestId('quiz-score').isVisible(), `quiz ${id}: no score`);
    await noOverflow(`quiz ${id} result`);
    await page.getByRole('button', { name: 'أعد الاختبار' }).click();
    check(await page.getByText(/سؤال 1 من/).isVisible(), `quiz ${id}: retry failed`);
  }
  await page.goto(BASE + '/quiz/');
  check((await page.getByText(/أفضل نتيجة/).count()) === 5, 'quiz best scores not saved');
  await shot('08-quiz-index');

  // Play: illegal card first in scenario 1 (KS while hearts led)
  await page.goto(BASE + '/play/');
  await noOverflow('play');
  await shot('09-play-start');
  await page.locator('[data-card="KS"]').click();
  check(await page.getByText(/ما يصير ترمي/).isVisible(), 'illegal card not rejected');
  await shot('10-play-illegal');
  // hint toggle
  await page.getByRole('button', { name: /تلميح/ }).click();
  await page.getByRole('button', { name: /إخفاء التلميح/ }).click();
  // wrong-but-legal then retry
  await page.locator('[data-card="8H"]').click();
  check(await page.getByTestId('verdict').isVisible(), 'no verdict for legal card');
  await page.getByRole('button', { name: 'حاول مرة ثانية' }).click();
  // Go through all scenarios by clicking cards until a verdict appears
  for (let s = 0; s < 20; s++) {
    const cards = page.locator('[data-card]');
    const n = await cards.count();
    for (let i = 0; i < n; i++) {
      await cards.nth(i).click();
      if (await page.getByTestId('verdict').isVisible()) break;
    }
    check(await page.getByTestId('verdict').isVisible(), `scenario ${s + 1}: no legal card produced a verdict`);
    if (s === 5) await shot('11-play-verdict');
    await noOverflow(`play scenario ${s + 1}`);
    const next = page.getByRole('button', { name: /الموقف التالي|إنهاء/ });
    const label = await next.innerText();
    await next.click();
    if (label.includes('إنهاء')) break;
  }
  check(await page.getByText('خلصت كل المواقف!').isVisible(), 'play did not finish');
  await shot('12-play-done');

  // Home shows progress + reset
  await page.goto(BASE + '/');
  await shot('13-home-progress');
  page.once('dialog', (d) => d.accept());
  await page.getByRole('button', { name: /ابدأ من جديد/ }).click();
  await page.waitForTimeout(100);
  check(!(await page.getByRole('button', { name: /ابدأ من جديد/ }).isVisible()), 'reset did not clear progress');

  // 404
  await page.goto(BASE + '/nope/');
  check(await page.getByText('الصفحة مو موجودة').isVisible(), '404 page missing');

  const realErrors = errors.filter((e) => !e.includes('404'));
  check(realErrors.length === 0, `[${vp.name}] console errors: ${realErrors.join(' | ')}`);
  await ctx.close();
}

await browser.close();
server.close();
if (failures.length) {
  console.error('E2E FAILED:\n- ' + failures.join('\n- '));
  process.exit(1);
}
console.log('E2E passed on mobile and desktop. Screenshots in ./screenshots');
