'use client';

import Link from 'next/link';
import { lessons } from '@/content/lessons';
import { getQuiz } from '@/content/quizzes';
import { PageHeader } from '@/components/Shell';
import { useProgress } from '@/lib/progress';

export default function QuizIndex() {
  const { progress } = useProgress();
  return (
    <div className="animate-enter">
      <PageHeader title="اختبر معلوماتك" back="/" backLabel="الرئيسية" />
      <p className="mb-5 leading-8 text-felt-100">لكل درس اختبار قصير. تقدر تعيد أي اختبار كل ما تبي.</p>
      <ol className="grid gap-3">
        {lessons.map((l) => {
          const quiz = getQuiz(l.id);
          if (!quiz) return null;
          const best = progress.quizBest[l.id];
          const count = quiz.questions.length;
          const lessonDone = progress.lessonsDone[l.id];
          return (
            <li key={l.id}>
              <Link
                href={`/quiz/${l.id}/`}
                className="flex items-center gap-4 rounded-3xl bg-felt-800/70 p-4 ring-1 ring-white/10 transition hover:bg-felt-700/80 hover:ring-gold-400/50"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gold-400/15 text-2xl" aria-hidden>
                  {l.emoji}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-bold text-white">
                    اختبار الدرس {l.number}: {l.title}
                  </span>
                  <span className="block text-sm text-felt-100/85">
                    {count} أسئلة
                    {best !== undefined ? ` · أفضل نتيجة: ${best} من ${count}` : ''}
                    {!lessonDone && best === undefined ? ' · ننصحك تقرأ الدرس أول' : ''}
                  </span>
                </span>
                {best === count && <span className="rounded-full bg-emerald-400 px-2 py-0.5 text-xs font-bold text-felt-950">كاملة</span>}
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
