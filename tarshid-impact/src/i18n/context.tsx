'use client';
import { createContext, useContext, type ReactNode } from 'react';
import type { Bi, Lang } from '@/data/types';
import { DICT, type UIDict } from './ui';

interface Ctx { lang: Lang; dir: 'ltr' | 'rtl'; t: UIDict; L: (b: Bi | null | undefined) => string }
const I18nCtx = createContext<Ctx | null>(null);

export function I18nProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  const value: Ctx = { lang, dir: lang === 'ar' ? 'rtl' : 'ltr', t: DICT[lang], L: (b) => (b ? b[lang] : '') };
  return <I18nCtx.Provider value={value}>{children}</I18nCtx.Provider>;
}

export function useI18n() {
  const c = useContext(I18nCtx);
  if (!c) throw new Error('useI18n outside I18nProvider');
  return c;
}
