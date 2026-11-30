import { PROJECTS } from '@/data/projects';
import { KPIS } from '@/data/kpis';
import { MILESTONES } from '@/data/milestones';
import { ACHIEVEMENTS, PARTNERSHIPS } from '@/data/recognition';
import type { Bi, Project, RegionId, Sector, Verification, Scope, Basis } from '@/data/types';

export const SECTORS: Sector[] = ['government', 'street-lighting', 'education', 'healthcare', 'infrastructure', 'industrial', 'commercial', 'renewable'];

/** Annual kWh saving for a project, and whether it was derived from baseline − expected. */
export function annualSaving(p: Project): { kwh: number; derived: boolean } | null {
  if (typeof p.savingKWh === 'number') return { kwh: p.savingKWh, derived: false };
  if (typeof p.baselineKWh === 'number' && typeof p.expectedKWh === 'number') return { kwh: p.baselineKWh - p.expectedKWh, derived: true };
  return null;
}

/** Saving percentage stated by source, else derived from baseline/expected. */
export function savingPercent(p: Project): { pct: number; derived: boolean } | null {
  if (typeof p.savingPct === 'number') return { pct: p.savingPct, derived: false };
  const s = annualSaving(p);
  if (s && p.baselineKWh) return { pct: Math.round((s.kwh / p.baselineKWh) * 1000) / 10, derived: true };
  return null;
}

/** Projects that are single-site building/solar projects (excludes nationwide programmes) — used for aggregation. */
export function isSiteProject(p: Project) {
  return p.status !== 'program' && p.sector !== 'street-lighting';
}

export interface RegionStats {
  projects: Project[];
  programmes: Project[];
  buildings: number;
  buildingsPlus: boolean;
  annualKWh: number;
  annualCo2t: number;
  solarKW: number;
  sectors: Sector[];
}

export function regionStats(region: RegionId): RegionStats {
  const projects = PROJECTS.filter((p) => p.region === region);
  const programmes = PROJECTS.filter((p) => p.region !== region && p.regions?.includes(region));
  let buildings = 0, buildingsPlus = false, annualKWh = 0, annualCo2t = 0, solarKW = 0;
  for (const p of projects) {
    if (p.buildings) { buildings += p.buildings; if (p.buildingsQualifier) buildingsPlus = true; }
    if (isSiteProject(p)) {
      const s = annualSaving(p); if (s) annualKWh += s.kwh;
      if (p.co2t) annualCo2t += p.co2t;
    }
    if (p.solarKW && p.status !== 'study') solarKW += p.solarKW;
  }
  const sectors = Array.from(new Set(projects.map((p) => p.sector)));
  return { projects, programmes, buildings, buildingsPlus, annualKWh, annualCo2t, solarKW, sectors };
}

export function regionCounts(): Record<RegionId, number> {
  const out = {} as Record<RegionId, number>;
  for (const p of PROJECTS) {
    const rs = new Set<RegionId>([...(p.region ? [p.region] : []), ...(p.regions ?? [])]);
    rs.forEach((r) => { out[r] = (out[r] ?? 0) + 1; });
  }
  return out;
}

/** Documented-project aggregation (analytical, not an official TARSHID figure). Annual only. */
export function documentedTotals() {
  const site = PROJECTS.filter(isSiteProject);
  let kwh = 0, co2 = 0, boe = 0, solar = 0, buildings = 0;
  for (const p of site) {
    const s = annualSaving(p); if (s) kwh += s.kwh;
    co2 += p.co2t ?? 0; boe += p.boe ?? 0; if (p.solarKW && p.status !== 'study') solar += p.solarKW; buildings += p.buildings ?? 0;
  }
  return { count: site.length, kwh, co2, boe, solar, buildings };
}

export function bySector() {
  return SECTORS.map((s) => {
    const ps = PROJECTS.filter((p) => p.sector === s);
    const kwh = ps.filter(isSiteProject).reduce((a, p) => a + (annualSaving(p)?.kwh ?? 0), 0);
    return { sector: s, count: ps.length, kwh };
  });
}

export function launchesByYear() {
  const m = new Map<number, { year: number; launched: number; completed: number; other: number }>();
  for (const p of PROJECTS) {
    const y = Number(p.statusDate.slice(0, 4));
    const row = m.get(y) ?? { year: y, launched: 0, completed: 0, other: 0 };
    if (p.status === 'completed') row.completed++; else if (p.status === 'launched') row.launched++; else row.other++;
    m.set(y, row);
  }
  return Array.from(m.values()).sort((a, b) => a.year - b.year);
}

// ---------- Structured content database (flattened) ----------
export interface DbRow {
  id: string;
  entity: Bi;
  point: Bi;
  value: string;
  unit: Bi;
  year: string;
  scope: Scope;
  basis: Basis;
  status: Verification;
  sourceIds: string[];
}

const U = {
  kwh: { en: 'kWh / year', ar: 'كيلوواط ساعة / سنة' },
  kwhLife: { en: 'kWh (project lifetime)', ar: 'كيلوواط ساعة (عمر المشروع)' },
  pct: { en: '%', ar: '%' },
  t: { en: 't CO₂ / year', ar: 'طن ثاني أكسيد الكربون / سنة' },
  tLife: { en: 't CO₂ (project lifetime)', ar: 'طن (عمر المشروع)' },
  boe: { en: 'barrels oil eq. / year', ar: 'برميل نفط مكافئ / سنة' },
  boeLife: { en: 'barrels oil eq. (lifetime)', ar: 'برميل نفط مكافئ (عمر المشروع)' },
  kw: { en: 'kW (installed / system capacity)', ar: 'كيلوواط (قدرة النظام)' },
  bld: { en: 'buildings', ar: 'مبنى' },
  m2: { en: 'm²', ar: 'م²' },
  lamps: { en: 'lamps', ar: 'مصباح' },
  seed: { en: 'seedlings / year (equivalence)', ar: 'شتلة / سنة (معادل)' },
};
const P = {
  baseline: { en: 'Baseline annual consumption', ar: 'الاستهلاك السنوي قبل التأهيل' },
  expected: { en: 'Consumption after retrofit', ar: 'الاستهلاك بعد التأهيل' },
  saving: { en: 'Annual energy saving', ar: 'الوفر السنوي في الطاقة' },
  pct: { en: 'Energy saving', ar: 'نسبة الوفر' },
  co2: { en: 'CO₂ avoided', ar: 'الانبعاثات المتفاداة' },
  boe: { en: 'Oil equivalent', ar: 'النفط المكافئ' },
  solar: { en: 'Solar capacity', ar: 'القدرة الشمسية' },
  bld: { en: 'Buildings in scope', ar: 'المباني ضمن النطاق' },
  area: { en: 'Floor area', ar: 'المساحة' },
  lamps: { en: 'LED lamps', ar: 'مصابيح LED' },
  seed: { en: 'Seedling equivalence', ar: 'المعادل بالشتلات' },
  lifeKwh: { en: 'Lifetime energy saving', ar: 'الوفر على مدى عمر المشروع' },
  lifeCo2: { en: 'Lifetime CO₂ avoided', ar: 'الانبعاثات المتفاداة على مدى عمر المشروع' },
  lifeBoe: { en: 'Lifetime oil equivalent', ar: 'النفط المكافئ على مدى عمر المشروع' },
};

export function contentDatabase(): DbRow[] {
  const rows: DbRow[] = [];
  for (const k of KPIS) {
    rows.push({ id: k.id, entity: { en: 'TARSHID (company)', ar: 'ترشيد (الشركة)' }, point: k.label, value: k.value === null ? '' : String(k.value), unit: k.unit, year: k.year, scope: k.scope, basis: k.basis, status: k.status, sourceIds: k.sourceIds });
  }
  for (const p of PROJECTS) {
    const year = p.statusDate.slice(0, 4);
    const add = (key: string, point: Bi, v: number | undefined, unit: Bi, scope: Scope, basis: Basis = p.basis) => {
      if (typeof v !== 'number') return;
      rows.push({ id: `${p.id}:${key}`, entity: p.name, point, value: String(v), unit, year, scope, basis, status: 'verified', sourceIds: p.sourceIds });
    };
    add('buildings', P.bld, p.buildings, U.bld, 'count', 'reported');
    add('area', P.area, p.areaM2, U.m2, 'point', 'reported');
    add('baseline', P.baseline, p.baselineKWh, U.kwh, 'annual', 'reported');
    add('expected', P.expected, p.expectedKWh, U.kwh, 'annual');
    add('saving', P.saving, p.savingKWh, U.kwh, 'annual');
    add('pct', P.pct, p.savingPct, U.pct, 'percent');
    add('co2', P.co2, p.co2t, U.t, 'annual');
    add('boe', P.boe, p.boe, U.boe, 'annual');
    add('seed', P.seed, p.seedlings, U.seed, 'annual');
    add('solar', P.solar, p.solarKW, U.kw, 'point', 'reported');
    add('lamps', P.lamps, p.lamps, U.lamps, 'count', 'reported');
    add('lifeKwh', P.lifeKwh, p.lifetimeKWh, U.kwhLife, 'lifetime');
    add('lifeCo2', P.lifeCo2, p.lifetimeCo2t, U.tLife, 'lifetime');
    add('lifeBoe', P.lifeBoe, p.lifetimeBoe, U.boeLife, 'lifetime');
  }
  return rows;
}

export const COUNTS = {
  projects: PROJECTS.length,
  milestones: MILESTONES.length,
  achievements: ACHIEVEMENTS.length,
  partnerships: PARTNERSHIPS.length,
};
