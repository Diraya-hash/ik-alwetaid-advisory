import type { Bi, Lang } from '@/data/types';

const locale = (lang: Lang) => (lang === 'ar' ? 'ar-SA-u-nu-latn' : 'en-US');

export const pick = (b: Bi | null | undefined, lang: Lang) => (b ? b[lang] : '');

export function num(n: number, lang: Lang, digits = 0) {
  return new Intl.NumberFormat(locale(lang), { maximumFractionDigits: digits }).format(n);
}

/** Compact numbers: 7,300,000 -> 7.3M / 7.3 مليون */
export function compact(n: number, lang: Lang) {
  return new Intl.NumberFormat(locale(lang), { notation: 'compact', maximumFractionDigits: 1 }).format(n);
}

/** kWh in the most readable unit. */
export function energy(kwh: number, lang: Lang): { value: string; unit: string } {
  const u = lang === 'ar'
    ? { kwh: 'كيلوواط ساعة', mwh: 'ميجاواط ساعة', gwh: 'جيجاواط ساعة', twh: 'تيراواط ساعة' }
    : { kwh: 'kWh', mwh: 'MWh', gwh: 'GWh', twh: 'TWh' };
  if (kwh >= 1e9) return { value: num(kwh / 1e9, lang, 2), unit: u.twh };
  if (kwh >= 1e6) return { value: num(kwh / 1e6, lang, 1), unit: u.gwh };
  if (kwh >= 1e3) return { value: num(kwh / 1e3, lang, 0), unit: u.mwh };
  return { value: num(kwh, lang), unit: u.kwh };
}

/** Format an ISO-ish date (YYYY, YYYY-MM, YYYY-MM-DD). */
export function date(iso: string, lang: Lang) {
  const parts = iso.split('-');
  if (parts.length === 1) return parts[0];
  const d = new Date(Date.UTC(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2] ?? 1)));
  const opts: Intl.DateTimeFormatOptions = parts.length === 2 ? { year: 'numeric', month: 'short', timeZone: 'UTC' } : { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' };
  return new Intl.DateTimeFormat(lang === 'ar' ? 'ar-SA-u-ca-gregory-nu-latn' : 'en-GB', opts).format(d);
}

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ');
