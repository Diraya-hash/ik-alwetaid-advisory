'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { getLesson, lessons } from '@/content/lessons';
import { LessonBlock } from '@/components/LessonBlocks';
import { btn, PageHeader, Panel, ProgressBar } from '@/components/Shell';
import { useProgress } from '@/lib/progress';

export function LessonView({ lessonId }: { lessonId: string }) {
  const lesson = getLesson(lessonId)!;
  const { progress, loaded, update } = useProgress();
  const [step, setStep] = useState(0);
  const [finished, setFinished] = useState(false);
  const resumed = useRef(false);
  const total = lesson.steps.length;

  // Resume where the learner stopped, once storage is read.
  useEffect(() => {
    if (!loaded || resumed.current) return;
    resumed.current = true;
    const saved = progress.lessonStep[lessonId];
    if (saved !== undefined && saved < total && !progress.lessonsDone[lessonId]) setStep(saved);
  }, [loaded, progress, lessonId, total]);

  const go = (next: number) => {
    if (next >= total) {
      setFinished(true);
      update((p) => ({ ...p, lessonsDone: { ...p.lessonsDone, [lessonId]: true }, lessonStep: { ...p.lessonStep, [lessonId]: 0 } }));
    } else {
      const n = Math.max(0, next);
      setStep(n);
      update((p) => ({ ...p, lessonStep: { ...p.lessonStep, [lessonId]: n } }));
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Arrow keys: in RTL, left arrow moves forward.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (finished) return;
      if (e.key === 'ArrowLeft') go(step + 1);
      if (e.key === 'ArrowRight' && step > 0) go(step - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const nextLesson = lessons.find((l) => l.number === lesson.number + 1);

  if (finished) {
    return (
      <div>
        <PageHeader title={`الدرس ${lesson.number}`} back="/learn/" backLabel="الدروس" />
        <Panel className="animate-pop text-center">
          <div className="mb-3 text-5xl" aria-hidden>
            🎉
          </div>
          <h2 className="text-2xl font-bold text-white">خلصت الدرس!</h2>
          <p className="mt-2 leading-8 text-felt-100">
            أنهيت «{lesson.title}». ثبّت اللي تعلمته باختبار قصير.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Link href={`/quiz/${lesson.id}/`} className={btn.primary}>
              اختبر نفسك
            </Link>
            {nextLesson ? (
              <Link href={`/learn/${nextLesson.id}/`} className={btn.ghost}>
                الدرس التالي
              </Link>
            ) : (
              <Link href="/play/" className={btn.ghost}>
                جرّب اللعب
              </Link>
            )}
          </div>
          <button type="button" onClick={() => { setFinished(false); setStep(0); }} className="mt-4 text-sm text-felt-100/70 underline underline-offset-4">
            أعد الدرس من البداية
          </button>
        </Panel>
      </div>
    );
  }

  const current = lesson.steps[step];

  return (
    <div>
      <PageHeader title={`الدرس ${lesson.number}: ${lesson.title}`} back="/learn/" backLabel="الدروس" />
      <div className="mb-4 flex items-center gap-3">
        <ProgressBar value={step + 1} max={total} label="التقدم في الدرس" />
        <span className="shrink-0 text-sm text-felt-100/80">
          {step + 1} / {total}
        </span>
      </div>

      <Panel key={step} className="animate-enter">
        <h2 className="mb-4 text-2xl font-bold text-gold-300">{current.title}</h2>
        <div className="space-y-5">
          {current.blocks.map((b, i) => (
            <LessonBlock key={i} block={b} />
          ))}
        </div>
      </Panel>

      <div className="mt-5 flex gap-3">
        <button type="button" onClick={() => go(step - 1)} disabled={step === 0} className={`${btn.ghost} flex-1`}>
          <span aria-hidden>→</span> السابق
        </button>
        <button type="button" onClick={() => go(step + 1)} className={`${btn.primary} flex-[2]`}>
          {step === total - 1 ? 'أنهيت الدرس' : 'التالي'} <span aria-hidden>←</span>
        </button>
      </div>
    </div>
  );
}
