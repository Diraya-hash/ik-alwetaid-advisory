'use client';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useI18n } from '@/i18n/context';
import { KPIS } from '@/data/kpis';
import type { DataPoint } from '@/data/types';
import { PROJECTS } from '@/data/projects';
import { REGION_SHAPES } from '@/data/geo.generated';
import { SECTORS, regionCounts } from '@/lib/analytics';
import { BasisBadge, CountUp, NotVerified, Reveal, ScopeBadge, Section, SourcePopover, VerifyBadge } from './ui';
import { cx } from '@/lib/format';

const FEATURE = ['k-annual-savings', 'k-annual-co2', 'k-annual-boe', 'k-schools', 'k-streetlight-projects', 'k-capital', 'k-established', 'k-led-units', 'k-annual-seedlings'];
const GAPS = ['k-cumulative-savings', 'k-total-projects', 'k-total-buildings', 'k-streetlights-total'];

function KpiCard({ k, big }: { k: DataPoint; big?: boolean }) {
  const { L } = useI18n();
  const [open, setOpen] = useState(false);
  const digits = k.value !== null && !Number.isInteger(k.value) ? 1 : 0;
  return (
    <article className={cx('card flex h-full flex-col p-5 sm:p-6', big && 'bg-gradient-to-br from-surface to-surface2/70')} data-testid={`kpi-${k.id}`}>
      <div className="flex flex-wrap items-center gap-1.5">
        <ScopeBadge scope={k.scope} />
        <BasisBadge basis={k.basis} />
        <span className="ms-auto text-[11px] font-medium text-muted num">{k.year}</span>
      </div>
      <h3 className="mt-4 text-sm font-semibold text-muted">{L(k.label)}</h3>
      <div className="mt-2">
        {k.value === null ? (
          <NotVerified className="text-base" />
        ) : (
          <p className={cx('font-display font-semibold leading-none tracking-tight text-ink', big ? 'text-5xl sm:text-6xl' : 'text-4xl')}>
            {k.display && k.id !== 'k-established' ? <span className="num">{L(k.display)}</span> : k.id === 'k-established' ? <span className="num">{k.value}</span> : <CountUp value={k.value} digits={digits} />}
          </p>
        )}
        <p className="mt-2 text-sm font-medium text-emerald">{L(k.unit)}</p>
      </div>
      <div className="mt-auto flex flex-wrap items-center gap-3 pt-5">
        <VerifyBadge status={k.status} />
        <SourcePopover ids={k.sourceIds} />
        {k.note && (
          <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="focus-ring ms-auto inline-flex items-center gap-1 rounded text-xs font-medium text-muted hover:text-ink">
            <ChevronDown className={cx('h-3.5 w-3.5 transition', open && 'rotate-180')} aria-hidden />{L({ en: 'Scope note', ar: 'ملاحظة النطاق' })}
          </button>
        )}
      </div>
      {open && k.note && <p className="mt-3 rounded-lg bg-surface2 p-3 text-xs leading-relaxed text-muted">{L(k.note)}</p>}
    </article>
  );
}

export function Overview() {
  const { t, L } = useI18n();
  const kp = (id: string) => KPIS.find((k) => k.id === id)!;
  const rc = regionCounts();
  const coveredRegions = REGION_SHAPES.filter((r) => rc[r.id as keyof typeof rc]).length;
  const sectorsServed = SECTORS.filter((s) => PROJECTS.some((p) => p.sector === s));

  return (
    <Section id="overview" kicker={t.sections.overview.kicker} title={t.sections.overview.title} lede={t.sections.overview.lede}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURE.map((id, i) => (
          <Reveal key={id} delay={i * 0.04} className={i === 0 ? 'sm:col-span-2 lg:col-span-1 lg:row-span-1' : ''}>
            <KpiCard k={kp(id)} big={i < 3} />
          </Reveal>
        ))}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Reveal>
          <article className="card h-full p-6">
            <div className="flex items-center gap-2"><ScopeBadge scope="count" /><span className="text-[11px] font-semibold text-muted">{L({ en: 'Derived from documented projects', ar: 'مشتق من المشاريع الموثقة' })}</span></div>
            <h3 className="mt-4 text-sm font-semibold text-muted">{L({ en: 'Geographic coverage', ar: 'النطاق الجغرافي' })}</h3>
            <p className="mt-2 font-display text-4xl font-semibold"><span className="num">{coveredRegions}</span> <span className="text-xl text-muted">/ 13</span></p>
            <p className="mt-1 text-sm text-emerald">{L({ en: 'administrative regions with at least one documented project or programme', ar: 'منطقة إدارية تضم مشروعًا أو برنامجًا موثقًا واحدًا على الأقل' })}</p>
            <p className="mt-3 text-xs text-muted">{L({ en: 'TARSHID states its street-lighting work spans the central, northern, eastern, southern and western regions (PMI release, 2023). A company-wide regional breakdown is not published.', ar: 'تذكر ترشيد أن أعمال إنارة الشوارع تمتد في المناطق الوسطى والشمالية والشرقية والجنوبية والغربية (بيان PMI 2023). ولا يتوفر تفصيل إقليمي على مستوى الشركة.' })}</p>
            <div className="mt-3"><SourcePopover ids={['spa-N2002708']} /></div>
          </article>
        </Reveal>
        <Reveal delay={0.05}>
          <article className="card h-full p-6">
            <div className="flex items-center gap-2"><ScopeBadge scope="count" /><span className="text-[11px] font-semibold text-muted">{L({ en: 'Derived from documented projects', ar: 'مشتق من المشاريع الموثقة' })}</span></div>
            <h3 className="mt-4 text-sm font-semibold text-muted">{L({ en: 'Major sectors served', ar: 'القطاعات الرئيسة المخدومة' })}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {sectorsServed.map((s) => (
                <li key={s}><a href={`#portfolio`} onClick={() => window.dispatchEvent(new CustomEvent('tarshid:portfolio', { detail: s }))} className="chip">{t.sectors[s]}<span className="num text-xs opacity-60">{PROJECTS.filter((p) => p.sector === s).length}</span></a></li>
              ))}
            </ul>
          </article>
        </Reveal>
      </div>

      <Reveal>
        <div className="mt-10 rounded-2xl border border-dashed border-warn/40 bg-warn/5 p-6">
          <h3 className="font-display text-xl font-semibold">{L({ en: 'What has not been published', ar: 'ما لم يُنشر بعد' })}</h3>
          <p className="mt-1 text-sm text-muted">{L({ en: 'These executive indicators are commonly expected but no verified public figure exists. We do not estimate them.', ar: 'مؤشرات تنفيذية متوقعة عادةً لكن لا يوجد لها رقم عام موثق، ولا نقدّرها.' })}</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {GAPS.map((id) => {
              const k = kp(id);
              return (
                <div key={id} className="rounded-xl border border-line bg-surface p-4" data-testid={`gap-${id}`}>
                  <div className="flex items-center gap-1.5"><ScopeBadge scope={k.scope} /></div>
                  <p className="mt-3 text-sm font-semibold">{L(k.label)}</p>
                  <NotVerified className="mt-2 text-xs" />
                  {k.note && <p className="mt-2 text-xs leading-relaxed text-muted">{L(k.note)}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
