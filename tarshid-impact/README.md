# TARSHID | Impact & Legacy

**Powering Efficiency. Creating National Impact.**

An interactive, bilingual (Arabic/English, RTL/LTR) corporate impact platform covering the journey, projects, recognition and environmental impact of the National Energy Services Company (TARSHID), Saudi Arabia. Every figure comes from a public source and is cited where it appears.

> Status: **built and tested locally — not deployed.** Deployment waits for owner approval. The repo-root `vercel.json` still builds `ik-lna-simulator` and has not been changed.

## Run

```bash
npm ci
npm run dev            # http://localhost:3000/en/  or /ar/
npm run verify         # typecheck + data-integrity tests + static build + browser E2E
SHOTS=1 npm run e2e    # also writes screenshots/ (after `npm run build`)
```

The build is a fully static export (`out/`, 76 pages): `/en/`, `/ar/`, `/{lang}/projects/{id}/` ×34, and `/{lang}/data/`.

Stack: Next.js 14 (App Router, static export), TypeScript, Tailwind CSS, Recharts, Framer Motion, Lucide, d3-geo (SVG map projection), self-hosted fonts (Manrope, Fraunces, IBM Plex Sans Arabic).

## Structure

| Path | Purpose |
|---|---|
| `src/data/sources.ts` | Source register (45 sources): publisher, URL, date, tier, how it was retrieved |
| `src/data/projects.ts` | 34 documented projects/programmes; every figure transcribed from a source |
| `src/data/milestones.ts` | 29 timeline milestones (2017 → 2026) |
| `src/data/recognition.ts` | Achievements (11), partnerships (13), outlook (6 official + 4 commentary) |
| `src/data/kpis.ts` | Executive indicators, including explicit "Data not publicly verified" entries |
| `src/data/tour.ts` | 7-step executive tour (300 s) |
| `src/lib/analytics.ts` | Aggregations and the flattened **content database** (data point · value · unit · year · scope · basis · status · source) |
| `scripts/build-geo.mjs` | Builds region paths from Natural Earth admin-1 (public domain) |
| `tests/data-integrity.test.ts` | Data-integrity guards (see Tests) |
| `scripts/e2e.mjs` | Playwright E2E against the static export |

## Data-integrity rules (enforced in code and tests)

- Every project, milestone, achievement, partnership and official outlook item resolves to ≥1 source. Every source is used.
- **Annual, lifetime and cumulative figures live in separate fields and are never summed together.** The 7.3 TWh figure is shown as an annual rate. Cumulative savings are shown as "Data not publicly verified".
- Every figure carries a **basis**: *achieved*, *expected*, *guaranteed*, *target* or *reported*. Most project releases state savings expected at launch, and those are labelled as such.
- "Derived" marks values computed from two published numbers (baseline − expected).
- Company-reported portfolio figures are kept separate from the platform's own **analytical aggregation** of documented projects, which is labelled as not an official figure. Programme targets (schools, street lighting) are excluded from that aggregation to avoid double counting.
- The map shows only verified locations: city centres named in the source, never site coordinates. Projects without a named location are listed separately, not placed on the map.
- Imagery is original SVG illustration, labelled as such. No logos or photos were used.

---

## Phase reports

### Phase 1 — Research, information architecture, design system
**Implemented:** source register, typed content model, bilingual dictionaries, design tokens (deep forest, emerald, off-white, warm sand, restrained gold, charcoal; light + dark), typography system, original logo mark and sector illustrations.
**Data sources:** 33 Saudi Press Agency releases (23 English, 10 Arabic), all read in full; Arab News (4 items); Asharq Al-Awsat (2); Riyadh Daily; Zawya (TARSHID press release); Enova partner press release (PDF); Eye of Riyadh; Wikipedia (used only to note a conflicting founding month). PIF's Super ESCO page returned HTTP 403, so its 2017 announcement is cited through Arab News and Asharq Al-Awsat.
**Not reachable:** the official site `tarshid.com.sa` failed TLS verification from the research environment, so none of its content is reflected. This is the top remaining gap.

### Phase 2 — Executive overview & KPI framework
**Verified figures:** founded 2017 (PIF announcement, 18 Oct 2017); SAR 1.9 bn capitalisation; exclusive royal-decree mandate; **7.3 TWh annual energy savings** across projects (2017 → Q3 2024), equivalent to 11.7 M barrels of oil, ~4.2 Mt of emissions and 69.4 M seedlings per year; 17,000+ government schools retrofitted; 8.3 M+ LED units; 183,000+ motion sensors; 95 street-lighting rehabilitation projects (as of 2023).
**Shown as "Data not publicly verified":** cumulative savings, total projects, total buildings, total streetlights installed.
**Derived (labelled):** geographic coverage (10 of 13 regions with a documented project or programme) and sectors served.

### Phase 3 — Interactive timeline
29 milestones from 2017 to Sep 2026 across 8 categories, with a year rail, category filters and a detail panel (a dialog on mobile) showing date, category, illustration, related project and sources.

### Phase 4 — Saudi map & project portfolio
SVG choropleth of the 13 regions (Natural Earth, public domain), shaded by number of documented projects. City markers, a region panel (projects, buildings, expected annual kWh, CO₂), multi-region programmes and unmapped projects. Keyboard-operable.
Portfolio: full-text search (EN + AR), 8 sector filters, status filter, 3 sorts, and 34 static detail pages with energy and environmental indicators, data notes, sources, a location mini-map and related projects.

### Phase 5 — Achievements & certifications
- **Confirmed:** PMI Global Summit 2023 (Technology Project of the Year, 1st); Kahramaa TARSHEED Conserving Building award (GCC, 2024); Great Place to Work® 2024–25; ISO 27001:2022, ISO 9001:2015 and ISO 45001:2018 (2025).
- **Announced, not independently verified:** ISO 14001:2015 and ISO 50001:2018. Certification bodies were not disclosed.
- **LEED:** no TARSHID LEED certification was found, and the platform says so.

### Phase 6 — Environmental impact analytics
Company portfolio panel (annual), documented-project aggregation (analytical, mixed basis) and a cumulative panel (not verified). A by-project chart switches between kWh, CO₂, barrels of oil and %, with a table-view toggle. Also: sector chart, announcements by year (palette checked with the dataviz validator in light and dark), programmes shown separately, and lifetime figures (SAR) shown separately.

### Phase 7 — Partnerships & future outlook
13 documented partnerships, filterable by Government, Public sector, Commercial, Industrial, and Strategic & technology. The outlook separates **6 official, quoted, sourced directions** from **4 items of labelled analytical commentary**.

### Phase 8 — Arabic/English & executive mode
URL-based locales (`/en/`, `/ar/`) with full RTL, Arabic typography, mirrored charts and Latin digits in Arabic for numeric legibility. Light/dark theme stored per viewer.
The executive tour has 7 steps (~5 min) with auto-advance, pause, previous/next, keyboard control (←/→, Space, Esc) and a progress bar. Steps drive the UI, e.g. selecting Riyadh on the map.

### Phase 9 — Testing & deployment readiness
- `npm run typecheck`: clean.
- `npm test`: **19/19** data-integrity tests. They check sources resolve, no unused sources, EN/AR completeness, identical UI key trees, saving-% consistency, annual vs lifetime separation, no double counting, geography sanity and a tour length of ~5 min.
- `npm run e2e`: **58/58** browser checks. Covered: every section in EN and AR; lang/dir; source popovers; timeline filters; map region selection (list and path); portfolio search, sector and status filters; achievement dialog plus Esc; chart rendering and table toggle; partnership filter; outlook separation; theme toggle; tour open, advance (selects Riyadh) and exit; language switch; project detail lifetime separation and source links; next-project navigation; data table filter and CSV download; no horizontal overflow at 390 px in EN and AR; mobile menu and dialogs; all 68 project pages return 200; zero console or page errors.
- Bugs found and fixed during testing: inverted map polygon winding; React hydration mismatch in the count-up; mobile layout widened by the portfolio selects; duplicate SVG gradient IDs.

**Before deployment (needs your approval):** decide the hosting target. The repo-root `vercel.json` currently deploys `ik-lna-simulator`, so this app needs its own project or a root-directory setting. Also decide whether to keep the "independent showcase" disclaimer; if TARSHID commissions the work, replace it and add official brand assets with permission.

## Remaining data gaps

1. Official TARSHID website content: not retrieved (TLS failure).
2. Cumulative savings, total projects, total buildings and total streetlights installed: not published.
3. Measured & verified post-retrofit savings for most projects: only expected savings are published.
4. Completion status of most "launched" projects.
5. Site coordinates, so the map uses city centres and regions only.
6. Licensed project photography.
7. ISO certification bodies, and confirmation of ISO 14001 and ISO 50001.
8. Siemens–TARSHID (National Information Centre) contract: reported in search results only, page unreachable, so excluded.
