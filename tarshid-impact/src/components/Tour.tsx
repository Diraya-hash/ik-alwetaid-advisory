'use client';
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play, X } from 'lucide-react';
import { TOUR } from '@/data/tour';
import { useI18n } from '@/i18n/context';

interface TourCtx { active: boolean; start: () => void; stop: () => void }
const Ctx = createContext<TourCtx>({ active: false, start: () => {}, stop: () => {} });
export const useTour = () => useContext(Ctx);

const FLAG = 'tarshid-tour-pending';

export function TourProvider({ children }: { children: ReactNode }) {
  const { lang } = useI18n();
  const router = useRouter();
  const pathname = usePathname();
  const [active, setActive] = useState(false);
  const isHome = /^\/(en|ar)\/?$/.test(pathname ?? '');

  const start = useCallback(() => {
    if (!isHome) {
      try { sessionStorage.setItem(FLAG, '1'); } catch {}
      router.push(`/${lang}/`);
      return;
    }
    setActive(true);
  }, [isHome, lang, router]);
  const stop = useCallback(() => setActive(false), []);

  useEffect(() => {
    if (!isHome) return;
    try { if (sessionStorage.getItem(FLAG)) { sessionStorage.removeItem(FLAG); setTimeout(() => setActive(true), 400); } } catch {}
  }, [isHome]);

  return (
    <Ctx.Provider value={{ active, start, stop }}>
      {children}
      <AnimatePresence>{active && <TourOverlay onExit={stop} />}</AnimatePresence>
    </Ctx.Provider>
  );
}

function TourOverlay({ onExit }: { onExit: () => void }) {
  const { t, L, dir } = useI18n();
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [elapsed, setElapsed] = useState(0);
  const step = TOUR[i];
  const last = useRef<number | null>(null);

  // Scroll to the section and broadcast the step action.
  useEffect(() => {
    setElapsed(0);
    const el = document.getElementById(step.target);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    el?.classList.add('tour-active');
    if (step.action) window.dispatchEvent(new CustomEvent('tarshid:tour', { detail: step.action }));
    return () => el?.classList.remove('tour-active');
  }, [step]);

  // Timer
  useEffect(() => {
    if (!playing) { last.current = null; return; }
    let raf = 0;
    const tick = (now: number) => {
      if (last.current !== null) setElapsed((e) => e + (now - last.current!) / 1000);
      last.current = now;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); last.current = null; };
  }, [playing]);

  useEffect(() => {
    if (elapsed >= step.seconds) {
      if (i < TOUR.length - 1) setI(i + 1); else { setPlaying(false); setElapsed(step.seconds); }
    }
  }, [elapsed, step.seconds, i]);

  const next = useCallback(() => setI((v) => Math.min(TOUR.length - 1, v + 1)), []);
  const prev = useCallback(() => setI((v) => Math.max(0, v - 1)), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      const fwd = dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
      const back = dir === 'rtl' ? 'ArrowRight' : 'ArrowLeft';
      if (e.key === fwd) { e.preventDefault(); next(); }
      else if (e.key === back) { e.preventDefault(); prev(); }
      else if (e.key === ' ') { e.preventDefault(); setPlaying((p) => !p); }
      else if (e.key === 'Escape') onExit();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [dir, next, prev, onExit]);

  const totalSeconds = TOUR.reduce((a, s) => a + s.seconds, 0);
  const doneBefore = TOUR.slice(0, i).reduce((a, s) => a + s.seconds, 0);
  const overall = Math.min(1, (doneBefore + Math.min(elapsed, step.seconds)) / totalSeconds);
  const Back = dir === 'rtl' ? ChevronRight : ChevronLeft;
  const Fwd = dir === 'rtl' ? ChevronLeft : ChevronRight;

  return (
    <motion.div dir={dir} role="region" aria-label={t.tourUi.title} data-testid="tour"
      initial={{ y: 120, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 120, opacity: 0 }} transition={{ type: 'spring', damping: 26, stiffness: 240 }}
      className="fixed inset-x-0 bottom-0 z-[60] p-3 sm:p-5">
      <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-[#0b1d17]/95 text-[#ece8df] shadow-2xl backdrop-blur-md">
        <div className="h-1 w-full bg-white/10"><div className="h-full bg-[rgb(214_177_96)] transition-[width] duration-200" style={{ width: `${overall * 100}%` }} /></div>
        <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:gap-6 sm:p-6">
          <div className="min-w-0 flex-1" aria-live="polite">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[rgb(214_177_96)]">
              {t.tourUi.title} · {t.tourUi.step} {i + 1} {t.tourUi.of} {TOUR.length}
            </p>
            <h3 className="mt-1 font-display text-xl font-semibold sm:text-2xl">{L(step.title)}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#ece8df]/80 sm:text-[15px]">{L(step.narration)}</p>
            <p className="mt-2 hidden text-[11px] text-[#ece8df]/45 sm:block">{t.tourUi.hint}</p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button type="button" onClick={prev} disabled={i === 0} aria-label={t.tourUi.prev} className="grid h-10 w-10 place-items-center rounded-full border border-white/15 hover:bg-white/10 disabled:opacity-30"><Back className="h-5 w-5" /></button>
            <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? t.tourUi.pause : t.tourUi.play} className="grid h-12 w-12 place-items-center rounded-full bg-[rgb(214_177_96)] text-[#0b1d17] hover:brightness-110">{playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}</button>
            <button type="button" onClick={next} disabled={i === TOUR.length - 1} aria-label={t.tourUi.next} className="grid h-10 w-10 place-items-center rounded-full border border-white/15 hover:bg-white/10 disabled:opacity-30"><Fwd className="h-5 w-5" /></button>
            <button type="button" onClick={onExit} aria-label={t.tourUi.exit} className="ms-1 grid h-10 w-10 place-items-center rounded-full border border-white/15 hover:bg-white/10"><X className="h-5 w-5" /></button>
          </div>
        </div>
        <ol className="flex gap-1 px-5 pb-4 sm:px-6" aria-hidden>
          {TOUR.map((s, k) => (
            <li key={s.id} className="flex-1"><button type="button" tabIndex={-1} onClick={() => setI(k)} className={`h-1.5 w-full rounded-full ${k < i ? 'bg-[rgb(214_177_96)]' : k === i ? 'bg-[rgb(214_177_96)]/60' : 'bg-white/15'}`} /></li>
          ))}
        </ol>
      </div>
    </motion.div>
  );
}
