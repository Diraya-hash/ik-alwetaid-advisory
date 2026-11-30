'use client';
import { useMemo, useState } from 'react';
import { Award, BadgeCheck, Building, Crown, ShieldAlert, Sparkles, Users } from 'lucide-react';
import { useI18n } from '@/i18n/context';
import { ACHIEVEMENTS } from '@/data/recognition';
import type { Achievement, AchievementType } from '@/data/types';
import { cx, date } from '@/lib/format';
import { Dialog, FilterChips, Reveal, Section, SourceList } from './ui';

const ICON: Record<AchievementType, typeof Award> = { award: Award, iso: BadgeCheck, workplace: Users, mandate: Crown, milestone: Sparkles, leed: Building };
const TYPES: AchievementType[] = ['award', 'iso', 'workplace', 'mandate', 'milestone', 'leed'];

function Medallion({ a }: { a: Achievement }) {
  const Icon = ICON[a.type];
  const muted = a.status !== 'confirmed';
  return (
    <div className="relative grid aspect-square w-24 place-items-center">
      <svg viewBox="0 0 100 100" className="absolute inset-0" aria-hidden>
        <defs>
          <linearGradient id={`md-${a.id}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={muted ? '#8a948f' : '#e6cf8f'} /><stop offset="1" stopColor={muted ? '#5b6660' : '#96702a'} /></linearGradient>
        </defs>
        {Array.from({ length: 24 }).map((_, i) => { const r = (i / 24) * Math.PI * 2; return <line key={i} x1={50 + Math.cos(r) * 40} y1={50 + Math.sin(r) * 40} x2={50 + Math.cos(r) * 47} y2={50 + Math.sin(r) * 47} stroke={`url(#md-${a.id})`} strokeWidth="2" strokeDasharray={muted ? '2 2' : undefined} />; })}
        <circle cx="50" cy="50" r="36" fill="none" stroke={`url(#md-${a.id})`} strokeWidth="2.5" strokeDasharray={muted ? '4 3' : undefined} />
        <circle cx="50" cy="50" r="30" fill={`url(#md-${a.id})`} opacity={muted ? 0.15 : 0.22} />
      </svg>
      <Icon className={cx('relative h-9 w-9', muted ? 'text-muted' : 'text-gold')} aria-hidden />
    </div>
  );
}

export function Achievements() {
  const { t, L, lang } = useI18n();
  const [type, setType] = useState<AchievementType | 'all'>('all');
  const [open, setOpen] = useState<Achievement | null>(null);
  const list = useMemo(() => ACHIEVEMENTS.filter((a) => type === 'all' || a.type === type).sort((a, b) => b.year - a.year), [type]);

  return (
    <Section id="achievements" kicker={t.sections.achievements.kicker} title={t.sections.achievements.title} lede={t.sections.achievements.lede}>
      <FilterChips label={t.sections.achievements.title} value={type} onChange={setType}
        options={[{ value: 'all', label: t.achievements.all, count: ACHIEVEMENTS.length }, ...TYPES.map((ty) => ({ value: ty, label: t.achievements.types[ty], count: ACHIEVEMENTS.filter((a) => a.type === ty).length }))]} />
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((a, i) => (
          <li key={a.id} className="h-full">
            <Reveal delay={i * 0.03} className="h-full">
              <button type="button" onClick={() => setOpen(a)} data-testid={`achievement-${a.id}`}
                className={cx('focus-ring card group relative flex h-full w-full flex-col overflow-hidden p-6 text-start transition hover:-translate-y-0.5', a.status === 'confirmed' ? 'hover:border-gold/60' : 'border-dashed')}>
                <div aria-hidden className="pointer-events-none absolute -end-16 -top-16 h-40 w-40 rounded-full bg-gold/10 blur-2xl transition group-hover:bg-gold/20" />
                <div className="flex items-start justify-between gap-4">
                  <Medallion a={a} />
                  <span className="font-display text-3xl font-semibold text-muted/60 num">{a.year}</span>
                </div>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-gold [lang=ar]:tracking-normal">{t.achievements.types[a.type]}</p>
                <h3 className="mt-1 font-display text-xl font-semibold leading-snug">{L(a.title)}</h3>
                <p className="mt-2 text-sm text-muted"><span className="font-medium text-ink/80">{t.achievements.issuer}:</span> {L(a.issuer)}</p>
                <div className="mt-auto pt-4">
                  {a.status === 'confirmed' ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald"><BadgeCheck className="h-3.5 w-3.5" />{t.achievements.confirmed}</span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-warn"><ShieldAlert className="h-3.5 w-3.5" />{t.achievements[a.status]}</span>
                  )}
                </div>
              </button>
            </Reveal>
          </li>
        ))}
      </ul>

      <Dialog open={!!open} onClose={() => setOpen(null)} title={open ? L(open.title) : ''}>
        {open && (
          <div>
            <div className="flex items-center gap-4">
              <Medallion a={open} />
              <dl className="text-sm">
                <div><dt className="inline font-semibold">{L({ en: 'Year', ar: 'السنة' })}: </dt><dd className="inline num">{open.date ? date(open.date, lang) : open.year}</dd></div>
                <div className="mt-1"><dt className="inline font-semibold">{t.achievements.issuer}: </dt><dd className="inline">{L(open.issuer)}</dd></div>
                <div className="mt-1"><dt className="inline font-semibold">{L({ en: 'Status', ar: 'الحالة' })}: </dt><dd className="inline">{t.achievements[open.status]}</dd></div>
              </dl>
            </div>
            <p className="mt-5 leading-relaxed">{L(open.description)}</p>
            <div className="mt-6 border-t border-line pt-4">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">{t.sources}</p>
              <SourceList ids={open.sourceIds} />
            </div>
          </div>
        )}
      </Dialog>
    </Section>
  );
}
