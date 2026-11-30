import { describe, expect, it } from 'vitest';
import { SOURCES, SOURCE_MAP } from '@/data/sources';
import { PROJECTS } from '@/data/projects';
import { MILESTONES } from '@/data/milestones';
import { ACHIEVEMENTS, PARTNERSHIPS, OUTLOOK } from '@/data/recognition';
import { KPIS } from '@/data/kpis';
import { TOUR } from '@/data/tour';
import { REGION_SHAPES } from '@/data/geo.generated';
import { annualSaving, contentDatabase, documentedTotals, isSiteProject, savingPercent } from '@/lib/analytics';
import { DICT } from '@/i18n/ui';
import type { Bi } from '@/data/types';

const bi = (b: Bi | null | undefined, where: string) => {
  if (!b) return;
  expect(b.en.trim(), `${where} en`).not.toBe('');
  expect(b.ar.trim(), `${where} ar`).not.toBe('');
  // Identical strings are allowed for symbols and brand names (e.g. "%", "Great Place to Work®").
  if (b.ar !== b.en) expect(/[؀-ۿ]/.test(b.ar), `${where} ar has Arabic script`).toBe(true);
};

describe('sources', () => {
  it('have unique ids and https URLs', () => {
    const ids = new Set<string>();
    for (const s of SOURCES) {
      expect(ids.has(s.id), s.id).toBe(false);
      ids.add(s.id);
      expect(s.url.startsWith('https://'), s.id).toBe(true);
      expect(/^\d{4}(-\d{2}(-\d{2})?)?$/.test(s.date), `${s.id} date`).toBe(true);
    }
  });
  it('are all referenced at least once', () => {
    const used = new Set<string>();
    for (const r of [...PROJECTS, ...MILESTONES, ...ACHIEVEMENTS, ...PARTNERSHIPS, ...OUTLOOK, ...KPIS]) r.sourceIds.forEach((id) => used.add(id));
    const unused = SOURCES.filter((s) => !used.has(s.id)).map((s) => s.id);
    expect(unused).toEqual([]);
  });
});

describe('every factual record is sourced', () => {
  const resolve = (ids: string[], where: string) => ids.forEach((id) => expect(SOURCE_MAP[id], `${where} -> ${id}`).toBeDefined());
  it('projects', () => PROJECTS.forEach((p) => { expect(p.sourceIds.length, p.id).toBeGreaterThan(0); resolve(p.sourceIds, p.id); }));
  it('milestones', () => MILESTONES.forEach((m) => { expect(m.sourceIds.length, m.id).toBeGreaterThan(0); resolve(m.sourceIds, m.id); }));
  it('achievements', () => ACHIEVEMENTS.forEach((a) => { expect(a.sourceIds.length, a.id).toBeGreaterThan(0); resolve(a.sourceIds, a.id); }));
  it('partnerships', () => PARTNERSHIPS.forEach((p) => { expect(p.sourceIds.length, p.id).toBeGreaterThan(0); resolve(p.sourceIds, p.id); }));
  it('official outlook items are sourced; commentary is not presented as sourced fact', () => {
    OUTLOOK.forEach((o) => {
      resolve(o.sourceIds, o.id);
      if (o.kind === 'official') expect(o.sourceIds.length, o.id).toBeGreaterThan(0);
    });
  });
  it('KPIs with a value have sources; unverified KPIs have no value', () => {
    KPIS.forEach((k) => {
      resolve(k.sourceIds, k.id);
      if (k.status === 'not-verified') expect(k.value, k.id).toBeNull();
      else { expect(k.value, k.id).not.toBeNull(); expect(k.sourceIds.length, k.id).toBeGreaterThan(0); }
    });
  });
});

describe('bilingual completeness', () => {
  it('all content has en + ar', () => {
    PROJECTS.forEach((p) => { bi(p.name, p.id); bi(p.client, p.id); bi(p.description, p.id); bi(p.city, p.id); bi(p.note, p.id); });
    MILESTONES.forEach((m) => { bi(m.title, m.id); bi(m.description, m.id); });
    ACHIEVEMENTS.forEach((a) => { bi(a.title, a.id); bi(a.description, a.id); bi(a.issuer, a.id); });
    PARTNERSHIPS.forEach((p) => { bi(p.partner, p.id); bi(p.agreement, p.id); bi(p.scope, p.id); });
    OUTLOOK.forEach((o) => { bi(o.title, o.id); bi(o.body, o.id); bi(o.quote, o.id); });
    KPIS.forEach((k) => { bi(k.label, k.id); bi(k.unit, k.id); bi(k.note, k.id); });
    TOUR.forEach((t) => { bi(t.title, t.id); bi(t.narration, t.id); });
  });
  it('UI dictionaries have identical key structure', () => {
    const keys = (o: unknown, p = ''): string[] => typeof o === 'object' && o ? Object.entries(o).flatMap(([k, v]) => keys(v, `${p}.${k}`)) : [p];
    expect(keys(DICT.ar).sort()).toEqual(keys(DICT.en).sort());
    keys(DICT.ar).forEach((k) => {
      const v = k.split('.').slice(1).reduce<any>((o, s) => o[s], DICT.ar);
      expect(String(v).trim(), k).not.toBe('');
    });
  });
});

describe('numeric consistency', () => {
  it('stated saving % agrees with baseline/expected within rounding (or is noted)', () => {
    for (const p of PROJECTS) {
      if (p.baselineKWh && p.expectedKWh && p.savingPct) {
        const derived = ((p.baselineKWh - p.expectedKWh) / p.baselineKWh) * 100;
        // Sources round "approximately 38 → 22 million"; allow 6 points, or a published note explaining the gap.
        if (Math.abs(derived - p.savingPct) > 6) expect(p.note, `${p.id}: ${derived.toFixed(1)} vs ${p.savingPct}`).toBeDefined();
      }
      if (p.baselineKWh && p.expectedKWh) expect(p.expectedKWh, p.id).toBeLessThan(p.baselineKWh);
    }
  });
  it('annual and lifetime are never mixed: lifetime figures live only in lifetime fields', () => {
    const sar = PROJECTS.find((p) => p.id === 'sar-railways')!;
    expect(sar.co2t).toBeUndefined();
    expect(sar.boe).toBeUndefined();
    expect(sar.lifetimeKWh).toBe(105_000_000);
    expect(annualSaving(sar)!.kwh).toBe(7_000_000);
  });
  it('documented aggregation excludes programmes and street lighting (no double counting)', () => {
    const t = documentedTotals();
    const included = PROJECTS.filter(isSiteProject);
    expect(included.some((p) => p.status === 'program')).toBe(false);
    expect(included.some((p) => p.sector === 'street-lighting')).toBe(false);
    expect(t.kwh).toBeGreaterThan(0);
    // Analytical aggregation must stay well below the company-reported 7.3 TWh annual figure.
    expect(t.kwh).toBeLessThan(7.3e9);
  });
  it('derived percentages are flagged', () => {
    const hail = PROJECTS.find((p) => p.id === 'hail-technical-college')!;
    expect(savingPercent(hail)).toEqual({ pct: 14.3, derived: true });
  });
  it('the cumulative KPI is explicitly unverified', () => {
    const c = KPIS.find((k) => k.scope === 'cumulative')!;
    expect(c.status).toBe('not-verified');
    expect(c.value).toBeNull();
  });
});

describe('geography', () => {
  it('has all 13 regions with paths', () => {
    expect(REGION_SHAPES.length).toBe(13);
    REGION_SHAPES.forEach((r) => expect(r.d.length).toBeGreaterThan(100));
  });
  it('projects reference valid regions; mapped markers sit in Saudi Arabia', () => {
    const ids = new Set(REGION_SHAPES.map((r) => r.id));
    for (const p of PROJECTS) {
      if (p.region) expect(ids.has(p.region), p.id).toBe(true);
      p.regions?.forEach((r) => expect(ids.has(r), p.id).toBe(true));
      if (p.coords) {
        const [lon, lat] = p.coords;
        expect(lon > 34 && lon < 56 && lat > 16 && lat < 33, p.id).toBe(true);
        expect(p.region, `${p.id} has coords but no region`).not.toBeNull();
      }
      if (!p.region && !p.regions) expect(p.coords, p.id).toBeUndefined();
    }
  });
});

describe('content database', () => {
  it('rows carry unit, year, scope, basis, status and sources', () => {
    const rows = contentDatabase();
    expect(rows.length).toBeGreaterThan(150);
    rows.forEach((r) => {
      bi(r.unit, r.id); bi(r.point, r.id);
      expect(r.year, r.id).not.toBe('');
      expect(r.status === 'not-verified' || r.sourceIds.length > 0, r.id).toBe(true);
    });
  });
  it('the tour runs about five minutes', () => {
    const total = TOUR.reduce((a, s) => a + s.seconds, 0);
    expect(total).toBeGreaterThanOrEqual(270);
    expect(total).toBeLessThanOrEqual(330);
  });
});
