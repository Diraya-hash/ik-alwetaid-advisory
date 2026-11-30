'use client';
import { useId } from 'react';
import type { Sector } from '@/data/types';
import { cx } from '@/lib/format';

// Original, generative line-art illustrations (no third-party imagery).
// Each sector gets a motif over a dune-contour field. `seed` varies the composition per project.

function rand(seed: number) {
  let s = seed % 2147483647; if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}
export function hash(str: string) { let h = 0; for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0; return Math.abs(h) + 1; }

function Dunes({ r }: { r: () => number }) {
  const lines = [];
  for (let i = 0; i < 7; i++) {
    const y = 150 + i * 14 + r() * 6;
    const a = 10 + r() * 18;
    lines.push(<path key={i} d={`M-10 ${y} C 80 ${y - a}, 160 ${y + a}, 240 ${y - a / 2} S 380 ${y + a / 2}, 420 ${y}`} fill="none" stroke="currentColor" strokeOpacity={0.12 + i * 0.03} strokeWidth="1" />);
  }
  return <g className="text-sand">{lines}</g>;
}

function Motif({ sector, r, beam }: { sector: Sector; r: () => number; beam: string }) {
  const g = 'stroke-[1.5] fill-none';
  switch (sector) {
    case 'government':
      return (
        <g className={cx(g, 'text-sand')} stroke="currentColor">
          <path d="M120 150 L200 112 L280 150 Z" />
          {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={134 + i * 26.4} y1="154" x2={134 + i * 26.4} y2="198" />)}
          <rect x="116" y="198" width="168" height="8" />
          <circle cx="200" cy="134" r="5" className="fill-[rgb(var(--c-gold))]" stroke="none" />
        </g>
      );
    case 'street-lighting':
      return (
        <g>
          {[0, 1, 2, 3, 4].map((i) => {
            const x = 70 + i * 68, h = 70 + (i % 2) * 8;
            return (
              <g key={i}>
                <path d={`M${x - 26} 210 L${x} ${210 - h + 8} L${x + 26} 210 Z`} fill={`url(#${beam})`} opacity={0.55 + r() * 0.3} />
                <line x1={x} y1="210" x2={x} y2={210 - h} stroke="rgb(var(--c-sand))" strokeWidth="2" />
                <line x1={x} y1={210 - h} x2={x + 12} y2={210 - h} stroke="rgb(var(--c-sand))" strokeWidth="2" />
                <circle cx={x + 12} cy={212 - h} r="3.5" fill="rgb(var(--c-gold))" />
              </g>
            );
          })}
        </g>
      );
    case 'education':
      return (
        <g className={cx(g, 'text-sand')} stroke="currentColor">
          <path d="M200 118 L270 146 L200 174 L130 146 Z" />
          <path d="M160 158 L160 186 C 180 200, 220 200, 240 186 L240 158" />
          <line x1="270" y1="146" x2="270" y2="182" /><circle cx="270" cy="186" r="4" className="fill-[rgb(var(--c-gold))]" stroke="none" />
        </g>
      );
    case 'healthcare':
      return (
        <g className={cx(g, 'text-sand')} stroke="currentColor">
          <rect x="130" y="120" width="140" height="86" rx="4" />
          {[0, 1, 2].map((row) => [0, 1, 2, 3].map((c) => <rect key={`${row}${c}`} x={142 + c * 22 + (c > 1 ? 40 : 0)} y={134 + row * 22} width="12" height="12" />))}
          <path d="M193 140 h14 v14 h14 v14 h-14 v14 h-14 v-14 h-14 v-14 h14 z" className="fill-[rgb(var(--c-gold))]" stroke="none" />
        </g>
      );
    case 'infrastructure':
      return (
        <g className={cx(g, 'text-sand')} stroke="currentColor">
          <path d="M40 200 C 140 170, 260 170, 360 200" /><path d="M40 210 C 140 180, 260 180, 360 210" />
          {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={60 + i * 26} y1={196 - Math.sin((i / 11) * Math.PI) * 22} x2={60 + i * 26} y2={208 - Math.sin((i / 11) * Math.PI) * 22} />)}
          <rect x="150" y="140" width="100" height="26" rx="13" /><circle cx="236" cy="153" r="4" className="fill-[rgb(var(--c-gold))]" stroke="none" />
        </g>
      );
    case 'industrial':
      return (
        <g className={cx(g, 'text-sand')} stroke="currentColor">
          <path d="M100 206 L100 160 L140 180 L140 160 L180 180 L180 160 L220 180 L220 206 Z" />
          <rect x="236" y="118" width="14" height="88" /><rect x="262" y="132" width="14" height="74" />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={110 + i * 28} y="190" width="10" height="16" className="fill-[rgb(var(--c-gold))]" stroke="none" opacity={0.7} />)}
        </g>
      );
    case 'commercial':
      return (
        <g className={cx(g, 'text-sand')} stroke="currentColor">
          <path d="M130 206 L130 130 L160 110 L160 206" /><path d="M176 206 L176 96 L206 84 L206 206" /><path d="M222 206 L222 120 L262 120 L262 206" />
          {Array.from({ length: 8 }).map((_, i) => <line key={i} x1="180" x2="202" y1={104 + i * 12} y2={104 + i * 12} strokeOpacity={0.6} />)}
          <circle cx="191" cy="76" r="4" className="fill-[rgb(var(--c-gold))]" stroke="none" />
        </g>
      );
    case 'renewable':
      return (
        <g>
          <circle cx="300" cy="86" r="22" fill="rgb(var(--c-gold))" opacity="0.9" />
          {Array.from({ length: 12 }).map((_, i) => { const a = (i / 12) * Math.PI * 2; return <line key={i} x1={300 + Math.cos(a) * 30} y1={86 + Math.sin(a) * 30} x2={300 + Math.cos(a) * 40} y2={86 + Math.sin(a) * 40} stroke="rgb(var(--c-gold))" strokeWidth="2" opacity="0.6" />; })}
          {[0, 1, 2].map((row) => [0, 1, 2, 3].map((c) => (
            <path key={`${row}${c}`} d={`M${70 + c * 50 + row * 18} ${150 + row * 18} l44 0 l-10 14 l-44 0 z`} fill="rgb(var(--c-emerald) / 0.55)" stroke="rgb(var(--c-sand))" strokeWidth="1" />
          )))}
        </g>
      );
  }
}

export function SectorArt({ sector, seed = 1, className, label }: { sector: Sector; seed?: number; className?: string; label?: string }) {
  const r = rand(seed);
  // Unique per instance: duplicated ids break when the first copy sits in a display:none container.
  const uid = useId().replace(/:/g, '');
  const gid = `g-${uid}`;
  const beam = `beam-${uid}`;
  return (
    <svg viewBox="0 0 400 240" className={cx('block h-full w-full', className)} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0b2a21" />
          <stop offset="0.6" stopColor="#0e3b2e" />
          <stop offset="1" stopColor="#14563f" />
        </linearGradient>
        <linearGradient id={beam} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="rgb(214 177 96)" stopOpacity="0.55" />
          <stop offset="1" stopColor="rgb(214 177 96)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="400" height="240" fill={`url(#${gid})`} />
      {Array.from({ length: 24 }).map((_, i) => <circle key={i} cx={r() * 400} cy={r() * 110} r={r() * 1.2 + 0.3} fill="#f6f3ec" opacity={0.15 + r() * 0.35} />)}
      <Dunes r={r} />
      <Motif sector={sector} r={r} beam={beam} />
    </svg>
  );
}
