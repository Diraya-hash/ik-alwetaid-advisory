'use client';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ArrowUpRight, Database, Download, FileSearch, ShieldAlert } from 'lucide-react';
import { useI18n } from '@/i18n/context';
import { SOURCES, SOURCE_MAP } from '@/data/sources';
import { KPIS } from '@/data/kpis';
import type { Scope, Verification } from '@/data/types';
import { COUNTS, contentDatabase } from '@/lib/analytics';
import { date, num } from '@/lib/format';
import { BasisBadge, ScopeBadge, Section, SourceList, VerifyBadge } from './ui';

export function DataTeaser() {
  const { t, L, lang } = useI18n();
  const rows = useMemo(() => contentDatabase(), []);
  const tiers = [3, 5, 2].map((tier) => ({ tier, n: SOURCES.filter((s) => s.tier === tier).length }));
  return (
    <Section id="data" kicker={t.sections.data.kicker} title={t.sections.data.title} lede={t.sections.data.lede}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { k: L({ en: 'Data points', ar: 'نقطة بيانات' }), v: rows.length },
          { k: L({ en: 'Cited sources', ar: 'مصدرًا موثقًا' }), v: SOURCES.length },
          { k: L({ en: 'Saudi Press Agency releases', ar: 'بيانًا من واس' }), v: tiers[0].n },
          { k: L({ en: 'Documented projects', ar: 'مشروعًا موثقًا' }), v: COUNTS.projects },
        ].map((x) => (
          <div key={x.k} className="card p-5"><p className="font-display text-4xl font-semibold num">{num(x.v, lang)}</p><p className="mt-1 text-sm text-muted">{x.k}</p></div>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href={`/${lang}/data/`} className="btn-primary" data-testid="open-data"><Database className="h-4 w-4" />{t.data.open}<ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" /></Link>
      </div>
    </Section>
  );
}

function toCsv(rows: string[][]) {
  return rows.map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(',')).join('\n');
}

export function DataPage() {
  const { t, L, lang } = useI18n();
  const all = useMemo(() => contentDatabase(), []);
  const [q, setQ] = useState('');
  const [scope, setScope] = useState<Scope | 'all'>('all');
  const [status, setStatus] = useState<Verification | 'all'>('all');
  const rows = useMemo(() => {
    const n = q.trim().toLowerCase();
    return all.filter((r) => (scope === 'all' || r.scope === scope) && (status === 'all' || r.status === status) && (!n || [r.entity.en, r.entity.ar, r.point.en, r.point.ar, r.value, r.year].some((s) => s.toLowerCase().includes(n))));
  }, [all, q, scope, status]);

  const download = () => {
    const header = ['id', 'entity', 'data_point', 'value', 'unit', 'year', 'scope', 'basis', 'verification_status', 'source_urls'];
    const body = all.map((r) => [r.id, L(r.entity), L(r.point), r.value || 'Data not publicly verified', L(r.unit), r.year, r.scope, r.basis, r.status, r.sourceIds.map((id) => SOURCE_MAP[id]?.url).join(' | ')]);
    const blob = new Blob(['﻿' + toCsv([header, ...body])], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = `tarshid-impact-database-${lang}.csv`; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };

  const gaps = KPIS.filter((k) => k.status === 'not-verified');
  const extraGaps = [
    { en: 'Official TARSHID website (tarshid.com.sa) could not be retrieved during research (TLS failure). Its figures, if any differ, are not reflected.', ar: 'تعذر الوصول إلى الموقع الرسمي لترشيد أثناء البحث (خلل في شهادة TLS)، ولا تنعكس أرقامه إن اختلفت.' },
    { en: 'PIF’s own Super ESCO press release blocked automated retrieval; the 2017 announcement is cited via Arab News and Asharq Al-Awsat.', ar: 'منعت صفحة صندوق الاستثمارات العامة الوصول الآلي؛ ويُستشهد بإعلان 2017 عبر عرب نيوز والشرق الأوسط.' },
    { en: 'Measured & verified (post-retrofit) savings are not published for most projects; launch-time expected savings are shown and labelled.', ar: 'لا تُنشر نتائج القياس والتحقق بعد التأهيل لمعظم المشاريع؛ ويُعرض الوفر المتوقع عند الإطلاق مع توضيح ذلك.' },
    { en: 'Completion status of projects announced as “launched” is not publicly confirmed unless a completion release exists.', ar: 'لا تتوفر تأكيدات علنية لاكتمال المشاريع المعلنة «كمُطلقة» ما لم يصدر بيان إنجاز.' },
    { en: 'Exact site coordinates are not published; the map uses city centres and administrative regions only.', ar: 'لا تُنشر إحداثيات المواقع؛ وتستخدم الخريطة مراكز المدن والمناطق الإدارية فقط.' },
    { en: 'No licensed project photography was available; project imagery is original illustration.', ar: 'لم تتوفر صور مرخصة للمشاريع؛ والصور رسوم توضيحية أصلية.' },
    { en: 'Certification bodies for the 2025 ISO certificates are not disclosed; ISO 14001 and ISO 50001 completion is not independently verified.', ar: 'جهات منح شهادات ISO لعام 2025 غير معلنة؛ ولم يُتحقق بشكل مستقل من الحصول على ISO 14001 وISO 50001.' },
  ];

  return (
    <div className="pt-16">
      <Section id="database" kicker={t.sections.data.kicker} title={t.sections.data.title} lede={t.sections.data.lede}>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.data.filter} aria-label={t.data.filter} className="focus-ring flex-1 rounded-full border border-line bg-surface px-4 py-2.5 text-sm" data-testid="data-filter" />
          <select value={scope} onChange={(e) => setScope(e.target.value as Scope | 'all')} aria-label={t.data.scope} className="focus-ring rounded-full border border-line bg-surface px-3 py-2 text-sm">
            <option value="all">{t.data.scope}: {t.allCategories}</option>
            {(['annual', 'cumulative', 'lifetime', 'count', 'point', 'percent'] as Scope[]).map((s) => <option key={s} value={s}>{t.badges[s]}</option>)}
          </select>
          <select value={status} onChange={(e) => setStatus(e.target.value as Verification | 'all')} aria-label={t.data.status} className="focus-ring rounded-full border border-line bg-surface px-3 py-2 text-sm">
            <option value="all">{t.data.status}: {t.allCategories}</option>
            <option value="verified">{t.badges.verified}</option>
            <option value="not-verified">{t.badges['not-verified']}</option>
          </select>
          <button type="button" onClick={download} className="btn-ghost" data-testid="csv-download"><Download className="h-4 w-4" />{t.data.download}</button>
        </div>
        <p className="mt-3 text-sm text-muted" aria-live="polite"><span className="num font-semibold text-ink">{rows.length}</span> {t.data.rows}</p>

        <div className="mt-4 overflow-x-auto rounded-2xl border border-line bg-surface">
          <table className="w-full min-w-[960px] text-sm" data-testid="data-table">
            <thead className="sticky top-0 bg-surface2 text-xs text-muted">
              <tr>{[t.data.entity, t.data.point, t.data.value, t.data.unit, t.data.year, t.data.scope, t.data.basis, t.data.status, t.data.source].map((h) => <th key={h} className="px-3 py-3 text-start font-semibold">{h}</th>)}</tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-t border-line/70 align-top">
                  <td className="px-3 py-2.5 font-medium">{L(r.entity)}</td>
                  <td className="px-3 py-2.5">{L(r.point)}</td>
                  <td className="px-3 py-2.5 font-semibold num">{r.value ? num(Number(r.value), lang, 2) : <span className="text-warn">{t.notVerified}</span>}</td>
                  <td className="px-3 py-2.5 text-muted">{L(r.unit)}</td>
                  <td className="px-3 py-2.5 num">{r.year}</td>
                  <td className="px-3 py-2.5"><ScopeBadge scope={r.scope} /></td>
                  <td className="px-3 py-2.5"><BasisBadge basis={r.basis} /></td>
                  <td className="px-3 py-2.5"><VerifyBadge status={r.status} /></td>
                  <td className="px-3 py-2.5">{r.sourceIds.map((id) => <a key={id} href={SOURCE_MAP[id].url} target="_blank" rel="noopener noreferrer" className="block whitespace-nowrap text-xs text-emerald hover:underline">{SOURCE_MAP[id].publisher} · {date(SOURCE_MAP[id].date, lang)}</a>)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="flex items-center gap-2 font-display text-2xl font-semibold"><ShieldAlert className="h-5 w-5 text-warn" />{t.data.gapsTitle}</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {gaps.map((g) => <li key={g.id} className="rounded-xl border border-dashed border-warn/40 bg-warn/5 p-3"><p className="font-semibold">{L(g.label)} — <span className="text-warn">{t.notVerified}</span></p>{g.note && <p className="mt-1 text-muted">{L(g.note)}</p>}</li>)}
              {extraGaps.map((g, i) => <li key={i} className="rounded-xl border border-line bg-surface p-3 text-muted">{L(g)}</li>)}
            </ul>
            <h3 className="mt-10 flex items-center gap-2 font-display text-2xl font-semibold"><FileSearch className="h-5 w-5 text-emerald" />{t.data.methodTitle}</h3>
            <ul className="mt-4 list-disc space-y-2 ps-5 text-sm text-muted">
              <li>{L({ en: 'Source priority: TARSHID → PIF → Saudi Press Agency → government entities → official partner announcements → reputable media.', ar: 'أولوية المصادر: ترشيد ← صندوق الاستثمارات العامة ← واس ← الجهات الحكومية ← إعلانات الشركاء الرسمية ← وسائل إعلام موثوقة.' })}</li>
              <li>{L({ en: 'Every figure is transcribed as published, with its unit, year and scope. Rounded wording (“approximately”, “more than”) is preserved in notes.', ar: 'يُنقل كل رقم كما نُشر مع وحدته وسنته ونطاقه، وتُحفظ الصيغ التقريبية («نحو»، «أكثر من») في الملاحظات.' })}</li>
              <li>{L({ en: 'Annual, lifetime and cumulative figures are stored in separate fields and never summed together. Programme-level targets are excluded from project aggregations.', ar: 'تُخزن الأرقام السنوية وأرقام عمر المشروع والتراكمية في حقول منفصلة ولا تُجمع معًا، وتُستبعد مستهدفات البرامج من تجميع المشاريع.' })}</li>
              <li>{L({ en: '“Derived” marks values computed from two published figures (e.g. baseline − expected). Aggregations are labelled as this platform’s analysis.', ar: '«مشتق» يعني قيمة محسوبة من رقمين منشورين (مثل الاستهلاك قبل − بعد). ويُوسم التجميع بأنه تحليل خاص بالمنصة.' })}</li>
              <li>{L({ en: 'Automated tests check that every record resolves to a source, that Arabic and English are complete, and that annual and lifetime figures are not mixed.', ar: 'تتحقق اختبارات آلية من ارتباط كل سجل بمصدر، واكتمال العربية والإنجليزية، وعدم خلط الأرقام السنوية بأرقام عمر المشروع.' })}</li>
            </ul>
          </div>
          <div>
            <h3 className="font-display text-2xl font-semibold">{t.data.sourcesTitle} <span className="text-base text-muted num">({SOURCES.length})</span></h3>
            <div className="mt-4 max-h-[900px] overflow-y-auto rounded-2xl border border-line bg-surface p-5">
              <SourceList ids={[...SOURCES].sort((a, b) => a.date.localeCompare(b.date)).map((s) => s.id)} />
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
