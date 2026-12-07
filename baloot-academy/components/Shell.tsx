import Link from 'next/link';
import type { ReactNode } from 'react';

export function PageHeader({ title, back, backLabel = 'رجوع' }: { title: string; back?: string; backLabel?: string }) {
  return (
    <header className="sticky top-0 z-10 -mx-4 mb-4 flex items-center gap-3 bg-felt-900/85 px-4 py-3 backdrop-blur">
      {back && (
        <Link
          href={back}
          className="flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 text-sm text-felt-50 transition hover:bg-white/20"
        >
          <span aria-hidden>→</span>
          {backLabel}
        </Link>
      )}
      <h1 className="truncate text-lg font-bold text-white">{title}</h1>
    </header>
  );
}

export function Panel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <section className={`rounded-3xl bg-felt-800/70 p-4 shadow-lg ring-1 ring-white/10 sm:p-6 ${className}`}>{children}</section>;
}

export function ProgressBar({ value, max, label }: { value: number; max: number; label?: string }) {
  const pct = max === 0 ? 0 : Math.round((value / max) * 100);
  return (
    <div className="w-full" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={max} aria-label={label}>
      <div className="h-2 w-full overflow-hidden rounded-full bg-black/30">
        <div className="h-full rounded-full bg-gold-400 transition-all duration-500" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export const btn = {
  primary:
    'inline-flex items-center justify-center gap-2 rounded-2xl bg-gold-400 px-5 py-3 font-bold text-felt-950 shadow transition hover:bg-gold-300 active:scale-[.98] disabled:cursor-not-allowed disabled:opacity-40',
  ghost:
    'inline-flex items-center justify-center gap-2 rounded-2xl bg-white/10 px-5 py-3 font-bold text-white transition hover:bg-white/20 active:scale-[.98] disabled:cursor-not-allowed disabled:opacity-30',
};
