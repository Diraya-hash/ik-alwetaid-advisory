import type { Lang } from '@/data/types';
import { I18nProvider } from '@/i18n/context';
import { DICT } from '@/i18n/ui';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { TourProvider } from '@/components/Tour';
import { MotionRoot } from '@/components/MotionRoot';

export function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'ar' }];
}

export async function generateMetadata({ params }: { params: { lang: Lang } }) {
  const t = DICT[params.lang];
  return { title: `${t.brand} | ${t.brandSub}`, description: t.tagline };
}

export default function LangLayout({ children, params }: { children: React.ReactNode; params: { lang: Lang } }) {
  const lang = params.lang;
  return (
    <I18nProvider lang={lang}>
      <MotionRoot>
        <TourProvider>
          <div lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} className="flex min-h-screen flex-col">
            <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-surface focus:px-4 focus:py-2">{DICT[lang].skip}</a>
            <SiteHeader />
            <main id="main" className="flex-1">{children}</main>
            <SiteFooter />
          </div>
        </TourProvider>
      </MotionRoot>
    </I18nProvider>
  );
}
