'use client';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MapPin, Search, X } from 'lucide-react';
import { useI18n } from '@/i18n/context';
import { PROJECTS } from '@/data/projects';
import type { Project, ProjectStatus, Sector } from '@/data/types';
import { SECTORS, annualSaving, savingPercent } from '@/lib/analytics';
import { cx, date, energy, num } from '@/lib/format';
import { BasisBadge, DerivedBadge, FilterChips, Section } from './ui';
import { SectorArt, hash } from './SectorArt';

const STATUSES: ProjectStatus[] = ['completed', 'launched', 'contracted', 'study', 'program'];

export function ProjectCard({ p }: { p: Project }) {
  const { t, L, lang } = useI18n();
  const s = annualSaving(p);
  const pct = savingPercent(p);
  const e = s ? energy(s.kwh, lang) : null;
  return (
    <Link href={`/${lang}/projects/${p.id}/`} className="focus-ring card group flex h-full flex-col overflow-hidden transition hover:-translate-y-0.5 hover:border-emerald/50" data-testid={`project-card-${p.id}`}>
      <div className="relative aspect-[16/9] overflow-hidden">
        <SectorArt sector={p.sector} seed={hash(p.id)} className="transition duration-700 group-hover:scale-[1.04]" />
        <span className="absolute start-3 top-3 rounded-full bg-black/45 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">{t.sectors[p.sector]}</span>
        <span className={cx('absolute end-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-semibold backdrop-blur', p.status === 'completed' ? 'bg-emerald text-white' : 'bg-white/85 text-charcoal')}>{t.status[p.status]}</span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-semibold leading-snug group-hover:text-emerald">{L(p.name)}</h3>
        <p className="mt-1 text-sm text-muted">{L(p.client)}</p>
        <p className="mt-2 flex items-center gap-1 text-xs text-muted"><MapPin className="h-3.5 w-3.5" aria-hidden />{p.city ? L(p.city) : t.project.notMapped} · <span className="num">{date(p.statusDate, lang)}</span></p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <div>
            {pct ? (
              <p className="font-display text-2xl font-semibold text-emerald num">{num(pct.pct, lang, 1)}%</p>
            ) : e ? (
              <p className="font-display text-2xl font-semibold text-emerald num">{e.value} <span className="text-sm">{e.unit}</span></p>
            ) : p.lamps ? (
              <p className="font-display text-2xl font-semibold text-emerald num">{num(p.lamps, lang)} <span className="text-sm">{t.project.lamps}</span></p>
            ) : p.solarKW ? (
              <p className="font-display text-2xl font-semibold text-emerald num">{num(p.solarKW, lang)} <span className="text-sm">kW</span></p>
            ) : (
              <p className="text-sm font-medium text-muted">{p.buildings ? `${num(p.buildings, lang)} ${t.project.buildings}` : '—'}</p>
            )}
            <p className="mt-0.5 flex items-center gap-1 text-[11px] text-muted">{pct ? t.project.pct : e ? t.project.saving : ''}{pct?.derived && <DerivedBadge />}</p>
          </div>
          <BasisBadge basis={p.basis} />
        </div>
      </div>
    </Link>
  );
}

export function Portfolio() {
  const { t, L } = useI18n();
  const [q, setQ] = useState('');
  const [sector, setSector] = useState<Sector | 'all'>('all');
  const [status, setStatus] = useState<ProjectStatus | 'all'>('all');
  const [sort, setSort] = useState<'newest' | 'savings' | 'name'>('newest');

  useEffect(() => {
    const on = (e: Event) => setSector((e as CustomEvent).detail as Sector);
    window.addEventListener('tarshid:portfolio', on);
    return () => window.removeEventListener('tarshid:portfolio', on);
  }, []);

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const r = PROJECTS.filter((p) => (sector === 'all' || p.sector === sector) && (status === 'all' || p.status === status) && (!needle || [p.name.en, p.name.ar, p.client.en, p.client.ar, p.city?.en ?? '', p.city?.ar ?? '', p.description.en, p.description.ar].some((s) => s.toLowerCase().includes(needle))));
    return r.sort((a, b) => sort === 'newest' ? b.statusDate.localeCompare(a.statusDate) : sort === 'savings' ? (annualSaving(b)?.kwh ?? -1) - (annualSaving(a)?.kwh ?? -1) : L(a.name).localeCompare(L(b.name)));
  }, [q, sector, status, sort, L]);

  const filtered = q || sector !== 'all' || status !== 'all';

  return (
    <Section id="portfolio" tone="surface" kicker={t.sections.portfolio.kicker} title={t.sections.portfolio.title} lede={t.sections.portfolio.lede}>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <label className="relative flex-1">
            <span className="sr-only">{t.portfolio.search}</span>
            <Search className="pointer-events-none absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.portfolio.search} data-testid="portfolio-search"
              className="focus-ring w-full rounded-full border border-line bg-surface py-3 pe-4 ps-11 text-sm placeholder:text-muted" />
          </label>
          <div className="flex flex-wrap gap-3">
            <label className="flex min-w-0 items-center gap-2 text-sm">
              <span className="text-muted">{t.portfolio.status}</span>
              <select value={status} onChange={(e) => setStatus(e.target.value as ProjectStatus | 'all')} className="focus-ring min-w-0 max-w-[11rem] rounded-full border border-line bg-surface px-3 py-2 text-sm" data-testid="portfolio-status">
                <option value="all">{t.portfolio.allStatus}</option>
                {STATUSES.map((s) => <option key={s} value={s}>{t.status[s]}</option>)}
              </select>
            </label>
            <label className="flex min-w-0 items-center gap-2 text-sm">
              <span className="text-muted">{t.portfolio.sort}</span>
              <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} className="focus-ring min-w-0 max-w-[11rem] rounded-full border border-line bg-surface px-3 py-2 text-sm">
                <option value="newest">{t.portfolio.newest}</option>
                <option value="savings">{t.portfolio.savings}</option>
                <option value="name">{t.portfolio.name}</option>
              </select>
            </label>
          </div>
        </div>
        <FilterChips label={t.project.sector} value={sector} onChange={setSector}
          options={[{ value: 'all', label: t.allCategories, count: PROJECTS.length }, ...SECTORS.map((s) => ({ value: s, label: t.sectors[s], count: PROJECTS.filter((p) => p.sector === s).length }))]} />
        <div className="flex items-center justify-between text-sm text-muted">
          <p aria-live="polite" data-testid="portfolio-count"><span className="num font-semibold text-ink">{list.length}</span> {t.portfolio.results}</p>
          {filtered && <button type="button" onClick={() => { setQ(''); setSector('all'); setStatus('all'); }} className="inline-flex items-center gap-1 font-medium hover:text-ink"><X className="h-4 w-4" />{t.portfolio.clear}</button>}
        </div>
      </div>

      <motion.ul layout className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.li key={p.id} layout initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.2 }}>
              <ProjectCard p={p} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {!list.length && <p className="mt-10 text-center text-muted">{t.portfolio.empty}</p>}
    </Section>
  );
}
