'use client';
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { BookOpen, ExternalLink, Info, ShieldAlert, ShieldCheck, X } from 'lucide-react';
import { useI18n } from '@/i18n/context';
import { SOURCE_MAP, SOURCE_DATE_NOTES } from '@/data/sources';
import type { Basis, Scope, Verification } from '@/data/types';
import { cx, date as fmtDate, num } from '@/lib/format';

// ---------- Section shell ----------
export function Section({ id, kicker, title, lede, children, tone = 'bg', className }: { id: string; kicker: string; title: string; lede?: string; children: ReactNode; tone?: 'bg' | 'surface'; className?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cx('relative scroll-mt-20 py-20 sm:py-28', tone === 'surface' ? 'bg-surface2/60' : 'bg-bg', className)}>
      <div className="page">
        <Reveal>
          <p className="kicker">{kicker}</p>
          <h2 id={`${id}-title`} className="h-section mt-3 max-w-3xl">{title}</h2>
          {lede && <p className="mt-4 max-w-2xl text-base text-muted sm:text-lg">{lede}</p>}
        </Reveal>
        <div className="mt-10 sm:mt-14">{children}</div>
      </div>
    </section>
  );
}

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.6, delay, ease: [0.2, 0.7, 0.2, 1] }}>
      {children}
    </motion.div>
  );
}

// ---------- Count-up number ----------
export function CountUp({ value, digits = 0, className }: { value: number; digits?: number; className?: string }) {
  const { lang } = useI18n();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const reduce = useReducedMotion();
  // Server and first client render must match: always start at 0, then animate (or jump) after mount.
  const [v, setV] = useState(0);
  useEffect(() => {
    if (reduce) { setV(value); return; }
    if (!inView) return;
    let raf = 0; const start = performance.now(); const dur = 1400;
    const tick = (t: number) => { const k = Math.min(1, (t - start) / dur); setV(value * (1 - Math.pow(1 - k, 3))); if (k < 1) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, reduce]);
  return <span ref={ref} className={cx('num', className)} aria-label={num(value, lang, digits)}><span aria-hidden>{num(v, lang, digits)}</span></span>;
}

// ---------- Badges ----------
const scopeTone: Record<Scope, string> = {
  annual: 'border-emerald/40 bg-emerald/10 text-emerald', cumulative: 'border-gold/50 bg-gold/10 text-gold', lifetime: 'border-gold/50 bg-gold/10 text-gold',
  count: 'border-line bg-surface2 text-muted', point: 'border-line bg-surface2 text-muted', percent: 'border-line bg-surface2 text-muted',
};
export function ScopeBadge({ scope }: { scope: Scope }) {
  const { t } = useI18n();
  return <span className={cx('inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide', scopeTone[scope])}>{t.badges[scope]}</span>;
}
const basisTone: Record<Basis, string> = {
  achieved: 'bg-emerald text-white dark:text-charcoal', guaranteed: 'bg-forest text-white', expected: 'bg-sand/60 text-ink dark:bg-sand/25',
  target: 'bg-gold/20 text-gold', reported: 'bg-surface2 text-muted',
};
export function BasisBadge({ basis }: { basis: Basis }) {
  const { t } = useI18n();
  return <span className={cx('inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold', basisTone[basis])}>{t.badges[basis]}</span>;
}
export function VerifyBadge({ status }: { status: Verification }) {
  const { t } = useI18n();
  const ok = status === 'verified';
  const Icon = ok ? ShieldCheck : ShieldAlert;
  return (
    <span className={cx('inline-flex items-center gap-1 text-[11px] font-semibold', ok ? 'text-emerald' : status === 'reported' ? 'text-gold' : 'text-warn')}>
      <Icon className="h-3.5 w-3.5" aria-hidden /> {status === 'reported' ? t.badges.reported : t.badges[status]}
    </span>
  );
}
export function DerivedBadge() {
  const { t } = useI18n();
  return <span className="inline-flex items-center rounded-full border border-dashed border-muted/50 px-1.5 text-[10px] font-semibold text-muted">{t.badges.derived}</span>;
}

// ---------- Source references ----------
export function SourceList({ ids, compact }: { ids: string[]; compact?: boolean }) {
  const { t, lang } = useI18n();
  if (!ids.length) return null;
  return (
    <ul className={cx('space-y-2', compact && 'text-xs')}>
      {ids.map((id) => {
        const s = SOURCE_MAP[id];
        if (!s) return null;
        return (
          <li key={id} className="flex gap-2">
            <BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald" aria-hidden />
            <div className="min-w-0">
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="font-medium text-ink underline decoration-line underline-offset-2 hover:decoration-emerald" dir={s.lang === 'ar' ? 'rtl' : 'ltr'}>
                {s.title}
                <ExternalLink className="ms-1 inline h-3 w-3 align-baseline opacity-60" aria-hidden />
              </a>
              <div className="text-muted">
                {s.publisher} · {fmtDate(s.date, lang)} · {s.retrieval === 'direct' ? t.retrievalDirect : t.retrievalIndex}
              </div>
              {!compact && SOURCE_DATE_NOTES[id] && <div className="text-muted/80">{SOURCE_DATE_NOTES[id]}</div>}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/** Compact "i" trigger that reveals sources in a popover. */
export function SourcePopover({ ids, label }: { ids: string[]; label?: string }) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onDoc); document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDoc); document.removeEventListener('keydown', onKey); };
  }, [open]);
  if (!ids.length) return null;
  return (
    <div ref={ref} className="relative inline-block">
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)} className="focus-ring inline-flex items-center gap-1 rounded-full text-xs font-medium text-muted hover:text-emerald">
        <Info className="h-3.5 w-3.5" aria-hidden /> {label ?? `${t.source}${ids.length > 1 ? ` (${ids.length})` : ''}`}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div id={id} role="dialog" aria-label={t.sources} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 4 }} transition={{ duration: 0.15 }}
            className="absolute start-0 z-40 mt-2 w-[min(22rem,80vw)] rounded-xl border border-line bg-surface p-4 text-sm shadow-card">
            <SourceList ids={ids} compact />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ---------- Dialog ----------
export function Dialog({ open, onClose, title, children, wide }: { open: boolean; onClose: () => void; title: string; children: ReactNode; wide?: boolean }) {
  const { t, dir } = useI18n();
  const panel = useRef<HTMLDivElement>(null);
  const titleId = useId();
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    panel.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab' && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])');
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; prev?.focus(); };
  }, [open, onClose]);
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[70] flex items-end justify-center bg-charcoal/60 p-0 backdrop-blur-sm sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
          <motion.div ref={panel} dir={dir} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby={titleId}
            initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }} transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className={cx('relative max-h-[88vh] w-full overflow-y-auto rounded-t-3xl border border-line bg-surface p-6 shadow-2xl outline-none sm:rounded-3xl sm:p-8', wide ? 'sm:max-w-3xl' : 'sm:max-w-xl')}>
            <div className="flex items-start justify-between gap-4">
              <h3 id={titleId} className="font-display text-2xl font-semibold leading-snug">{title}</h3>
              <button type="button" onClick={onClose} className="focus-ring -m-2 rounded-full p-2 text-muted hover:text-ink" aria-label={t.close}><X className="h-5 w-5" /></button>
            </div>
            <div className="mt-4">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function NotVerified({ className }: { className?: string }) {
  const { t } = useI18n();
  return <span className={cx('inline-flex items-center gap-1.5 font-semibold text-warn', className)}><ShieldAlert className="h-4 w-4" aria-hidden />{t.notVerified}</span>;
}

export function FilterChips<T extends string>({ options, value, onChange, label }: { options: { value: T; label: string; count?: number }[]; value: T; onChange: (v: T) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button key={o.value} type="button" className="chip" aria-pressed={value === o.value} onClick={() => onChange(o.value)}>
          {o.label}{typeof o.count === 'number' && <span className="num text-xs opacity-70">{o.count}</span>}
        </button>
      ))}
    </div>
  );
}
