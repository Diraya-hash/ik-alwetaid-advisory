'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Languages, Menu, Moon, PlayCircle, Sun, X } from 'lucide-react';
import { useI18n } from '@/i18n/context';
import { useTour } from './Tour';
import { cx } from '@/lib/format';

const NAV = ['overview', 'journey', 'map', 'portfolio', 'achievements', 'impact', 'partnerships', 'outlook'] as const;

export function Mark({ className }: { className?: string }) {
  // Original mark: a rising arc of efficiency bars inside a ring.
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <circle cx="20" cy="20" r="18.5" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.5" />
      <rect x="10" y="22" width="3.4" height="8" rx="1.2" fill="currentColor" opacity="0.55" />
      <rect x="15.5" y="18" width="3.4" height="12" rx="1.2" fill="currentColor" opacity="0.75" />
      <rect x="21" y="14" width="3.4" height="16" rx="1.2" fill="currentColor" />
      <rect x="26.5" y="9" width="3.4" height="21" rx="1.2" fill="rgb(214 177 96)" />
    </svg>
  );
}

function useTheme() {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.classList.contains('dark')), []);
  const toggle = () => {
    const d = !document.documentElement.classList.contains('dark');
    document.documentElement.classList.toggle('dark', d);
    try { localStorage.setItem('tarshid-theme', d ? 'dark' : 'light'); } catch {}
    setDark(d);
  };
  return { dark, toggle };
}

export function SiteHeader() {
  const { t, lang } = useI18n();
  const pathname = usePathname() ?? `/${lang}/`;
  const { start } = useTour();
  const { dark, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const isHome = /^\/(en|ar)\/?$/.test(pathname);
  const otherLang = lang === 'en' ? 'ar' : 'en';
  const switchHref = pathname.replace(/^\/(en|ar)/, `/${otherLang}`);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => setOpen(false), [pathname]);

  const overHero = isHome && !scrolled && !open;
  const href = (id: string) => (isHome ? `#${id}` : `/${lang}/#${id}`);

  return (
    <header className={cx('fixed inset-x-0 top-0 z-50 transition-colors duration-300', overHero ? 'bg-transparent text-[#ece8df]' : 'border-b border-line/70 bg-bg/85 text-ink backdrop-blur-md')}>
      <div className="page flex h-16 items-center gap-4">
        <Link href={`/${lang}/`} className="focus-ring flex min-w-0 items-center gap-2.5 rounded-md" aria-label={`${t.brand} — ${t.brandSub}`}>
          <Mark className={cx('h-8 w-8 shrink-0', overHero ? 'text-[#ece8df]' : 'text-emerald')} />
          <span className="whitespace-nowrap leading-none">
            <span className="block text-[15px] font-extrabold tracking-[0.14em]">{t.brand}</span>
            <span className={cx('hidden text-[11px] font-medium min-[400px]:block', overHero ? 'text-[#ece8df]/70' : 'text-muted')}>{t.brandSub}</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="ms-4 hidden flex-1 items-center gap-0.5 whitespace-nowrap xl:flex">
          {NAV.map((id) => (
            <a key={id} href={href(id)} className={cx('focus-ring rounded-full px-2.5 py-1.5 text-[13px] font-medium transition 2xl:px-3 2xl:text-sm', overHero ? 'text-[#ece8df]/80 hover:text-white' : 'text-muted hover:text-ink')}>{t.nav[id]}</a>
          ))}
          <Link href={`/${lang}/data/`} className={cx('focus-ring rounded-full px-2.5 py-1.5 text-[13px] font-medium 2xl:px-3 2xl:text-sm', overHero ? 'text-[#ece8df]/80 hover:text-white' : 'text-muted hover:text-ink')}>{t.nav.data}</Link>
        </nav>

        <div className="ms-auto flex shrink-0 items-center gap-0.5 sm:gap-1.5">
          <button type="button" onClick={start} className={cx('btn hidden px-4 py-2 sm:inline-flex', overHero ? 'bg-[rgb(214_177_96)] text-[#0b1d17] hover:brightness-110' : 'bg-forest text-white hover:bg-emerald dark:bg-emerald dark:text-charcoal')} data-testid="tour-start">
            <PlayCircle className="h-4 w-4" aria-hidden /> {t.tour}
          </button>
          <Link href={switchHref} hrefLang={otherLang} lang={otherLang} aria-label={t.langSwitchLabel} className={cx('focus-ring inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full px-2.5 text-sm font-semibold sm:px-3', overHero ? 'hover:bg-white/10' : 'hover:bg-surface2')} data-testid="lang-switch">
            <Languages className="hidden h-4 w-4 sm:block" aria-hidden /> {t.langSwitch}
          </Link>
          <button type="button" onClick={toggle} aria-label={dark ? t.themeLight : t.themeDark} className={cx('focus-ring grid h-9 w-9 place-items-center rounded-full', overHero ? 'hover:bg-white/10' : 'hover:bg-surface2')} data-testid="theme-toggle">
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? t.close : t.menu} className={cx('focus-ring grid h-9 w-9 place-items-center rounded-full xl:hidden', overHero ? 'hover:bg-white/10' : 'hover:bg-surface2')}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-nav" aria-label="Mobile" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-line bg-bg xl:hidden">
            <div className="page grid grid-cols-2 gap-1 py-4">
              {NAV.map((id) => <a key={id} href={href(id)} onClick={() => setOpen(false)} className="focus-ring rounded-lg px-3 py-2.5 text-sm font-medium text-ink hover:bg-surface2">{t.nav[id]}</a>)}
              <Link href={`/${lang}/data/`} className="focus-ring rounded-lg px-3 py-2.5 text-sm font-medium text-ink hover:bg-surface2">{t.nav.data}</Link>
              <button type="button" onClick={() => { setOpen(false); start(); }} className="btn-primary col-span-2 mt-2"><PlayCircle className="h-4 w-4" />{t.tour}</button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
