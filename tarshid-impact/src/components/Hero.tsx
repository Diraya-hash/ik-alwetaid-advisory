'use client';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Map as MapIcon, PlayCircle } from 'lucide-react';
import { useRef } from 'react';
import { useI18n } from '@/i18n/context';
import { useTour } from './Tour';
import { REGION_SHAPES, MAP_W, MAP_H } from '@/data/geo.generated';
import { PROJECTS } from '@/data/projects';
import { project } from '@/lib/geo';
import { CountUp, SourcePopover } from './ui';

// framer-motion's typings reject pathLength on motion.path in this version; values are valid at runtime.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const draw = (v: Record<string, number>) => v as any;

const hub = project([46.68, 24.71]);
const nodes = Array.from(new Map(PROJECTS.filter((p) => p.coords).map((p) => [p.coords!.join(','), project(p.coords!)])).values());

export function Hero() {
  const { t, lang } = useI18n();
  const { start } = useTour();
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

  return (
    <section ref={ref} aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-[#06120e] pb-16 pt-28 text-[#ece8df] sm:items-center sm:pb-24">
      {/* Atmosphere */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_20%,rgba(214,177,96,0.22),transparent_55%),radial-gradient(ellipse_at_20%_80%,rgba(31,167,122,0.25),transparent_60%),linear-gradient(180deg,#06120e_0%,#0b2a21_55%,#0e3b2e_100%)]" />
        <svg className="absolute inset-x-0 bottom-0 h-[38%] w-full text-[#d9c7a3]" viewBox="0 0 1440 300" preserveAspectRatio="none">
          {Array.from({ length: 9 }).map((_, i) => (
            <path key={i} d={`M0 ${120 + i * 22} C 300 ${70 + i * 24}, 520 ${190 + i * 16}, 820 ${120 + i * 22} S 1260 ${80 + i * 20}, 1440 ${130 + i * 20}`} fill="none" stroke="currentColor" strokeOpacity={0.05 + i * 0.025} />
          ))}
        </svg>
      </div>

      {/* Map constellation */}
      <motion.div aria-hidden style={{ y, opacity: fade }} className="pointer-events-none absolute inset-y-0 end-[-18%] -z-10 flex w-[120%] items-center sm:end-[-6%] sm:w-[70%] lg:end-0 lg:w-[58%]">
        <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} className="h-auto w-full opacity-70">
          <defs>
            <radialGradient id="glow"><stop offset="0" stopColor="rgb(214 177 96)" stopOpacity="0.9" /><stop offset="1" stopColor="rgb(214 177 96)" stopOpacity="0" /></radialGradient>
          </defs>
          {REGION_SHAPES.map((r, i) => (
            <motion.path key={r.id} d={r.d} fill="rgba(31,167,122,0.07)" stroke="rgba(236,232,223,0.28)" strokeWidth={0.8}
              initial={draw({ pathLength: 0, opacity: 0 })} animate={draw({ pathLength: 1, opacity: 1 })} transition={{ duration: 2.4, delay: 0.1 * i, ease: 'easeInOut' }} />
          ))}
          {nodes.map(([x, yy], i) => (
            <motion.path key={`l${i}`} d={`M${hub[0]} ${hub[1]} Q ${(hub[0] + x) / 2} ${Math.min(hub[1], yy) - 60} ${x} ${yy}`} fill="none" stroke="rgb(214 177 96)" strokeOpacity={0.45} strokeWidth={1}
              initial={draw({ pathLength: 0 })} animate={draw({ pathLength: 1 })} transition={{ duration: 1.6, delay: 1.2 + i * 0.12 }} />
          ))}
          {nodes.map(([x, yy], i) => (
            <g key={`n${i}`}>
              <motion.circle cx={x} cy={yy} r={18} fill="url(#glow)" initial={{ opacity: 0 }} animate={reduce ? { opacity: 0.5 } : { opacity: [0.15, 0.7, 0.15] }} transition={{ duration: 3, repeat: reduce ? 0 : Infinity, delay: i * 0.3 }} />
              <circle cx={x} cy={yy} r={3.2} fill="#f6f3ec" />
            </g>
          ))}
        </svg>
      </motion.div>

      <div className="page relative">
        <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="text-xs font-semibold uppercase tracking-[0.22em] text-[rgb(214_177_96)] [lang=ar]:tracking-normal">
          {t.hero.eyebrow}
        </motion.p>
        <h1 id="hero-title" className="mt-5 max-w-4xl font-display text-[2.6rem] font-semibold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
          <motion.span className="block" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.15 }}>{t.hero.title1}</motion.span>
          <motion.span className="block bg-gradient-to-r from-[#5fdcaa] via-[#d9c7a3] to-[rgb(214_177_96)] bg-clip-text pb-2 text-transparent rtl:bg-gradient-to-l" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.35 }}>{t.hero.title2}</motion.span>
        </h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.9, delay: 0.6 }} className="mt-6 max-w-xl text-base leading-relaxed text-[#ece8df]/75 sm:text-lg">
          {t.hero.lede}
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.8 }} className="mt-9 flex flex-wrap gap-3">
          <button type="button" onClick={start} className="btn bg-[rgb(214_177_96)] text-[#0b1d17] hover:brightness-110 focus-visible:ring-offset-[#06120e]" data-testid="hero-tour"><PlayCircle className="h-4 w-4" />{t.hero.ctaTour}</button>
          <a href="#map" className="btn border border-white/20 text-[#ece8df] hover:bg-white/10 focus-visible:ring-offset-[#06120e]"><MapIcon className="h-4 w-4" />{t.hero.ctaMap}</a>
        </motion.div>

        <motion.dl initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.0 }} className="mt-14 grid max-w-3xl grid-cols-1 gap-6 border-t border-white/15 pt-8 sm:grid-cols-3">
          {[
            { v: 7.3, d: 1, unit: lang === 'ar' ? 'تيراواط ساعة/سنة' : 'TWh / yr', label: t.hero.statAnnual, src: ['spa-N2231585'] },
            { v: 17000, d: 0, unit: '+', label: t.hero.statSchools, src: ['spa-N2659983'] },
            { v: 95, d: 0, unit: '', label: t.hero.statStreet, src: ['spa-N2002708'] },
          ].map((s, i) => (
            <div key={i}>
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="font-display text-4xl font-semibold text-white sm:text-5xl"><CountUp value={s.v} digits={s.d} /></span>
                <span className="ms-1.5 text-sm font-semibold text-[rgb(214_177_96)]">{s.unit}</span>
                <p className="mt-1 text-sm text-[#ece8df]/65">{s.label}</p>
                <div className="mt-1 [&_button]:text-[#ece8df]/50 [&_button:hover]:text-[rgb(214_177_96)]"><SourcePopover ids={s.src} /></div>
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>

      <a href="#overview" className="absolute bottom-5 start-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs text-[#ece8df]/50 hover:text-[#ece8df] sm:flex rtl:translate-x-1/2">
        <ArrowDown className="h-4 w-4 animate-bounce" aria-hidden /> {t.hero.scroll}
      </a>
    </section>
  );
}
