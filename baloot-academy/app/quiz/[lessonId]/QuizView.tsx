'use client';

import Link from 'next/link';
import { useState } from 'react';
import { getLesson, lessons } from '@/content/lessons';
import { getQuiz } from '@/content/quizzes';
import { PlayingCard } from '@/components/PlayingCard';
import { btn, PageHeader, Panel, ProgressBar } from '@/components/Shell';
import { useProgress } from '@/lib/progress';

export function QuizView({ lessonId }: { lessonId: string }) {
  const quiz = getQuiz(lessonId)!;
  const lesson = getLesson(lessonId)!;
  const { update } = useProgress();
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correct, setCorrect] = useState(0);
  const [done, setDone] = useState(false);
  const total = quiz.questions.length;
  const q = quiz.questions[index];

  const choose = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === q.answer) setCorrect((c) => c + 1);
  };

  const next = () => {
    if (index + 1 >= total) {
      const score = correct;
      update((p) => ({ ...p, quizBest: { ...p.quizBest, [lessonId]: Math.max(p.quizBest[lessonId] ?? 0, score) } }));
      setDone(true);
    } else {
      setIndex(index + 1);
      setPicked(null);
    }
  };

  const restart = () => {
    setIndex(0);
    setPicked(null);
    setCorrect(0);
    setDone(false);
  };

  const nextLesson = lessons.find((l) => l.number === lesson.number + 1);

  if (done) {
    const perfect = correct === total;
    const good = correct >= Math.ceil(total * 0.6);
    return (
      <div>
        <PageHeader title={`اختبار: ${lesson.title}`} back="/quiz/" backLabel="الاختبارات" />
        <Panel className="animate-pop text-center">
          <div className="mb-2 text-5xl" aria-hidden>
            {perfect ? '🏆' : good ? '👏' : '💪'}
          </div>
          <p className="text-4xl font-bold text-gold-300" data-testid="quiz-score">
            {correct} / {total}
          </p>
          <p className="mt-2 leading-8 text-felt-100">
            {perfect ? 'ممتاز! جاوبت على كل الأسئلة صح.' : good ? 'زين! فهمت أغلب الدرس.' : 'ولا يهمك، راجع الدرس وجرّب مرة ثانية.'}
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <button type="button" onClick={restart} className={btn.ghost}>
              أعد الاختبار
            </button>
            {nextLesson ? (
              <Link href={`/learn/${nextLesson.id}/`} className={btn.primary}>
                الدرس التالي
              </Link>
            ) : (
              <Link href="/play/" className={btn.primary}>
                جرّب اللعب
              </Link>
            )}
          </div>
          <Link href={`/learn/${lesson.id}/`} className="mt-4 inline-block text-sm text-felt-100/70 underline underline-offset-4">
            راجع الدرس
          </Link>
        </Panel>
      </div>
    );
  }

  const answered = picked !== null;
  const isRight = picked === q.answer;

  return (
    <div>
      <PageHeader title={`اختبار: ${lesson.title}`} back="/quiz/" backLabel="الاختبارات" />
      <div className="mb-4 flex items-center gap-3">
        <ProgressBar value={index + (answered ? 1 : 0)} max={total} label="التقدم في الاختبار" />
        <span className="shrink-0 text-sm text-felt-100/80">
          سؤال {index + 1} من {total}
        </span>
      </div>

      <Panel key={index} className="animate-enter">
        <h2 className="text-xl font-bold leading-9 text-white">{q.question}</h2>
        {q.cards && (
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {q.cards.map((c) => (
              <PlayingCard key={c} id={c} size="md" />
            ))}
          </div>
        )}

        <div className="mt-5 grid gap-2" role="list">
          {q.options.map((opt, i) => {
            const state = !answered ? 'idle' : i === q.answer ? 'right' : i === picked ? 'wrong' : 'other';
            const cls = {
              idle: 'bg-white/10 hover:bg-white/20 ring-white/10',
              right: 'bg-emerald-500/25 ring-emerald-400 text-white',
              wrong: 'bg-rose-500/25 ring-rose-400 text-white',
              other: 'bg-white/5 ring-white/5 opacity-60',
            }[state];
            return (
              <button
                key={i}
                type="button"
                role="listitem"
                disabled={answered}
                onClick={() => choose(i)}
                className={`flex items-center justify-between gap-3 rounded-2xl px-4 py-3 text-start font-medium ring-2 transition ${cls}`}
              >
                <span>{opt}</span>
                {state === 'right' && <span aria-label="إجابة صحيحة">✓</span>}
                {state === 'wrong' && <span aria-label="إجابة خاطئة">✗</span>}
              </button>
            );
          })}
        </div>

        {answered && (
          <div
            className={`animate-pop mt-5 rounded-2xl border p-4 leading-8 ${isRight ? 'border-emerald-400/60 bg-emerald-500/10' : 'border-rose-400/60 bg-rose-500/10'}`}
            aria-live="polite"
          >
            <p className="font-bold text-white">{isRight ? 'إجابة صحيحة! 👌' : 'إجابة غلط'}</p>
            {!isRight && picked !== null && q.whyWrong?.[picked] && <p className="text-felt-50">{q.whyWrong[picked]}</p>}
            {!isRight && <p className="text-felt-50">الإجابة الصحيحة: «{q.options[q.answer]}».</p>}
            <p className="text-felt-50">{q.explanation}</p>
          </div>
        )}
      </Panel>

      <div className="mt-5">
        <button type="button" onClick={next} disabled={!answered} className={`${btn.primary} w-full`}>
          {index + 1 >= total ? 'شوف النتيجة' : 'السؤال التالي'} <span aria-hidden>←</span>
        </button>
      </div>
    </div>
  );
}
