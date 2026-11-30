'use client';
import Link from 'next/link';
import { useI18n } from '@/i18n/context';
import { Mark } from './SiteHeader';
import { SOURCES } from '@/data/sources';
import { date } from '@/lib/format';

export function SiteFooter() {
  const { t, lang } = useI18n();
  return (
    <footer className="border-t border-white/10 bg-[#07130f] text-[#ece8df]">
      <div className="page grid gap-10 py-14 md:grid-cols-[1.3fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <Mark className="h-9 w-9 text-[#ece8df]" />
            <div>
              <p className="text-lg font-extrabold tracking-[0.14em]">{t.brand} <span className="font-medium tracking-normal text-[#ece8df]/60">| {t.brandSub}</span></p>
              <p className="text-sm text-[#ece8df]/60">{t.tagline}</p>
            </div>
          </div>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-[#ece8df]/65">{t.footer.disclaimer}</p>
        </div>
        <div className="grid gap-2 text-sm text-[#ece8df]/70 md:justify-self-end">
          <Link href={`/${lang}/data/`} className="font-semibold text-[#ece8df] underline-offset-4 hover:underline">{t.footer.methodology} →</Link>
          <p>{t.footer.research}: <span className="num">{date('2026-11-30', lang)}</span> · {SOURCES.length} {t.sources}</p>
          <p>{t.footer.boundaries}</p>
          <p className="text-[#ece8df]/45">{t.company}</p>
        </div>
      </div>
    </footer>
  );
}
