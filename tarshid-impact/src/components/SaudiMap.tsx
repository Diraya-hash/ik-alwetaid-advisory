'use client';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Globe2, MapPin, RotateCcw } from 'lucide-react';
import { useI18n } from '@/i18n/context';
import { REGION_SHAPES, MAP_W, MAP_H } from '@/data/geo.generated';
import { PROJECTS } from '@/data/projects';
import type { Project, RegionId } from '@/data/types';
import { regionCounts, regionStats } from '@/lib/analytics';
import { project } from '@/lib/geo';
import { cx, energy, num } from '@/lib/format';
import { Section, BasisBadge } from './ui';

function ProjectRow({ p }: { p: Project }) {
  const { t, L, lang } = useI18n();
  return (
    <li>
      <Link href={`/${lang}/projects/${p.id}/`} className="focus-ring group flex items-start gap-3 rounded-xl border border-line bg-surface p-3 transition hover:border-emerald/60">
        <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-emerald" aria-hidden />
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-semibold leading-snug group-hover:text-emerald">{L(p.name)}</span>
          <span className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-muted">{t.sectors[p.sector]} · {t.status[p.status]} <BasisBadge basis={p.basis} /></span>
        </span>
        <ArrowUpRight className="h-4 w-4 shrink-0 text-muted group-hover:text-emerald rtl:-scale-x-100" aria-hidden />
      </Link>
    </li>
  );
}

export function SaudiMap() {
  const { t, L, lang } = useI18n();
  const [sel, setSel] = useState<RegionId | null>(null);
  const [hover, setHover] = useState<RegionId | null>(null);
  const counts = useMemo(() => regionCounts(), []);
  const max = Math.max(...Object.values(counts));

  useEffect(() => {
    const on = (e: Event) => { const d = (e as CustomEvent).detail; if (d?.type === 'map:select') setSel(d.region); };
    window.addEventListener('tarshid:tour', on);
    return () => window.removeEventListener('tarshid:tour', on);
  }, []);

  const markers = useMemo(() => {
    const m = new Map<string, { xy: [number, number]; projects: Project[]; city: string }>();
    for (const p of PROJECTS) {
      if (!p.coords) continue;
      const k = p.coords.join(',');
      const e = m.get(k) ?? { xy: project(p.coords), projects: [], city: L(p.city) };
      e.projects.push(p); m.set(k, e);
    }
    return Array.from(m.values());
  }, [L]);

  const stats = sel ? regionStats(sel) : null;
  const region = sel ? REGION_SHAPES.find((r) => r.id === sel)! : null;
  const programmes = PROJECTS.filter((p) => !p.region && p.regions);
  const unmapped = PROJECTS.filter((p) => !p.region && !p.regions);
  const fill = (id: string) => {
    const c = counts[id as RegionId] ?? 0;
    if (!c) return 'rgb(var(--c-surface2))';
    return `rgb(var(--c-emerald) / ${(0.16 + (c / max) * 0.7).toFixed(2)})`;
  };
  const nm = (id: string) => { const r = REGION_SHAPES.find((x) => x.id === id)!; return lang === 'ar' ? r.nameAr : r.nameEn; };

  return (
    <Section id="map" kicker={t.sections.map.kicker} title={t.sections.map.title} lede={t.sections.map.lede}>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <div className="card relative overflow-hidden p-3 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <p className="text-xs text-muted">{t.map.cityMarker}</p>
            {sel && <button type="button" onClick={() => setSel(null)} className="chip text-xs"><RotateCcw className="h-3.5 w-3.5" />{t.map.reset}</button>}
          </div>
          <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} className="mt-2 h-auto w-full" role="group" aria-label={t.sections.map.title} data-testid="saudi-map">
            <defs>
              <filter id="mshadow" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="0" dy="6" stdDeviation="8" floodOpacity="0.18" /></filter>
            </defs>
            <g filter="url(#mshadow)">
              {REGION_SHAPES.map((r) => {
                const active = sel === r.id;
                const dim = sel && !active;
                return (
                  <path key={r.id} d={r.d} className="region-path" data-region={r.id}
                    fill={active ? 'rgb(var(--c-gold) / 0.55)' : fill(r.id)} stroke={active ? 'rgb(var(--c-gold))' : 'rgb(var(--c-bg))'} strokeWidth={active ? 2 : 1.2} opacity={dim ? 0.55 : 1}
                    tabIndex={0} role="button" aria-pressed={active} aria-label={`${nm(r.id)} — ${num(counts[r.id as RegionId] ?? 0, lang)} ${t.map.projects}`}
                    onClick={() => setSel(active ? null : (r.id as RegionId))}
                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSel(active ? null : (r.id as RegionId)); } }}
                    onMouseEnter={() => setHover(r.id as RegionId)} onMouseLeave={() => setHover(null)} />
                );
              })}
            </g>
            {REGION_SHAPES.map((r) => (
              <text key={`t-${r.id}`} x={r.cx} y={r.cy - 10} textAnchor="middle" className={cx('pointer-events-none hidden select-none font-sans text-[13px] font-semibold sm:block', (sel === r.id || hover === r.id) ? 'fill-ink' : 'fill-muted')} style={{ paintOrder: 'stroke', stroke: 'rgb(var(--c-surface))', strokeWidth: 3 }}>
                {nm(r.id).replace(/^منطقة /, '')}
              </text>
            ))}
            {markers.map((m, i) => (
              <g key={i} className="pointer-events-none" transform={`translate(${m.xy[0]} ${m.xy[1]})`}>
                <circle r={m.projects.length > 1 ? 11 : 6} fill="rgb(var(--c-forest))" stroke="rgb(var(--c-sand))" strokeWidth={1.5} />
                {m.projects.length > 1 && <text textAnchor="middle" dy="4" className="fill-white text-[11px] font-bold">{m.projects.length}</text>}
              </g>
            ))}
          </svg>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-3 px-1 text-xs text-muted">
            <div className="flex items-center gap-2">
              <span>{t.map.legend}</span>
              <span className="h-2 w-28 rounded-full bg-gradient-to-r from-emerald/15 to-emerald/85 rtl:bg-gradient-to-l" aria-hidden />
            </div>
            <span>{t.map.boundaryNote}</span>
          </div>
        </div>

        <div className="min-w-0" aria-live="polite">
          <AnimatePresence mode="wait">
            {sel && stats && region ? (
              <motion.div key={sel} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: 0.25 }} className="card p-6" data-testid="region-panel">
                <p className="kicker">{t.map.regionalIndicators}</p>
                <h3 className="mt-2 font-display text-3xl font-semibold">{lang === 'ar' ? region.nameAr : region.nameEn}</h3>
                <dl className="mt-5 grid grid-cols-2 gap-3">
                  {[
                    { k: t.map.projects, v: num(stats.projects.length, lang) },
                    { k: t.map.buildings, v: stats.buildings ? `${stats.buildingsPlus ? '>' : ''}${num(stats.buildings, lang)}` : '—' },
                    { k: t.map.annualSavings, v: stats.annualKWh ? `${energy(stats.annualKWh, lang).value} ${energy(stats.annualKWh, lang).unit}` : '—' },
                    { k: t.map.co2, v: stats.annualCo2t ? `${num(stats.annualCo2t, lang)} t` : '—' },
                  ].map((x) => (
                    <div key={x.k} className="rounded-xl bg-surface2 p-3">
                      <dt className="text-[11px] font-semibold text-muted">{x.k}</dt>
                      <dd className="mt-1 font-display text-xl font-semibold num">{x.v}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-3 text-[11px] leading-relaxed text-muted">{L({ en: 'Sums of company-announced EXPECTED annual figures for documented site projects in this region (street-lighting programmes excluded). Analytical — not an official regional total.', ar: 'مجاميع الأرقام السنوية المتوقعة المعلنة للمشاريع الموقعية الموثقة في المنطقة (باستثناء برامج الإنارة). تحليلية — وليست إجماليًا رسميًا للمنطقة.' })}</p>
                {stats.projects.length ? (
                  <ul className="mt-5 max-h-[340px] space-y-2 overflow-y-auto pe-1">{stats.projects.map((p) => <ProjectRow key={p.id} p={p} />)}</ul>
                ) : <p className="mt-5 text-sm text-muted">{t.map.noProjects}</p>}
                {stats.programmes.length > 0 && (
                  <div className="mt-5">
                    <p className="text-xs font-semibold text-muted">{t.map.alsoCovered}</p>
                    <ul className="mt-2 space-y-2">{stats.programmes.map((p) => <ProjectRow key={p.id} p={p} />)}</ul>
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div key="none" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-5">
                <div className="card p-6">
                  <p className="flex items-center gap-2 font-display text-2xl font-semibold"><MapPin className="h-5 w-5 text-emerald" />{t.map.selectRegion}</p>
                  <ul className="mt-4 grid grid-cols-2 gap-2">
                    {[...REGION_SHAPES].sort((a, b) => (counts[b.id as RegionId] ?? 0) - (counts[a.id as RegionId] ?? 0)).map((r) => (
                      <li key={r.id}>
                        <button type="button" onClick={() => setSel(r.id as RegionId)} className="focus-ring flex w-full items-center justify-between rounded-lg px-3 py-2 text-start text-sm hover:bg-surface2" data-testid={`region-btn-${r.id}`}>
                          <span>{lang === 'ar' ? r.nameAr : r.nameEn}</span><span className="num text-xs font-semibold text-muted">{num(counts[r.id as RegionId] ?? 0, lang)}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="card p-6">
                  <p className="flex items-center gap-2 text-sm font-semibold"><Globe2 className="h-4 w-4 text-gold" />{t.map.nationwide}</p>
                  <ul className="mt-3 space-y-2">{[...programmes, ...unmapped.filter((p) => p.status === 'program')].map((p) => <ProjectRow key={p.id} p={p} />)}</ul>
                  <p className="mt-5 text-sm font-semibold">{t.map.unmapped}</p>
                  <ul className="mt-3 space-y-2">{unmapped.filter((p) => p.status !== 'program').map((p) => <ProjectRow key={p.id} p={p} />)}</ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}
