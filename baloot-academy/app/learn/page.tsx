'use client';

import Link from 'next/link';
import { lessons } from '@/content/lessons';
import { PageHeader } from '@/components/Shell';
import { useProgress } from '@/lib/progress';

export default function LearnIndex() {
  const { progress } = useProgress();
  return (
    <div className="animate-enter">
      <PageHeader title="تعلّم الأساسيات" back="/" backLabel="الرئيسية" />
      <p className="mb-5 leading-8 text-felt-100">خمسة دروس قصيرة، كل درس يبني على اللي قبله. ابدأ من الأول وخذ وقتك.</p>
      <ol className="grid gap-3">
        {lessons.map((l) => {
          const done = progress.lessonsDone[l.id];
          const step = progress.lessonStep[l.id];
          const started = !done && step !== undefined && step > 0;
          return (
            <li key={l.id}>
              <Link
                href={`/learn/${l.id}/`}
                className="flex items-center gap-4 rounded-3xl bg-felt-800/70 p-4 ring-1 ring-white/10 transition hover:bg-felt-700/80 hover:ring-gold-400/50"
              >
                <span
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-lg font-bold ${done ? 'bg-emerald-400 text-felt-950' : 'bg-gold-400/15 text-gold-300'}`}
                >
                  {done ? '✓' : l.number}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-bold text-white">
                    الدرس {l.number}: {l.title}
                  </span>
                  <span className="block text-sm text-felt-100/85">{l.summary}</span>
                  {started && <span className="mt-1 inline-block rounded-full bg-gold-400/15 px-2 text-xs text-gold-300">كمّل من حيث وقفت</span>}
                </span>
                <span className="text-xl text-gold-400" aria-hidden>
                  ←
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
