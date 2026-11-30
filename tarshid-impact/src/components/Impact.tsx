'use client';
import { useEffect, useMemo, useState } from 'react';
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Droplet, Factory, Leaf, Sprout, Table2, BarChart3, Zap } from 'lucide-react';
import { useI18n } from '@/i18n/context';
import { PROJECTS, PROJECT_MAP } from '@/data/projects';
import { KPI_MAP } from '@/data/kpis';
import { annualSaving, bySector, documentedTotals, isSiteProject, launchesByYear, savingPercent } from '@/lib/analytics';
import { compact, cx, energy, num } from '@/lib/format';
import { BasisBadge, CountUp, DerivedBadge, NotVerified, Reveal, ScopeBadge, Section, SourcePopover } from './ui';

type Metric = 'kwh' | 'co2' | 'boe' | 'pct';
const S1 = 'rgb(var(--c-s1))';
const S2 = 'rgb(var(--c-s2))';

function ChartTip({ active, payload, render }: { active?: boolean; payload?: { payload: any }[]; render: (row: any) => React.ReactNode }) {
  if (!active || !payload?.length) return null;
  return <div className="max-w-xs rounded-xl border border-line bg-surface px-3 py-2 text-xs shadow-card">{render(payload[0].payload)}</div>;
}

function Panel({ title, children, className, actions }: { title: string; children: React.ReactNode; className?: string; actions?: React.ReactNode }) {
  return (
    <div className={cx('card p-5 sm:p-6', className)}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-semibold">{title}</h3>
        {actions}
      </div>
      <div className="mt-4">{children}</div>
    </div>
  );
}

export function Impact() {
  const { t, L, lang, dir } = useI18n();
  const rtl = dir === 'rtl';
  const [metric, setMetric] = useState<Metric>('kwh');
  const [table, setTable] = useState(false);
  const docs = useMemo(() => documentedTotals(), []);

  useEffect(() => {
    const on = (e: Event) => { const d = (e as CustomEvent).detail; if (d?.type === 'impact:metric') setMetric(d.metric); };
    window.addEventListener('tarshid:tour', on);
    return () => window.removeEventListener('tarshid:tour', on);
  }, []);

  const rows = useMemo(() => PROJECTS.filter(isSiteProject).map((p) => {
    const s = annualSaving(p); const pc = savingPercent(p);
    const value = metric === 'kwh' ? s?.kwh : metric === 'co2' ? p.co2t : metric === 'boe' ? p.boe : pc?.pct;
    return { id: p.id, name: L(p.name), value, derived: metric === 'kwh' ? s?.derived : metric === 'pct' ? pc?.derived : false, basis: p.basis, status: p.status };
  }).filter((r): r is typeof r & { value: number } => typeof r.value === 'number').sort((a, b) => b.value - a.value), [metric, L]);

  const sectorRows = useMemo(() => bySector().filter((s) => s.kwh > 0).map((s) => ({ ...s, name: t.sectors[s.sector] })).sort((a, b) => b.kwh - a.kwh), [t]);
  const yearRows = useMemo(() => launchesByYear().map((y) => ({ year: String(y.year), completed: y.completed, announced: y.launched + y.other })), []);

  const fmt = (v: number) => metric === 'kwh' ? `${energy(v, lang).value} ${energy(v, lang).unit}` : metric === 'pct' ? `${num(v, lang, 1)}%` : `${num(v, lang)} ${metric === 'co2' ? 't' : lang === 'ar' ? 'برميل' : 'bbl'}`;
  const axisFmt = (v: number) => metric === 'pct' ? `${v}%` : compact(v, lang);

  const portfolio = [
    { k: KPI_MAP['k-annual-savings'], icon: Zap },
    { k: KPI_MAP['k-annual-co2'], icon: Factory },
    { k: KPI_MAP['k-annual-boe'], icon: Droplet },
    { k: KPI_MAP['k-annual-seedlings'], icon: Sprout },
  ];
  const programmes = ['schools-program', 'streetlights-phase2-2019', 'streetlights-motls-roads', 'streetlights-national-95'].map((id) => PROJECT_MAP[id]);
  const sar = PROJECT_MAP['sar-railways'];
  const e = energy(docs.kwh, lang);

  return (
    <Section id="impact" tone="surface" kicker={t.sections.impact.kicker} title={t.sections.impact.title} lede={t.sections.impact.lede}>
      {/* Headline comparison: company portfolio vs documented aggregation vs cumulative */}
      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr_0.8fr]">
        <Reveal>
          <div className="relative h-full overflow-hidden rounded-2xl bg-forest p-6 text-[#ece8df] shadow-card" data-testid="impact-portfolio">
            <div aria-hidden className="absolute -end-20 -top-20 h-64 w-64 rounded-full bg-[rgb(214_177_96)]/15 blur-3xl" />
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-[#5fdcaa]/40 bg-[#5fdcaa]/10 px-2 py-0.5 text-[11px] font-semibold uppercase text-[#5fdcaa]">{t.badges.annual}</span>
              <span className="rounded-full bg-[#5fdcaa] px-2 py-0.5 text-[11px] font-semibold text-[#0b1d17]">{t.badges.achieved}</span>
              <span className="ms-auto text-xs text-[#ece8df]/60">Q3 2024</span>
            </div>
            <h3 className="mt-3 font-display text-xl font-semibold">{t.impact.portfolioTitle}</h3>
            <p className="mt-1 text-xs text-[#ece8df]/60">{t.impact.portfolioNote}</p>
            <dl className="mt-6 grid grid-cols-2 gap-5">
              {portfolio.map(({ k, icon: Icon }) => (
                <div key={k.id}>
                  <dt className="flex items-center gap-1.5 text-xs text-[#ece8df]/65"><Icon className="h-3.5 w-3.5 text-[rgb(214_177_96)]" aria-hidden />{L(k.label)}</dt>
                  <dd className="mt-1 font-display text-3xl font-semibold text-white sm:text-4xl"><CountUp value={k.value!} digits={1} /></dd>
                  <dd className="text-xs text-[#5fdcaa]">{L(k.unit)}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-5 [&_button]:text-[#ece8df]/60"><SourcePopover ids={['spa-N2231585']} /></div>
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <div className="card h-full p-6" data-testid="impact-documented">
            <div className="flex flex-wrap items-center gap-2"><ScopeBadge scope="annual" /><span className="text-[11px] font-semibold text-muted">{L({ en: 'Mixed basis: mostly expected; some achieved / guaranteed', ar: 'أساس مختلط: متوقع غالبًا، وبعضه متحقق / مضمون' })}</span></div>
            <h3 className="mt-3 font-display text-xl font-semibold">{t.impact.documentedTitle}</h3>
            <p className="mt-4 font-display text-4xl font-semibold num">{e.value} <span className="text-lg text-muted">{e.unit}</span></p>
            <p className="text-xs text-emerald">{L({ en: `per year · ${docs.count} site projects`, ar: `سنويًا · ${docs.count} مشروعًا موقعيًا` })}</p>
            <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div><dt className="text-xs text-muted">{t.project.co2}</dt><dd className="font-semibold num">{num(docs.co2, lang)} t</dd></div>
              <div><dt className="text-xs text-muted">{t.project.boe}</dt><dd className="font-semibold num">{num(docs.boe, lang)}</dd></div>
            </dl>
            <p className="mt-4 text-[11px] leading-relaxed text-muted">{t.impact.documentedNote}</p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="h-full rounded-2xl border border-dashed border-warn/50 bg-warn/5 p-6" data-testid="impact-cumulative">
            <ScopeBadge scope="cumulative" />
            <h3 className="mt-3 font-display text-xl font-semibold">{t.impact.cumulativeTitle}</h3>
            <NotVerified className="mt-4" />
            <p className="mt-3 text-xs leading-relaxed text-muted">{t.impact.cumulativeNote}</p>
          </div>
        </Reveal>
      </div>

      {/* By project */}
      <Panel className="mt-6" title={t.impact.byProject}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <div role="group" aria-label={t.impact.metric} className="flex flex-wrap gap-1.5">
              {(['kwh', 'co2', 'boe', 'pct'] as Metric[]).map((m) => (
                <button key={m} type="button" className="chip px-2.5 py-1 text-xs" aria-pressed={metric === m} onClick={() => setMetric(m)} data-testid={`metric-${m}`}>{t.impact.metrics[m]}</button>
              ))}
            </div>
            <button type="button" className="chip px-2.5 py-1 text-xs" aria-pressed={table} onClick={() => setTable((v) => !v)} data-testid="impact-table-toggle">
              {table ? <BarChart3 className="h-3.5 w-3.5" /> : <Table2 className="h-3.5 w-3.5" />}{table ? L({ en: 'Chart', ar: 'رسم' }) : L({ en: 'Table', ar: 'جدول' })}
            </button>
          </div>
        }>
        <p className="mb-3 text-xs text-muted">{t.impact.chartHint}</p>
        {table ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="border-b border-line text-start text-xs text-muted"><th className="py-2 text-start font-semibold">{t.data.entity}</th><th className="py-2 text-end font-semibold">{t.impact.metrics[metric]}</th><th className="py-2 text-end font-semibold">{t.data.basis}</th></tr></thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id} className="border-b border-line/60"><td className="py-2 pe-3">{r.name}</td><td className="py-2 text-end num font-semibold">{fmt(r.value)} {r.derived && <DerivedBadge />}</td><td className="py-2 text-end"><BasisBadge basis={r.basis} /></td></tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div dir="ltr" style={{ height: Math.max(260, rows.length * 30 + 40) }} data-testid="impact-chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={rows} layout="vertical" margin={{ top: 4, right: 24, bottom: 4, left: 8 }} barCategoryGap={6}>
                <CartesianGrid horizontal={false} strokeDasharray="2 4" />
                <XAxis type="number" tickFormatter={axisFmt} reversed={rtl} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="name" width={Math.min(260, 170)} orientation={rtl ? 'right' : 'left'} axisLine={false} tickLine={false} interval={0}
                  tick={{ fontSize: 11, fill: 'rgb(var(--c-muted))', textAnchor: rtl ? 'start' : 'end' }} />
                <Tooltip cursor={{ fill: 'rgb(var(--c-emerald) / 0.06)' }} content={<ChartTip render={(r) => (
                  <div dir={dir}><p className="font-semibold">{r.name}</p><p className="mt-1 num">{fmt(r.value)} {r.derived ? `(${t.badges.derived})` : ''}</p><p className="mt-1 text-muted">{t.badges[r.basis as 'expected']} · {t.status[r.status as 'launched']}</p></div>
                )} />} />
                <Bar dataKey="value" fill={S1} radius={rtl ? [4, 0, 0, 4] : [0, 4, 4, 0]} isAnimationActive />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </Panel>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Panel title={t.impact.bySector}>
          <div dir="ltr" className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sectorRows} layout="vertical" margin={{ top: 4, right: 24, bottom: 4, left: 8 }} barCategoryGap={10}>
                <CartesianGrid horizontal={false} strokeDasharray="2 4" />
                <XAxis type="number" tickFormatter={(v) => compact(v, lang)} reversed={rtl} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="name" width={130} orientation={rtl ? 'right' : 'left'} axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: 'rgb(var(--c-muted))', textAnchor: rtl ? 'start' : 'end' }} />
                <Tooltip cursor={{ fill: 'rgb(var(--c-emerald) / 0.06)' }} content={<ChartTip render={(r) => <div dir={dir}><p className="font-semibold">{r.name}</p><p className="num">{energy(r.kwh, lang).value} {energy(r.kwh, lang).unit} / {lang === 'ar' ? 'سنة' : 'yr'}</p></div>} />} />
                <Bar dataKey="kwh" fill={S1} radius={rtl ? [4, 0, 0, 4] : [0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-2 text-[11px] text-muted">{t.impact.documentedNote}</p>
        </Panel>
        <Panel title={t.impact.byYear}>
          <div dir="ltr" className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={rtl ? [...yearRows].reverse() : yearRows} margin={{ top: 8, right: 8, bottom: 0, left: -16 }} barCategoryGap="22%">
                <CartesianGrid vertical={false} strokeDasharray="2 4" />
                <XAxis dataKey="year" axisLine={false} tickLine={false} />
                <YAxis allowDecimals={false} axisLine={false} tickLine={false} orientation={rtl ? 'right' : 'left'} />
                <Tooltip cursor={{ fill: 'rgb(var(--c-emerald) / 0.06)' }} content={<ChartTip render={(r) => <div dir={dir}><p className="font-semibold num">{r.year}</p><p>{t.impact.completed}: <span className="num">{r.completed}</span></p><p>{L({ en: 'Announced (launch / contract / study / programme)', ar: 'معلن (إطلاق / عقد / دراسة / برنامج)' })}: <span className="num">{r.announced}</span></p></div>} />} />
                <Legend wrapperStyle={{ fontSize: 12, color: 'rgb(var(--c-ink))' }} formatter={(v) => <span className="text-ink">{v}</span>} />
                <Bar dataKey="completed" name={t.impact.completed} stackId="a" fill={S1} stroke="rgb(var(--c-surface))" strokeWidth={2} />
                <Bar dataKey="announced" name={L({ en: 'Announced', ar: 'معلن' })} stackId="a" fill={S2} stroke="rgb(var(--c-surface))" strokeWidth={2} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-2 text-[11px] text-muted">{L({ en: 'Counts of documented projects by the year of their latest status announcement.', ar: 'عدد المشاريع الموثقة حسب سنة آخر إعلان عن حالتها.' })}</p>
        </Panel>
      </div>

      {/* Programmes & lifetime — not summed */}
      <div className="mt-6 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <Panel title={t.impact.programmeTitle}>
          <p className="-mt-2 mb-4 text-xs text-muted">{t.impact.programmeNote}</p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {programmes.map((p) => {
              const s = annualSaving(p);
              return (
                <li key={p.id} className="rounded-xl bg-surface2 p-4">
                  <div className="flex flex-wrap items-center gap-1.5"><ScopeBadge scope="annual" /><BasisBadge basis={p.basis} /></div>
                  <p className="mt-2 text-sm font-semibold leading-snug">{L(p.name)}</p>
                  <p className="mt-2 font-display text-2xl font-semibold num">
                    {s ? <>{energy(s.kwh, lang).value} <span className="text-sm text-muted">{energy(s.kwh, lang).unit}/{lang === 'ar' ? 'سنة' : 'yr'}</span></> : p.co2t ? <>{compact(p.co2t, lang)} <span className="text-sm text-muted">t CO₂/{lang === 'ar' ? 'سنة' : 'yr'}</span></> : '—'}
                  </p>
                  {p.note && <p className="mt-1 text-[11px] leading-relaxed text-muted">{L(p.note)}</p>}
                  <div className="mt-2"><SourcePopover ids={p.sourceIds} /></div>
                </li>
              );
            })}
          </ul>
        </Panel>
        <div className="grid gap-6">
          <Panel title={t.impact.lifetimeTitle}>
            <div className="flex flex-wrap items-center gap-1.5"><ScopeBadge scope="lifetime" /><BasisBadge basis="expected" /></div>
            <p className="mt-2 text-sm font-semibold">{L(sar.name)}</p>
            <dl className="mt-3 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-lg bg-surface2 p-2"><dt className="text-[10px] text-muted">{t.project.saving}</dt><dd className="font-semibold num">{energy(sar.lifetimeKWh!, lang).value} {energy(sar.lifetimeKWh!, lang).unit}</dd></div>
              <div className="rounded-lg bg-surface2 p-2"><dt className="text-[10px] text-muted">{t.project.co2}</dt><dd className="font-semibold num">{compact(sar.lifetimeCo2t!, lang)} t</dd></div>
              <div className="rounded-lg bg-surface2 p-2"><dt className="text-[10px] text-muted">{t.project.boe}</dt><dd className="font-semibold num">{compact(sar.lifetimeBoe!, lang)}</dd></div>
            </dl>
            <p className="mt-2 text-[11px] text-muted">{t.impact.lifetimeNote}</p>
            <div className="mt-2"><SourcePopover ids={sar.sourceIds} /></div>
          </Panel>
          <Panel title={t.impact.equivalences}>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2"><Leaf className="h-4 w-4 text-emerald" /><span className="num font-semibold">69.4M</span> <span className="text-muted">{L({ en: 'seedlings / yr (portfolio, Q3 2024)', ar: 'شتلة / سنة (المحفظة، الربع الثالث 2024)' })}</span></li>
              <li className="flex items-center gap-2"><Droplet className="h-4 w-4 text-emerald" /><span className="num font-semibold">11.7M</span> <span className="text-muted">{L({ en: 'barrels of oil eq. / yr', ar: 'برميل نفط مكافئ / سنة' })}</span></li>
              <li className="flex items-center gap-2"><Sprout className="h-4 w-4 text-emerald" /><span className="num font-semibold">4.7M</span> <span className="text-muted">{L({ en: 'seedlings / yr (schools target)', ar: 'شتلة / سنة (مستهدف المدارس)' })}</span></li>
            </ul>
            <p className="mt-3 text-[11px] text-muted">{L({ en: 'Equivalence methodology is not published by the company; shown as stated.', ar: 'لم تنشر الشركة منهجية المعادلات؛ تُعرض كما أُعلنت.' })}</p>
            <div className="mt-2"><SourcePopover ids={['spa-N2231585', 'spa-N2659983']} /></div>
          </Panel>
        </div>
      </div>
    </Section>
  );
}
