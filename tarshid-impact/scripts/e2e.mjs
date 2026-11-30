// End-to-end smoke + interaction tests against the static export in ./out.
// Usage: npm run build && npm run e2e   (SHOTS=1 to save screenshots to ./screenshots)
import http from 'node:http';
import { readFile, readdir, stat, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';
// Uses the environment's pre-installed Playwright (or a local devDependency if present).
const { chromium } = createRequire(import.meta.url)('playwright');

const ROOT = path.resolve('out');
const PORT = 4317;
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.woff': 'font/woff', '.json': 'application/json', '.svg': 'image/svg+xml', '.txt': 'text/plain' };

const server = http.createServer(async (req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let f = path.join(ROOT, p);
  if (!f.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
  try { if ((await stat(f)).isDirectory()) f = path.join(f, 'index.html'); } catch { f = f + '.html'; }
  try { const b = await readFile(f); res.writeHead(200, { 'content-type': TYPES[path.extname(f)] ?? 'application/octet-stream' }); res.end(b); }
  catch { res.writeHead(404); res.end('not found'); }
});
await new Promise((r) => server.listen(PORT, r));
const BASE = `http://localhost:${PORT}`;
const SHOTS = process.env.SHOTS === '1';
if (SHOTS) await mkdir('screenshots', { recursive: true });

const results = [];
const check = (name, ok, info = '') => { results.push({ name, ok, info }); console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${info ? ' — ' + info : ''}`); };

const browser = await chromium.launch();
async function page(opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, reducedMotion: 'reduce', ...opts });
  const pg = await ctx.newPage();
  const errors = [];
  pg.on('pageerror', (e) => errors.push(e.message));
  pg.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  return { ctx, pg, errors };
}
const shot = async (pg, name, full = false) => { if (!SHOTS) return; await pg.waitForTimeout(1500); await pg.screenshot({ path: `screenshots/${name}.png`, fullPage: full }); };

try {
  // ---------- English home ----------
  {
    const { ctx, pg, errors } = await page();
    await pg.goto(`${BASE}/en/`, { waitUntil: 'networkidle' });
    check('en: html lang/dir', (await pg.evaluate(() => [document.documentElement.lang, document.documentElement.dir].join())) === 'en,ltr');
    check('en: hero title', (await pg.locator('#hero-title').innerText()).includes('Powering efficiency'));
    await shot(pg, 'en-hero');
    for (const id of ['overview', 'journey', 'map', 'portfolio', 'achievements', 'impact', 'partnerships', 'outlook', 'data']) check(`en: section #${id}`, (await pg.locator(`#${id}`).count()) === 1);
    check('en: 7.3 TWh KPI present', (await pg.locator('[data-testid="kpi-k-annual-savings"]').innerText()).includes('TWh'));
    check('en: unverified cumulative shown', (await pg.locator('[data-testid="gap-k-cumulative-savings"]').innerText()).includes('Data not publicly verified'));
    await pg.locator('#overview').scrollIntoViewIfNeeded(); await shot(pg, 'en-overview');

    // Source popover
    await pg.locator('[data-testid="kpi-k-annual-savings"] button[aria-expanded]').first().click();
    check('en: source popover opens', await pg.locator('[data-testid="kpi-k-annual-savings"] [role="dialog"] a[href*="spa.gov.sa"]').isVisible());
    await pg.keyboard.press('Escape');

    // Journey filter + select
    await pg.locator('#journey button[aria-pressed]', { hasText: 'Award' }).first().click();
    const ms = await pg.locator('#journey [data-testid^="milestone-"]').count();
    check('en: journey filter (awards)', ms === 2, `${ms} items`);
    await pg.locator('[data-testid="milestone-m-2023-pmi"]').click();
    await pg.waitForTimeout(700);
    check('en: journey detail shows PMI', (await pg.locator('#journey').innerText()).includes('95 street-lighting'));
    await pg.locator('#journey').scrollIntoViewIfNeeded(); await shot(pg, 'en-journey');

    // Map
    await pg.locator('[data-testid="region-btn-riyadh"]').click();
    const panel = await pg.locator('[data-testid="region-panel"]').innerText();
    check('en: map region panel (Riyadh)', panel.includes('Riyadh') && panel.includes('Saudi Broadcasting Authority'));
    await pg.locator('path[data-region="tabuk"]').dispatchEvent('click');
    await pg.waitForTimeout(600);
    check('en: map click region path (Tabuk)', (await pg.locator('[data-testid="region-panel"]').innerText()).includes('University of Tabuk'));
    await pg.locator('#map').scrollIntoViewIfNeeded(); await shot(pg, 'en-map');

    // Portfolio
    await pg.locator('[data-testid="portfolio-search"]').fill('solar');
    const c1 = await pg.locator('[data-testid^="project-card-"]').count();
    check('en: portfolio search "solar"', c1 >= 5, `${c1} results`);
    await pg.locator('[data-testid="portfolio-search"]').fill('');
    await pg.locator('#portfolio button[aria-pressed]', { hasText: 'Healthcare' }).click();
    await pg.waitForTimeout(400);
    const c2 = await pg.locator('[data-testid^="project-card-"]').count();
    check('en: portfolio sector filter (Healthcare)', c2 === 7, `${c2} results`);
    await pg.selectOption('[data-testid="portfolio-status"]', 'completed');
    await pg.waitForTimeout(400);
    const c3 = await pg.locator('[data-testid^="project-card-"]').count();
    check('en: portfolio status filter (completed healthcare)', c3 === 1, `${c3} results`);
    await pg.locator('#portfolio button', { hasText: 'Clear filters' }).click();
    await pg.locator('#portfolio').scrollIntoViewIfNeeded(); await shot(pg, 'en-portfolio');

    // Achievements dialog
    await pg.locator('[data-testid="achievement-a-pmi-2023"]').click();
    check('en: achievement dialog', await pg.locator('[role="dialog"][aria-modal="true"]').isVisible());
    await shot(pg, 'en-achievement-dialog');
    await pg.keyboard.press('Escape');
    await pg.waitForTimeout(800);
    check('en: dialog closes on Esc', (await pg.locator('[role="dialog"][aria-modal="true"]').count()) === 0);

    // Impact
    await pg.locator('#impact').scrollIntoViewIfNeeded();
    await pg.waitForTimeout(600);
    check('en: impact chart renders bars', (await pg.locator('[data-testid="impact-chart"] .recharts-bar-rectangle').count()) > 10);
    await pg.locator('[data-testid="metric-co2"]').click();
    await pg.locator('[data-testid="impact-table-toggle"]').click();
    check('en: impact table view (CO2)', (await pg.locator('#impact table tbody tr').count()) > 10);
    await pg.locator('[data-testid="impact-table-toggle"]').click();
    await shot(pg, 'en-impact');

    // Partnerships filter
    await pg.locator('#partnerships button[aria-pressed]', { hasText: 'Industrial' }).click();
    await pg.waitForTimeout(400);
    check('en: partnerships filter (industrial)', (await pg.locator('[data-testid^="partner-"]').count()) === 1);
    check('en: outlook separates official & commentary', (await pg.locator('[data-testid="outlook-official"] li').count()) === 6 && (await pg.locator('[data-testid="outlook-commentary"] li').count()) === 4);
    await pg.locator('#outlook').scrollIntoViewIfNeeded(); await shot(pg, 'en-outlook');

    // Theme toggle
    await pg.evaluate(() => window.scrollTo(0, 0));
    await pg.locator('[data-testid="theme-toggle"]').click();
    check('en: dark theme toggles', await pg.evaluate(() => document.documentElement.classList.contains('dark')));
    await pg.locator('#impact').scrollIntoViewIfNeeded(); await pg.waitForTimeout(400); await shot(pg, 'en-impact-dark');
    await pg.locator('#overview').scrollIntoViewIfNeeded(); await shot(pg, 'en-overview-dark');
    await pg.locator('[data-testid="theme-toggle"]').click();

    // Tour
    await pg.evaluate(() => window.scrollTo(0, 0));
    await pg.locator('[data-testid="hero-tour"]').click();
    await pg.waitForTimeout(800);
    check('en: tour opens', await pg.locator('[data-testid="tour"]').isVisible());
    check('en: tour step 1', (await pg.locator('[data-testid="tour"]').innerText()).includes('TARSHID at a glance'));
    await pg.keyboard.press('ArrowRight'); await pg.keyboard.press('ArrowRight');
    await pg.waitForTimeout(1200);
    check('en: tour step 3 selects Riyadh on map', (await pg.locator('[data-testid="region-panel"]').innerText()).includes('Riyadh'));
    await shot(pg, 'en-tour');
    await pg.keyboard.press('Escape');
    await pg.waitForTimeout(900);
    check('en: tour exits', (await pg.locator('[data-testid="tour"]').count()) === 0);

    // Language switch
    await pg.evaluate(() => window.scrollTo(0, 0));
    await pg.locator('[data-testid="lang-switch"]').click();
    await pg.waitForURL('**/ar/**');
    check('lang switch → /ar/', pg.url().endsWith('/ar/'));
    check('errors: none on en flows', errors.length === 0, errors.slice(0, 3).join(' | '));
    await ctx.close();
  }

  // ---------- Arabic home (RTL) ----------
  {
    const { ctx, pg, errors } = await page();
    await pg.goto(`${BASE}/ar/`, { waitUntil: 'networkidle' });
    check('ar: html lang/dir', (await pg.evaluate(() => [document.documentElement.lang, document.documentElement.dir].join())) === 'ar,rtl');
    check('ar: wrapper dir=rtl', (await pg.locator('div[dir="rtl"][lang="ar"]').count()) >= 1);
    check('ar: Arabic hero', (await pg.locator('#hero-title').innerText()).includes('نُمكّن'));
    await shot(pg, 'ar-hero');
    await pg.locator('#overview').scrollIntoViewIfNeeded(); await shot(pg, 'ar-overview');
    await pg.locator('[data-testid="region-btn-riyadh"]').click();
    check('ar: map panel Arabic', (await pg.locator('[data-testid="region-panel"]').innerText()).includes('الرياض'));
    await pg.locator('#map').scrollIntoViewIfNeeded(); await shot(pg, 'ar-map');
    await pg.locator('#impact').scrollIntoViewIfNeeded(); await pg.waitForTimeout(500); await shot(pg, 'ar-impact');
    const overflow = await pg.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    check('ar: no horizontal overflow (desktop)', overflow <= 1, `${overflow}px`);
    check('errors: none on ar flows', errors.length === 0, errors.slice(0, 3).join(' | '));
    await ctx.close();
  }

  // ---------- Project detail + data page ----------
  {
    const { ctx, pg, errors } = await page();
    await pg.goto(`${BASE}/en/projects/sar-railways/`, { waitUntil: 'networkidle' });
    const txt = await pg.locator('[data-testid="project-detail"]').innerText();
    check('detail: SAR shows lifetime separately', txt.includes('Over project lifetime') && txt.includes('105'));
    check('detail: source link', (await pg.locator('[data-testid="project-detail"] a[href="https://www.spa.gov.sa/en/N2229808"]').count()) >= 1);
    await shot(pg, 'en-project-sar', true);
    await pg.locator('[data-testid="next-project"]').click();
    await pg.waitForURL((u) => !u.toString().includes('sar-railways'), { timeout: 10000 }).catch(() => {});
    check('detail: next project navigates', /\/projects\//.test(pg.url()) && !pg.url().includes('sar-railways'));
    await pg.goto(`${BASE}/ar/projects/kamc-tabuk-phase-2/`, { waitUntil: 'networkidle' });
    check('detail: Arabic project', (await pg.locator('h1').innerText()).includes('مدينة الملك عبدالعزيز'));
    await shot(pg, 'ar-project-kamc');

    await pg.goto(`${BASE}/en/data/`, { waitUntil: 'networkidle' });
    const n = await pg.locator('[data-testid="data-table"] tbody tr').count();
    check('data: table rows', n > 150, `${n}`);
    await pg.locator('[data-testid="data-filter"]').fill('Qassim');
    const n2 = await pg.locator('[data-testid="data-table"] tbody tr').count();
    check('data: filter works', n2 > 0 && n2 < n, `${n2}`);
    const [dl] = await Promise.all([pg.waitForEvent('download'), pg.locator('[data-testid="csv-download"]').click()]);
    check('data: CSV download', dl.suggestedFilename().endsWith('.csv'));
    await shot(pg, 'en-data');
    check('errors: none on detail/data', errors.length === 0, errors.slice(0, 3).join(' | '));
    await ctx.close();
  }

  // ---------- Mobile ----------
  {
    const { ctx, pg, errors } = await page({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    for (const lang of ['en', 'ar']) {
      await pg.goto(`${BASE}/${lang}/`, { waitUntil: 'networkidle' });
      // On mobile emulation an overflowing element widens the layout viewport itself, so compare against the device width.
      const ov = await pg.evaluate(() => Math.max(document.documentElement.scrollWidth, window.innerWidth) - 390);
      check(`mobile ${lang}: no horizontal overflow`, ov <= 1, `${ov}px`);
      await shot(pg, `mobile-${lang}-hero`);
      await pg.locator('button[aria-controls="mobile-nav"]').click();
      check(`mobile ${lang}: menu opens`, await pg.locator('#mobile-nav').isVisible());
      await pg.locator('#mobile-nav a[href="#map"]').click();
      await pg.waitForTimeout(800);
      await shot(pg, `mobile-${lang}-map`);
      await pg.locator('[data-testid^="milestone-"]').first().scrollIntoViewIfNeeded();
      await pg.locator('[data-testid="milestone-m-2017-establishment"]').click();
      check(`mobile ${lang}: milestone opens dialog`, await pg.locator('[role="dialog"][aria-modal="true"]').isVisible());
      await shot(pg, `mobile-${lang}-milestone`);
      await pg.keyboard.press('Escape');
    }
    await pg.goto(`${BASE}/en/data/`, { waitUntil: 'networkidle' });
    const ov = await pg.evaluate(() => Math.max(document.documentElement.scrollWidth, window.innerWidth) - 390);
    check('mobile data: no page overflow (table scrolls inside)', ov <= 1, `${ov}px`);
    check('errors: none on mobile', errors.length === 0, errors.slice(0, 3).join(' | '));
    await ctx.close();
  }

  // ---------- Every project page renders ----------
  {
    const { ctx, pg, errors } = await page();
    const PROJECTS = (await readdir(path.join(ROOT, 'en', 'projects'))).filter((d) => !d.startsWith('.'));
    let ok = 0;
    for (const lang of ['en', 'ar']) for (const id of PROJECTS) {
      const r = await pg.goto(`${BASE}/${lang}/projects/${id}/`, { waitUntil: 'domcontentloaded' });
      if (r?.status() === 200 && (await pg.locator('[data-testid="project-detail"]').count()) === 1) ok++;
    }
    check('all project pages render (en+ar)', ok === PROJECTS.length * 2, `${ok}/${PROJECTS.length * 2}`);
    check('errors: none on project pages', errors.length === 0, errors.slice(0, 3).join(' | '));
    await ctx.close();
  }
} finally {
  await browser.close();
  server.close();
}

const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
process.exit(failed.length ? 1 : 0);
