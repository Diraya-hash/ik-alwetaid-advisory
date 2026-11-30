'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Building2, CalendarDays, Droplet, Factory, Gauge, Lightbulb, MapPin, Ruler, Sprout, Sun, Users, Zap } from 'lucide-react';
import { useI18n } from '@/i18n/context';
import { PROJECTS, PROJECT_MAP } from '@/data/projects';
import { REGION_SHAPES, MAP_W, MAP_H } from '@/data/geo.generated';
import { annualSaving, savingPercent } from '@/lib/analytics';
import { project } from '@/lib/geo';
import { cx, date, energy, num } from '@/lib/format';
import { BasisBadge, DerivedBadge, ScopeBadge, SourceList } from './ui';
import { SectorArt, hash } from './SectorArt';
import { ProjectCard } from './Portfolio';

function Metric({ icon: Icon, label, value, unit, derived, scope = 'annual' }: { icon: typeof Zap; label: string; value: string; unit?: string; derived?: boolean; scope?: 'annual' | 'lifetime' | 'count' | 'point' | 'percent' }) {
  return (
    <div className="rounded-2xl border border-line bg-surface p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-1.5 text-xs font-semibold text-muted"><Icon className="h-4 w-4 text-emerald" aria-hidden />{label}</span>
        <ScopeBadge scope={scope} />
      </div>
      <p className="mt-3 font-display text-3xl font-semibold num">{value} {unit && <span className="text-base font-medium text-muted">{unit}</span>}</p>
      {derived && <div className="mt-1"><DerivedBadge /></div>}
    </div>
  );
}

export function ProjectDetail({ id }: { id: string }) {
  const { t, L, lang } = useI18n();
  const p = PROJECT_MAP[id];
  const idx = PROJECTS.findIndex((x) => x.id === id);
  const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(idx + 1) % PROJECTS.length];
  const s = annualSaving(p);
  const pct = savingPercent(p);
  const yr = lang === 'ar' ? 'سنة' : 'yr';
  const regions = new Set([...(p.region ? [p.region] : []), ...(p.regions ?? [])]);
  const marker = p.coords ? project(p.coords) : null;
  const related = PROJECTS.filter((x) => x.id !== p.id && (x.sector === p.sector || (p.region && x.region === p.region))).slice(0, 3);
  const Back = lang === 'ar' ? ArrowRight : ArrowLeft;
  const Fwd = lang === 'ar' ? ArrowLeft : ArrowRight;

  const energyMetrics = [
    p.baselineKWh && { icon: Gauge, label: t.project.baseline, ...split(energy(p.baselineKWh, lang)), u: `/${yr}` },
    p.expectedKWh && { icon: Gauge, label: t.project.after, ...split(energy(p.expectedKWh, lang)), u: `/${yr}` },
    !p.expectedKWh && p.baselineKWh && s && { icon: Gauge, label: t.project.after, ...split(energy(p.baselineKWh - s.kwh, lang)), u: `/${yr}`, derived: true },
    s && { icon: Zap, label: t.project.saving, ...split(energy(s.kwh, lang)), u: `/${yr}`, derived: s.derived },
    pct && { icon: Lightbulb, label: t.project.pct, value: `${num(pct.pct, lang, 1)}%`, unit: '', derived: pct.derived, scope: 'percent' as const },
    p.solarKW && { icon: Sun, label: t.project.solar, value: num(p.solarKW, lang), unit: 'kW', scope: 'point' as const },
    p.lamps && { icon: Lightbulb, label: t.project.lamps, value: num(p.lamps, lang), unit: '', scope: 'count' as const },
  ].filter(Boolean) as { icon: typeof Zap; label: string; value: string; unit: string; u?: string; derived?: boolean; scope?: 'annual' | 'percent' | 'point' | 'count' }[];

  const envMetrics = [
    p.co2t && { icon: Factory, label: t.project.co2, value: num(p.co2t, lang), unit: `t/${yr}` },
    p.boe && { icon: Droplet, label: t.project.boe, value: num(p.boe, lang), unit: lang === 'ar' ? `برميل/${yr}` : `bbl/${yr}` },
    p.seedlings && { icon: Sprout, label: t.project.seedlings, value: num(p.seedlings, lang), unit: `/${yr}` },
    p.lifetimeKWh && { icon: Zap, label: `${t.project.saving} — ${t.project.lifetime}`, ...split(energy(p.lifetimeKWh, lang)), scope: 'lifetime' as const },
    p.lifetimeCo2t && { icon: Factory, label: `${t.project.co2} — ${t.project.lifetime}`, value: num(p.lifetimeCo2t, lang), unit: 't', scope: 'lifetime' as const },
    p.lifetimeBoe && { icon: Droplet, label: `${t.project.boe} — ${t.project.lifetime}`, value: num(p.lifetimeBoe, lang), unit: 'bbl', scope: 'lifetime' as const },
  ].filter(Boolean) as { icon: typeof Zap; label: string; value: string; unit: string; scope?: 'annual' | 'lifetime' }[];

  return (
    <article className="pb-20" data-testid="project-detail">
      <header className="relative isolate overflow-hidden bg-[#06120e] pt-16 text-[#ece8df]">
        <div className="absolute inset-0 -z-10 opacity-70"><SectorArt sector={p.sector} seed={hash(p.id)} /></div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#06120e] via-[#06120e]/70 to-transparent" />
        <div className="page pb-12 pt-14 sm:pt-24">
          <Link href={`/${lang}/#portfolio`} className="inline-flex items-center gap-1.5 text-sm text-[#ece8df]/70 hover:text-white"><Back className="h-4 w-4" />{t.project.back}</Link>
          <div className="mt-6 flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="rounded-full bg-white/10 px-2.5 py-1">{t.sectors[p.sector]}</span>
            <span className={cx('rounded-full px-2.5 py-1', p.status === 'completed' ? 'bg-[#5fdcaa] text-[#0b1d17]' : 'bg-[rgb(214_177_96)] text-[#0b1d17]')}>{t.status[p.status]}</span>
            <span className="text-[#ece8df]/60 num">{date(p.statusDate, lang)}</span>
          </div>
          <motion.h1 initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-tight sm:text-5xl">{L(p.name)}</motion.h1>
          <p className="mt-3 text-lg text-[#ece8df]/75">{L(p.client)}</p>
          <p className="mt-6 text-[11px] text-[#ece8df]/45">{t.project.imagery}</p>
        </div>
      </header>

      <div className="page mt-10 grid gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className="min-w-0 space-y-10">
          <section>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted">{t.project.description}</h2>
            <p className="mt-3 text-lg leading-relaxed">{L(p.description)}</p>
            <div className="mt-4 flex flex-wrap items-center gap-2 rounded-xl bg-surface2 p-3 text-sm">
              <BasisBadge basis={p.basis} /><span className="text-muted">{t.project.basisNote[p.basis]}</span>
            </div>
          </section>

          {energyMetrics.length > 0 && (
            <section>
              <h2 className="font-display text-2xl font-semibold">{t.project.energy}</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {energyMetrics.map((m, i) => <Metric key={i} icon={m.icon} label={m.label} value={m.value} unit={`${m.unit}${m.u ?? ''}`} derived={m.derived} scope={m.scope ?? 'annual'} />)}
              </div>
              {p.baselineKWh && (p.expectedKWh || s) && (
                <div className="mt-5 rounded-2xl border border-line bg-surface p-5" aria-hidden>
                  <div className="space-y-3 text-xs">
                    <div><div className="mb-1 flex justify-between text-muted"><span>{t.project.baseline}</span><span className="num">100%</span></div><div className="h-3 rounded-full bg-muted/25" /></div>
                    <div><div className="mb-1 flex justify-between text-muted"><span>{t.project.after}</span><span className="num">{num(((p.expectedKWh ?? p.baselineKWh - (s?.kwh ?? 0)) / p.baselineKWh) * 100, lang, 1)}%</span></div>
                      <div className="h-3 rounded-full bg-surface2"><motion.div className="h-3 rounded-full bg-emerald" initial={{ width: 0 }} whileInView={{ width: `${((p.expectedKWh ?? p.baselineKWh - (s?.kwh ?? 0)) / p.baselineKWh) * 100}%` }} viewport={{ once: true }} transition={{ duration: 1.1 }} /></div></div>
                  </div>
                </div>
              )}
            </section>
          )}

          <section>
            <h2 className="font-display text-2xl font-semibold">{t.project.environment}</h2>
            {envMetrics.length ? (
              <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {envMetrics.map((m, i) => <Metric key={i} icon={m.icon} label={m.label} value={m.value} unit={m.unit} scope={m.scope ?? 'annual'} />)}
              </div>
            ) : <p className="mt-3 font-semibold text-warn">{t.notVerified}</p>}
          </section>

          {p.note && (
            <section className="rounded-2xl border border-dashed border-gold/50 bg-gold/5 p-5">
              <h2 className="text-sm font-semibold">{t.project.notes}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{L(p.note)}</p>
            </section>
          )}

          <section>
            <h2 className="font-display text-2xl font-semibold">{t.sources}</h2>
            <div className="mt-4 rounded-2xl border border-line bg-surface p-5"><SourceList ids={p.sourceIds} /></div>
          </section>
        </div>

        <aside className="space-y-6">
          <div className="card p-5">
            <dl className="space-y-4 text-sm">
              <div className="flex gap-3"><Users className="mt-0.5 h-4 w-4 text-emerald" /><div><dt className="text-xs text-muted">{t.project.client}</dt><dd className="font-semibold">{L(p.client)}</dd></div></div>
              <div className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 text-emerald" /><div><dt className="text-xs text-muted">{t.project.location}</dt><dd className="font-semibold">{p.city ? L(p.city) : regions.size ? t.project.regionOnly : t.project.notMapped}</dd>
                {regions.size > 0 && <dd className="text-xs text-muted">{Array.from(regions).map((r) => { const g = REGION_SHAPES.find((x) => x.id === r)!; return lang === 'ar' ? g.nameAr : g.nameEn; }).join(' · ')}</dd>}</div></div>
              <div className="flex gap-3"><Building2 className="mt-0.5 h-4 w-4 text-emerald" /><div><dt className="text-xs text-muted">{t.project.sector}</dt><dd className="font-semibold">{t.sectors[p.sector]}</dd></div></div>
              <div className="flex gap-3"><CalendarDays className="mt-0.5 h-4 w-4 text-emerald" /><div><dt className="text-xs text-muted">{t.project.statusDate}</dt><dd className="font-semibold">{t.status[p.status]} · <span className="num">{date(p.statusDate, lang)}</span></dd></div></div>
              {p.buildings && <div className="flex gap-3"><Building2 className="mt-0.5 h-4 w-4 text-emerald" /><div><dt className="text-xs text-muted">{t.project.buildings}</dt><dd className="font-semibold num">{p.buildingsQualifier ? '>' : ''}{num(p.buildings, lang)}</dd></div></div>}
              {p.areaM2 && <div className="flex gap-3"><Ruler className="mt-0.5 h-4 w-4 text-emerald" /><div><dt className="text-xs text-muted">{t.project.area}</dt><dd className="font-semibold num">{num(p.areaM2, lang)} m²</dd></div></div>}
              {p.measures && <div className="flex gap-3"><Lightbulb className="mt-0.5 h-4 w-4 text-emerald" /><div><dt className="text-xs text-muted">{t.project.measures}</dt><dd className="font-semibold num">{num(p.measures, lang)}</dd></div></div>}
            </dl>
          </div>
          <div className="card p-4">
            <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} className="h-auto w-full" role="img" aria-label={t.project.location}>
              {REGION_SHAPES.map((r) => <path key={r.id} d={r.d} fill={regions.has(r.id as never) ? 'rgb(var(--c-emerald) / 0.55)' : 'rgb(var(--c-surface2))'} stroke="rgb(var(--c-surface))" strokeWidth={1.2} />)}
              {marker && <g transform={`translate(${marker[0]} ${marker[1]})`}><circle r="16" fill="rgb(var(--c-gold) / 0.25)" /><circle r="7" fill="rgb(var(--c-gold))" stroke="rgb(var(--c-surface))" strokeWidth="2" /></g>}
            </svg>
            {marker && <p className="mt-2 text-[11px] text-muted">{t.map.cityMarker}</p>}
          </div>
        </aside>
      </div>

      <nav className="page mt-16 flex items-center justify-between gap-4 border-t border-line pt-6 text-sm" aria-label="Project navigation">
        <Link href={`/${lang}/projects/${prev.id}/`} className="group flex max-w-[45%] items-center gap-2 text-muted hover:text-ink"><Back className="h-4 w-4 shrink-0" /><span><span className="block text-xs">{t.project.prev}</span><span className="font-semibold text-ink group-hover:text-emerald">{L(prev.name)}</span></span></Link>
        <Link href={`/${lang}/projects/${next.id}/`} className="group flex max-w-[45%] items-center gap-2 text-end text-muted hover:text-ink" data-testid="next-project"><span><span className="block text-xs">{t.project.next}</span><span className="font-semibold text-ink group-hover:text-emerald">{L(next.name)}</span></span><Fwd className="h-4 w-4 shrink-0" /></Link>
      </nav>

      {related.length > 0 && (
        <section className="page mt-14">
          <h2 className="font-display text-2xl font-semibold">{L({ en: 'Related projects', ar: 'مشاريع ذات صلة' })}</h2>
          <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{related.map((r) => <li key={r.id}><ProjectCard p={r} /></li>)}</ul>
        </section>
      )}
    </article>
  );
}

function split(e: { value: string; unit: string }) {
  return { value: e.value, unit: e.unit };
}
