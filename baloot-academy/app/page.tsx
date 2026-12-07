'use client';

import Link from 'next/link';
import { lessons } from '@/content/lessons';
import { scenarios } from '@/content/scenarios';
import { PlayingCard } from '@/components/PlayingCard';
import { ProgressBar } from '@/components/Shell';
import { useProgress } from '@/lib/progress';

export default function Home() {
  const { progress, loaded, reset } = useProgress();
  const lessonsDone = lessons.filter((l) => progress.lessonsDone[l.id]).length;
  const quizzesDone = lessons.filter((l) => progress.quizBest[l.id] !== undefined).length;
  const solved = scenarios.filter((s) => progress.scenariosSolved[s.id]).length;
  const hasProgress = lessonsDone + quizzesDone + solved > 0;
  const nextLesson = lessons.find((l) => !progress.lessonsDone[l.id]);

  const options = [
    {
      href: nextLesson ? `/learn/${nextLesson.id}/` : '/learn/',
      title: 'تعلّم الأساسيات',
      desc: '5 دروس قصيرة من أول ورقة إلى حساب النقاط',
      icon: '📖',
      stat: `${lessonsDone} من ${lessons.length} دروس`,
      value: lessonsDone,
      max: lessons.length,
    },
    {
      href: '/quiz/',
      title: 'اختبر معلوماتك',
      desc: 'أسئلة سريعة بعد كل درس مع الشرح',
      icon: '✅',
      stat: `${quizzesDone} من ${lessons.length} اختبارات`,
      value: quizzesDone,
      max: lessons.length,
    },
    {
      href: '/play/',
      title: 'جرّب اللعب',
      desc: 'مواقف من اللعب: اختر ورقتك وشوف النتيجة',
      icon: '🎯',
      stat: `${solved} من ${scenarios.length} مواقف`,
      value: solved,
      max: scenarios.length,
    },
  ];

  return (
    <div className="animate-enter pt-8 sm:pt-14">
      <div className="mb-6 flex justify-center" aria-hidden>
        <div className="flex -space-x-6 space-x-reverse">
          {(['AS', 'JH', '10D', 'KC'] as const).map((c, i) => (
            <PlayingCard key={c} id={c} size="md" className={['-rotate-12 translate-y-2', '-rotate-3', 'rotate-3', 'rotate-12 translate-y-2'][i]} />
          ))}
        </div>
      </div>

      <h1 className="text-center text-3xl font-bold leading-tight text-white sm:text-4xl">
        تعلّم <span className="text-gold-400">البلوت</span> من الصفر
      </h1>
      <p className="mx-auto mt-3 max-w-md text-center text-lg leading-8 text-felt-100">
        ما تعرف تلعب بلوت؟ تعلّمها خطوة بخطوة، من أول ورقة إلى أول مباراة.
      </p>

      <nav className="mt-8 grid gap-3" aria-label="الأقسام">
        {options.map((o, i) => (
          <Link
            key={o.href + i}
            href={o.href}
            className="group flex items-center gap-4 rounded-3xl bg-felt-800/70 p-4 ring-1 ring-white/10 transition hover:-translate-y-0.5 hover:bg-felt-700/80 hover:ring-gold-400/50"
            style={{ animationDelay: `${i * 70}ms` }}
          >
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gold-400/15 text-3xl" aria-hidden>
              {o.icon}
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex items-baseline gap-2">
                <span className="text-sm font-bold text-gold-400">{i + 1}.</span>
                <span className="text-lg font-bold text-white">{o.title}</span>
              </span>
              <span className="block text-sm text-felt-100/90">{o.desc}</span>
              {loaded && (
                <span className="mt-2 flex items-center gap-2">
                  <ProgressBar value={o.value} max={o.max} label={o.title} />
                  <span className="shrink-0 text-xs text-felt-100/80">{o.stat}</span>
                </span>
              )}
            </span>
            <span className="text-2xl text-gold-400 transition group-hover:-translate-x-1" aria-hidden>
              ←
            </span>
          </Link>
        ))}
      </nav>

      {loaded && hasProgress && (
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => {
              if (window.confirm('متأكد تبي تمسح كل تقدمك وتبدأ من جديد؟')) reset();
            }}
            className="text-sm text-felt-100/70 underline underline-offset-4 hover:text-white"
          >
            ابدأ من جديد (مسح التقدم)
          </button>
        </div>
      )}
    </div>
  );
}
