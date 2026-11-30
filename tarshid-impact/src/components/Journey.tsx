'use client';
import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Award, BadgeCheck, Building2, Flag, Handshake, Lightbulb, Sparkles, Sun } from 'lucide-react';
import { useI18n } from '@/i18n/context';
import { MILESTONES } from '@/data/milestones';
import { PROJECT_MAP } from '@/data/projects';
import type { Milestone, MilestoneCategory, Sector } from '@/data/types';
import { Dialog, FilterChips, Section, SourceList } from './ui';
import { SectorArt, hash } from './SectorArt';
import { cx, date } from '@/lib/format';

const CAT_ICON: Record<MilestoneCategory, typeof Flag> = { establishment: Flag, program: Lightbulb, project: Building2, award: Award, certification: BadgeCheck, partnership: Handshake, 'clean-energy': Sun, milestone: Sparkles };
const CAT_SECTOR: Record<MilestoneCategory, Sector> = { establishment: 'government', program: 'street-lighting', project: 'government', award: 'street-lighting', certification: 'commercial', partnership: 'commercial', 'clean-energy': 'renewable', milestone: 'renewable' };
const CATS: MilestoneCategory[] = ['establishment', 'program', 'project', 'clean-energy', 'partnership', 'award', 'certification', 'milestone'];

function artSector(m: Milestone): Sector {
  return m.projectId ? PROJECT_MAP[m.projectId]?.sector ?? CAT_SECTOR[m.category] : CAT_SECTOR[m.category];
}

function Detail({ m }: { m: Milestone }) {
  const { t, L, lang } = useI18n();
  const Icon = CAT_ICON[m.category];
  return (
    <div>
      <div className="relative aspect-[16/8] overflow-hidden rounded-2xl">
        <SectorArt sector={artSector(m)} seed={hash(m.id)} />
        <span className="absolute bottom-2 end-2 rounded-full bg-black/40 px-2 py-0.5 text-[10px] text-white/80">{L({ en: 'Illustration', ar: 'رسم توضيحي' })}</span>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-2 text-sm">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald/10 px-2.5 py-1 font-semibold text-emerald"><Icon className="h-4 w-4" aria-hidden />{t.milestoneCats[m.category]}</span>
        <span className="num font-semibold text-muted">{date(m.date, lang)}</span>
      </div>
      <p className="mt-4 leading-relaxed text-ink/90">{L(m.description)}</p>
      {m.projectId && PROJECT_MAP[m.projectId] && (
        <Link href={`/${lang}/projects/${m.projectId}/`} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-emerald hover:underline">{t.relatedProject}<ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" /></Link>
      )}
      <div className="mt-6 border-t border-line pt-4">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">{t.sources}</p>
        <SourceList ids={m.sourceIds} />
      </div>
    </div>
  );
}

export function Journey() {
  const { t, L, lang } = useI18n();
  const [cat, setCat] = useState<MilestoneCategory | 'all'>('all');
  const [sel, setSel] = useState<string>(MILESTONES[0].id);
  const [dialog, setDialog] = useState(false);
  const listRef = useRef<HTMLOListElement>(null);

  const list = useMemo(() => MILESTONES.filter((m) => cat === 'all' || m.category === cat), [cat]);
  const years = useMemo(() => Array.from(new Set(MILESTONES.map((m) => m.date.slice(0, 4)))).sort(), []);
  const selected = MILESTONES.find((m) => m.id === sel) ?? list[0];

  useEffect(() => {
    if (!list.some((m) => m.id === sel) && list[0]) setSel(list[0].id);
  }, [list, sel]);

  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent).detail;
      if (d?.type === 'journey:select') { setCat('all'); setSel(d.milestone); }
    };
    window.addEventListener('tarshid:tour', on);
    return () => window.removeEventListener('tarshid:tour', on);
  }, []);

  const jumpYear = (y: string) => {
    const first = list.find((m) => m.date.startsWith(y));
    if (!first) return;
    setSel(first.id);
    listRef.current?.querySelector<HTMLElement>(`[data-id="${first.id}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  const counts = Object.fromEntries(CATS.map((c) => [c, MILESTONES.filter((m) => m.category === c).length]));

  return (
    <Section id="journey" tone="surface" kicker={t.sections.journey.kicker} title={t.sections.journey.title} lede={t.sections.journey.lede}>
      <FilterChips label={L({ en: 'Filter milestones by category', ar: 'تصفية المحطات حسب الفئة' })} value={cat} onChange={setCat}
        options={[{ value: 'all', label: t.allCategories, count: MILESTONES.length }, ...CATS.map((c) => ({ value: c, label: t.milestoneCats[c], count: counts[c] }))]} />

      {/* Year rail */}
      <div className="relative mt-8 overflow-x-auto pb-2">
        <div className="relative flex min-w-[640px] items-center justify-between px-2">
          <div aria-hidden className="absolute inset-x-2 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-emerald/20 via-emerald to-gold rtl:bg-gradient-to-l" />
          {years.map((y) => {
            const has = list.some((m) => m.date.startsWith(y));
            const active = selected?.date.startsWith(y);
            return (
              <button key={y} type="button" onClick={() => jumpYear(y)} disabled={!has} aria-current={active ? 'true' : undefined}
                className={cx('focus-ring relative z-10 rounded-full border px-3 py-1.5 text-sm font-semibold num transition', active ? 'border-gold bg-gold text-white dark:text-charcoal' : has ? 'border-line bg-surface text-ink hover:border-emerald' : 'border-line/50 bg-surface2 text-muted/50')}>
                {y}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        <ol ref={listRef} className="relative max-h-[640px] space-y-3 overflow-y-auto pe-2 ps-6" aria-label={t.sections.journey.title}>
          <div aria-hidden className="absolute bottom-0 start-2 top-0 w-px bg-line" />
          {list.map((m) => {
            const Icon = CAT_ICON[m.category];
            const active = m.id === selected?.id;
            return (
              <li key={m.id} data-id={m.id} className="relative">
                <span aria-hidden className={cx('absolute -start-[22px] top-5 grid h-5 w-5 place-items-center rounded-full border-2', active ? 'border-gold bg-gold' : 'border-emerald bg-surface')} />
                <button type="button" onClick={() => { setSel(m.id); if (window.matchMedia('(max-width: 1023px)').matches) setDialog(true); }} aria-pressed={active} data-testid={`milestone-${m.id}`}
                  className={cx('focus-ring w-full rounded-2xl border p-4 text-start transition', active ? 'border-emerald bg-surface shadow-card' : 'border-transparent hover:border-line hover:bg-surface/70')}>
                  <div className="flex items-center gap-2 text-xs font-semibold text-muted">
                    <Icon className="h-3.5 w-3.5 text-emerald" aria-hidden /><span>{t.milestoneCats[m.category]}</span><span aria-hidden>·</span><span className="num">{date(m.date, lang)}</span>
                  </div>
                  <p className="mt-1.5 font-semibold leading-snug">{L(m.title)}</p>
                </button>
              </li>
            );
          })}
        </ol>

        <div className="hidden lg:block">
          <div className="card sticky top-24 p-6">
            <AnimatePresence mode="wait">
              {selected && (
                <motion.div key={selected.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}>
                  <h3 className="mb-4 font-display text-2xl font-semibold leading-snug">{L(selected.title)}</h3>
                  <Detail m={selected} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {selected && (
        <Dialog open={dialog} onClose={() => setDialog(false)} title={L(selected.title)}>
          <Detail m={selected} />
        </Dialog>
      )}
    </Section>
  );
}
