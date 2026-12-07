'use client';

import { useCallback, useEffect, useState } from 'react';

const KEY = 'baloot-progress-v1';

export interface Progress {
  /** Last step reached per lesson. */
  lessonStep: Record<string, number>;
  lessonsDone: Record<string, boolean>;
  /** Best quiz score per lesson (number correct). */
  quizBest: Record<string, number>;
  /** Scenario ids answered with a best card. */
  scenariosSolved: Record<string, boolean>;
}

const empty: Progress = { lessonStep: {}, lessonsDone: {}, quizBest: {}, scenariosSolved: {} };

function read(): Progress {
  if (typeof window === 'undefined') return empty;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as Partial<Progress>;
    return { ...empty, ...parsed };
  } catch {
    return empty;
  }
}

function write(p: Progress) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(p));
    window.dispatchEvent(new Event('baloot-progress'));
  } catch {
    // Storage can be unavailable (private mode); progress just won't persist.
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<Progress>(empty);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const sync = () => setProgress(read());
    sync();
    setLoaded(true);
    window.addEventListener('baloot-progress', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('baloot-progress', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const update = useCallback((fn: (p: Progress) => Progress) => {
    write(fn(read()));
  }, []);

  const reset = useCallback(() => write(empty), []);

  return { progress, loaded, update, reset };
}
