// Content model for TARSHID | Impact & Legacy.
// Every factual record carries one or more sourceIds that resolve to an entry in sources.ts.

export type Lang = 'en' | 'ar';
export type Bi = { en: string; ar: string };

/** How a source was retrieved during research. */
export type Retrieval =
  | 'direct' // page fetched and read in full during research
  | 'search-index'; // page blocked to automated retrieval; content confirmed via search-engine index only

export interface Source {
  id: string;
  publisher: string;
  title: string;
  url: string;
  date: string; // ISO publication date: YYYY-MM-DD, or YYYY-MM / YYYY when the source gives no exact day
  lang: Lang;
  tier: 1 | 2 | 3 | 4 | 5; // 1 TARSHID, 2 PIF, 3 SPA, 4 government, 5 partner / reputable media
  retrieval: Retrieval;
  accessed: string; // ISO date the research pass read it
}

/** Verification status shown to users. */
export type Verification =
  | 'verified' // figure appears verbatim in a source read directly
  | 'reported' // figure appears in a secondary/indexed source; primary page not readable
  | 'not-verified'; // no public source found — shown as "Data not publicly verified"

/** What the number describes. Annual and cumulative are never mixed. */
export type Scope =
  | 'annual' // per-year rate
  | 'cumulative' // summed over a stated period
  | 'lifetime' // summed over a contract / project lifetime
  | 'count' // a count of things
  | 'point' // a one-off fact (date, amount)
  | 'percent';

/** Whether a figure is achieved, expected, guaranteed or a target. */
export type Basis = 'achieved' | 'expected' | 'guaranteed' | 'target' | 'reported';

export type Sector =
  | 'government'
  | 'street-lighting'
  | 'education'
  | 'healthcare'
  | 'infrastructure'
  | 'industrial'
  | 'commercial'
  | 'renewable';

export type RegionId =
  | 'riyadh' | 'makkah' | 'madinah' | 'eastern' | 'qassim' | 'hail' | 'tabuk'
  | 'northern-borders' | 'jazan' | 'najran' | 'baha' | 'jouf' | 'asir';

export type ProjectStatus = 'launched' | 'completed' | 'contracted' | 'study' | 'program';

export interface Project {
  id: string;
  name: Bi;
  client: Bi;
  sector: Sector;
  /** Single verified region, or null when the scope is multi-region or the location is not publicly specified. */
  region: RegionId | null;
  /** Regions covered when a programme spans several (street lighting, schools). */
  regions?: RegionId[];
  city: Bi | null;
  /** [longitude, latitude] of the named city (city centre — not a site coordinate). */
  coords?: [number, number];
  status: ProjectStatus;
  /** Date of the announcement that established the status (ISO). */
  statusDate: string;
  description: Bi;
  measures?: number;
  buildings?: number;
  buildingsQualifier?: 'more-than';
  areaM2?: number;
  baselineKWh?: number; // annual
  expectedKWh?: number; // annual, after retrofit
  savingKWh?: number; // annual
  savingPct?: number;
  co2t?: number; // annual metric tonnes avoided
  boe?: number; // annual barrels of oil equivalent
  seedlings?: number; // annual environmental equivalence as stated by source
  solarKW?: number;
  lifetimeKWh?: number; // only when a source gives a lifetime figure
  lifetimeCo2t?: number;
  lifetimeBoe?: number;
  lamps?: number;
  /** Basis for the savings/impact numbers on this record. */
  basis: Basis;
  note?: Bi;
  sourceIds: string[];
}

export type MilestoneCategory =
  | 'establishment'
  | 'program'
  | 'project'
  | 'award'
  | 'certification'
  | 'partnership'
  | 'clean-energy'
  | 'milestone';

export interface Milestone {
  id: string;
  date: string; // ISO (YYYY-MM or YYYY-MM-DD)
  category: MilestoneCategory;
  title: Bi;
  description: Bi;
  projectId?: string;
  sourceIds: string[];
}

export type AchievementType = 'award' | 'iso' | 'workplace' | 'mandate' | 'milestone' | 'leed';

export interface Achievement {
  id: string;
  type: AchievementType;
  year: number;
  date?: string;
  title: Bi;
  issuer: Bi;
  description: Bi;
  status: 'confirmed' | 'announced' | 'not-found';
  sourceIds: string[];
}

export type PartnerType = 'government' | 'public' | 'commercial' | 'industrial' | 'strategic';

export interface Partnership {
  id: string;
  partner: Bi;
  type: PartnerType;
  agreement: Bi;
  date: string;
  scope: Bi;
  projectId?: string;
  sourceIds: string[];
}

export interface DataPoint {
  id: string;
  label: Bi;
  value: number | null; // null => Data not publicly verified
  display?: Bi; // optional formatted override (e.g. "17,000+")
  unit: Bi;
  year: string;
  scope: Scope;
  basis: Basis;
  status: Verification;
  note?: Bi;
  sourceIds: string[];
}

export interface OutlookItem {
  id: string;
  theme: 'efficiency' | 'renewable' | 'smart' | 'industrial' | 'buildings' | 'national';
  kind: 'official' | 'commentary';
  title: Bi;
  body: Bi;
  quote?: Bi;
  sourceIds: string[];
}
