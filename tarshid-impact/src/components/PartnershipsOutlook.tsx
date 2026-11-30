'use client';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Building2, Cpu, Factory, Landmark, Lightbulb, MessageSquareQuote, Network, ShoppingBag, Sun, Flag, Gauge } from 'lucide-react';
import { useI18n } from '@/i18n/context';
import { OUTLOOK, PARTNERSHIPS } from '@/data/recognition';
import type { OutlookItem, PartnerType } from '@/data/types';
import { date } from '@/lib/format';
import { FilterChips, Reveal, Section, SourcePopover } from './ui';

const P_ICON: Record<PartnerType, typeof Landmark> = { government: Landmark, public: Building2, commercial: ShoppingBag, industrial: Factory, strategic: Cpu };
const P_TYPES: PartnerType[] = ['government', 'public', 'commercial', 'industrial', 'strategic'];

export function Partnerships() {
  const { t, L, lang } = useI18n();
  const [type, setType] = useState<PartnerType | 'all'>('all');
  const list = useMemo(() => PARTNERSHIPS.filter((p) => type === 'all' || p.type === type).sort((a, b) => b.date.localeCompare(a.date)), [type]);
  return (
    <Section id="partnerships" kicker={t.sections.partnerships.kicker} title={t.sections.partnerships.title} lede={t.sections.partnerships.lede}>
      <FilterChips label={t.sections.partnerships.title} value={type} onChange={setType}
        options={[{ value: 'all', label: t.partnerships.all, count: PARTNERSHIPS.length }, ...P_TYPES.map((ty) => ({ value: ty, label: t.partnerships.types[ty], count: PARTNERSHIPS.filter((p) => p.type === ty).length }))]} />
      <motion.ul layout className="mt-8 grid gap-4 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {list.map((p) => {
            const Icon = P_ICON[p.type];
            return (
              <motion.li key={p.id} layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="card flex gap-4 p-5" data-testid={`partner-${p.id}`}>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-emerald/10 text-emerald"><Icon className="h-6 w-6" aria-hidden /></span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-semibold text-gold">{t.partnerships.types[p.type]}</span>
                    <span className="text-muted num">{date(p.date, lang)}</span>
                  </div>
                  <h3 className="mt-1 font-semibold leading-snug">{L(p.partner)}</h3>
                  <p className="mt-1 text-sm"><span className="text-muted">{t.partnerships.agreement}: </span>{L(p.agreement)}</p>
                  <p className="mt-1 text-sm text-muted">{L(p.scope)}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-4">
                    <SourcePopover ids={p.sourceIds} />
                    {p.projectId && <Link href={`/${lang}/projects/${p.projectId}/`} className="inline-flex items-center gap-1 text-xs font-semibold text-emerald hover:underline">{t.relatedProject}<ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" /></Link>}
                  </div>
                </div>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ul>
    </Section>
  );
}

const O_ICON: Record<OutlookItem['theme'], typeof Lightbulb> = { efficiency: Gauge, renewable: Sun, smart: Network, industrial: Factory, buildings: Building2, national: Flag };

export function Outlook() {
  const { t, L } = useI18n();
  const official = OUTLOOK.filter((o) => o.kind === 'official');
  const commentary = OUTLOOK.filter((o) => o.kind === 'commentary');
  return (
    <Section id="outlook" tone="surface" kicker={t.sections.outlook.kicker} title={t.sections.outlook.title} lede={t.sections.outlook.lede}>
      <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <div className="flex items-center gap-2"><Flag className="h-4 w-4 text-emerald" /><h3 className="font-display text-2xl font-semibold">{t.outlook.official}</h3></div>
          <p className="mt-1 text-sm text-muted">{t.outlook.officialNote}</p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2" data-testid="outlook-official">
            {official.map((o, i) => {
              const Icon = O_ICON[o.theme];
              return (
                <li key={o.id}>
                  <Reveal delay={i * 0.04} className="card flex h-full flex-col p-5">
                    <span className="flex items-center gap-2 text-xs font-semibold text-emerald"><Icon className="h-4 w-4" />{t.outlook.themes[o.theme]}</span>
                    <h4 className="mt-2 font-semibold leading-snug">{L(o.title)}</h4>
                    <p className="mt-2 text-sm text-muted">{L(o.body)}</p>
                    {o.quote && <blockquote className="mt-3 border-s-2 border-gold ps-3 text-sm italic text-ink/80">{L(o.quote)}</blockquote>}
                    <div className="mt-auto pt-3"><SourcePopover ids={o.sourceIds} /></div>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
        <div>
          <div className="flex items-center gap-2"><MessageSquareQuote className="h-4 w-4 text-gold" /><h3 className="font-display text-2xl font-semibold">{t.outlook.commentary}</h3></div>
          <p className="mt-1 text-sm text-muted">{t.outlook.commentaryNote}</p>
          <ul className="mt-6 space-y-4" data-testid="outlook-commentary">
            {commentary.map((o) => {
              const Icon = O_ICON[o.theme];
              return (
                <li key={o.id} className="rounded-2xl border border-dashed border-gold/50 bg-gold/5 p-5">
                  <span className="flex items-center gap-2 text-xs font-semibold text-gold"><Icon className="h-4 w-4" />{t.outlook.themes[o.theme]} · {L({ en: 'Commentary', ar: 'تعليق' })}</span>
                  <h4 className="mt-2 font-semibold leading-snug">{L(o.title)}</h4>
                  <p className="mt-2 text-sm text-muted">{L(o.body)}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </Section>
  );
}
