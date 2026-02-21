# Unified Port AI Dashboard Implementation Plan

Created: 2026-02-21
Status: PENDING
Approved: No
Iterations: 0
Worktree: No

> **Status Lifecycle:** PENDING → COMPLETE → VERIFIED
> **Iterations:** Tracks implement→verify cycles (incremented by verify phase)

## Summary

**Goal:** Merge three React dashboard apps (App--20260221-01, App-20260220, App-20260221-02) into a single unified app using App-01's dark theme/sidebar design, amplify customer discovery data from the MD research, incorporate the Port Logistics Ecosystem Primer as a rich reference section, add the Tariff Intelligence deep-dive as a seamless additional section, and flag content gaps/conflicts between source apps.

**Architecture:** Multi-file React component architecture. App-01's dark theme (design tokens `C`) and sidebar navigation is the shell. Each section is an independent component file. Shared components and data are extracted to keep files under 300 lines. Navigation expands from 7 to 10 sections.

**Tech Stack:** React + TypeScript, recharts, lucide-react (all already in use)

## Scope

### In Scope

- Unified sidebar navigation with 10 sections
- App-01's 7 sections preserved as the backbone (some expanded)
- App-20220's Architecture Reference content as a new section
- App-20220's expanded 9 ideas integrated into Solutions Matrix
- App-20221-02's Tariff Intelligence as a dedicated deep-dive section
- Amplified Customer Discovery with full data from customer-discovery.md
- Enriched Ecosystem section with Port Logistics Primer narrative
- Gaps & Conflicts section highlighting differences between source apps
- Shared component extraction (Card, Badge, Stat, SectionTitle, ProgressBar)
- Data extraction to separate files

### Out of Scope

- App-20220's light theme — everything uses App-01's dark theme
- App-20220's search/filter UI within the Architecture section (simplify to static display)
- App-20220's Ideas mode labor/pattern filtering (ideas shown in unified matrix)
- Any new features not present in the three source apps
- Backend/API — this is a static React dashboard

## Prerequisites

- React project already set up with recharts + lucide-react
- Existing `src/App.tsx` will be replaced
- **TypeScript baseline:** Run `npx tsc --noEmit` before Task 1 to establish baseline error count. Each task's DoD requires no NEW TypeScript errors beyond baseline.
- **DOCX extraction method:** The Read tool cannot parse .docx binary files. Use python3 zipfile extraction: `python3 -c "import zipfile, xml.etree.ElementTree as ET; z=zipfile.ZipFile('research/Port_Logistics_Ecosystem_Primer_1.docx'); root=ET.fromstring(z.read('word/document.xml')); ns={'w':'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}; [print(p.text) for p in root.iter() if p.tag.endswith('}t')]"` — this was verified to work and produces ~176 lines of narrative content.

## Conflict Resolution Rules

When App-01 and App-20220 data conflicts:

1. **App-01 values are canonical** in primary displays (top-line stats, ranking, hero cards)
2. **App-20220 values shown as ranges/alternatives** where they add context (e.g., pricing shown as "$1,500/mo (App-01) / $500–$3K/mo range (App-20220)")
3. **Specific resolutions:**
   - **Pricing:** App-01's point estimates are the headline; App-20220's ranges shown as "market range" context
   - **TAM:** App-01's figure used in primary displays; App-20220's figure noted as "broader scope estimate"
   - **Idea scores:** App-01's composite scores are canonical; 3 unscored ideas from App-20220 get "Not Scored" badge
   - **Rankings:** App-01's ordering preserved (Drayage #1, FF Agent #2, Tariff #3)

## Context for Implementer

- **Patterns to follow:** App-01's component style — inline styles via `style={{}}`, design tokens object `C`, functional components, no CSS files
- **Conventions:** All colors from design tokens. `Card`, `Badge`, `Stat`, `SectionTitle` are shared primitives. Charts use recharts `ResponsiveContainer`.
- **Key files to read first:** `src/App--20260221-01.tsx` (the base theme/structure), `src/App-20260220.tsx` (architecture + 9 ideas data), `src/App-20260221-02.tsx` (tariff deep-dive)
- **Gotchas:** App-20220 uses a light theme — all its content must be re-styled to dark theme. Its ideas numbering differs from App-01's ranking.
- **Domain context:** Port logistics AI startup dashboard. Two lead products: FF Ops Agent (info hub) and Drayage Orchestration (physical hub). The ecosystem has 8 business types.

## Content Gap Analysis

These gaps/conflicts exist between the three source apps and will be highlighted in a dedicated "Gaps & Conflicts" section:

| Gap | App-01 | App-20220 | App-02 | Resolution |
|-----|--------|-----------|--------|------------|
| **Idea count** | 6 ideas scored | 9 ideas with full tech stacks | 1 idea (Tariff) deep | Show all 9 in matrix, top-2 emphasized |
| **Top picks** | Drayage #1 (55.4), FF Agent #2 (55.3) | No ranking — all 9 equal | Tariff is THE pick | Preserve App-01 ranking; Tariff as deep-dive option |
| **Ideas not in App-01** | Missing: CapEx Controls, Port Real Estate, Grant Optimization | Has all 9 | N/A | Add 3 missing ideas from App-20220 data |
| **FF Agent pricing** | $1,500/mo + $3/shipment | $500–$3K/mo + $2–5/shipment | N/A | Flag range difference |
| **Tariff TAM** | $400M–$1.2B | $8B trade compliance | ~$8B | Flag discrepancy — different scope definitions |
| **Architecture content** | None | 14 detailed sections | 4-layer arch brief | Architecture Reference section from App-20220 |
| **Customer discovery depth** | 20 named companies (4/segment) | None | 6 beachhead cards | Amplify to 50+ companies from MD |
| **Ecosystem detail** | 8 player cards + timeline | None | None | Enrich with full docx narrative |
| **Competitor analysis** | None | None | 8 competitors profiled | Include in Tariff section |

## Runtime Environment

- **Start command:** `npm run dev` or `bun dev`
- **Port:** Vite default (5173)
- **Verification steps after final task:**
  1. Run `npm run dev`, open `http://localhost:5173`
  2. Verify 10 sidebar items render with correct icons and labels
  3. Click each nav item — section switches and displays content
  4. Verify dark theme consistent across all sections (background `#0B1120`, cards `#1A2332`)
  5. Solutions Matrix: 9 ideas visible, bar chart renders, top-3 cards show scores
  6. Customer Discovery: 50+ companies across segments, collapsible subsections toggle
  7. Ecosystem Primer: 8 player cards, "Follow the Container" narrative, money flow table
  8. Architecture Reference: all sections render with collapsible cards, tables readable
  9. Tariff Deep Dive: all 8 sub-sections visible, charts render
  10. Gaps & Conflicts: gap table and source coverage matrix display

## Progress Tracking

**MANDATORY: Update this checklist as tasks complete.**

- [ ] Task 1: Extract shared components and design tokens
- [ ] Task 2: Extract data files (ideas, architecture, discovery, ecosystem)
- [ ] Task 3: Build main App shell with 10-section sidebar navigation
- [ ] Task 4: Port Executive Summary section
- [ ] Task 5: Port Market Intelligence section
- [ ] Task 6: Port Gap Analysis section
- [ ] Task 7: Build expanded Solutions Matrix (all 9 ideas)
- [ ] Task 8: Build amplified Customer Discovery section
- [ ] Task 9: Build enriched Ecosystem Primer section
- [ ] Task 10: Port Business Plan section
- [ ] Task 11: Build Architecture Reference section (from App-20220)
- [ ] Task 12: Build Tariff Intelligence deep-dive section (from App-02)
- [ ] Task 13: Build Gaps & Conflicts section

**Total Tasks:** 13 | **Completed:** 0 | **Remaining:** 13

## Implementation Tasks

### Task 1: Extract shared components and design tokens

**Objective:** Create `src/components/shared.tsx` containing all reusable primitives and the design tokens constant `C`.

**Dependencies:** None

**Files:**
- Create: `src/components/shared.tsx`

**Key Decisions / Notes:**
- Design tokens from App-01 lines 6-14 (`C` object) — these are THE canonical color system. App-02 uses a `COLORS` object with different token names; all references must be converted to `C` tokens during porting.
- Components: `Card`, `Badge`, `Stat`, `SectionTitle`, `ProgressBar` from App-01 lines 28-62
- Add `Collapsible({ title, children, defaultOpen? })` component with consistent expand/collapse icon (ChevronDown from lucide-react), smooth transition, and `aria-expanded` attribute. This is used by Tasks 7, 8, 9, and 11.
- Export `createTooltipStyle(overrides?)` factory function rather than a static constant — returns `{ contentStyle: { background: C.elevated, border: C.border, color: C.text }, ...overrides }`. This allows per-chart customization while maintaining a default.
- Export all as named exports

**Definition of Done:**
- [ ] Design tokens `C` exported with exact values from App-01 lines 6-14
- [ ] 5 shared UI components exported: `Card`, `Badge`, `Stat`, `SectionTitle`, `ProgressBar`
- [ ] `Collapsible` component exported with ChevronDown toggle icon and aria-expanded
- [ ] `createTooltipStyle` factory function exported
- [ ] No other color token objects (COLORS, theme, etc.) exist — `C` is the single source
- [ ] File under 200 lines
- [ ] No new TypeScript errors beyond baseline

**Verify:** `npx tsc --noEmit`

---

### Task 2: Extract data files

**Objective:** Create data files containing the large data arrays extracted from all three source apps and the research documents.

**Dependencies:** None

**Files:**
- Create: `src/data/ideas.ts` — All 9 ideas from App-20220 (with scores from App-01 where available)
- Create: `src/data/architecture.ts` — Architecture sections from App-20220 (ARCH_SECTIONS)
- Create: `src/data/discovery.ts` — Amplified customer targets from customer-discovery.md
- Create: `src/data/ecosystem.ts` — Ecosystem data from docx + App-01's player/timeline data
- Create: `src/data/tariff.ts` — Tariff-specific data from App-02

**Key Decisions / Notes:**

**Ideas merge strategy (ideas.ts ~200 lines):**
- App-01 does NOT export a structured IDEAS array — its 6 ideas exist only as inline chart data and card content within MatrixSection.
- App-20220 exports a rich `Idea` interface (18+ fields: num, id, title, tagline, laborImpact, vcCategory, tam, revenue, margin, unitEcon, patterns[], techStack[], moats, pitch, tags).
- Merge approach: Use App-20220's full `Idea` interface as the base schema, adding an optional `compositeScore?: number` field. Populate all 9 ideas from App-20220's data. For the 6 ideas that App-01 scores, extract the composite score values from App-01's bar chart data (Drayage: 55.4, FF Agent: 55.3, Tariff: 48.5, Trade Finance: 46.5, Claims: 44.8, Enviro: 40.2). The 3 unscored ideas (CapEx Controls, Port Real Estate, Grant Optimization) get `compositeScore: undefined`.

**Discovery schema (discovery.ts ~250 lines):**
- Export a `Company` interface: `{ name, category: 'forwarder-t1' | 'forwarder-t2' | 'drayage' | '3pl' | 'bco' | 'association', location?, size?, services?, notes? }`
- Export `COMPANIES: Company[]` with 50+ entries from customer-discovery.md
- Export `PAIN_POINTS: { pain, segment, evidence, severity }[]` — quantified from MD's validation data
- Export `COMPETITIVE_SIGNALS: { signal, source, implications }[]` — CargoWise backlash, Dray Alliance, etc.
- Export `EXPANSION_PORTS: { name, volume, notes }[]` — comparable US ports
- Export `ASSOCIATIONS: { name, type, meetingSchedule?, notes? }[]`

**Ecosystem data (ecosystem.ts ~200 lines):**
- Extract docx content using python3 zipfile method (see Prerequisites). The docx has ~176 lines of narrative covering 8 business types, "Follow the Container", money flow, Central Node Strategy, Combined Platform.
- Export `BUSINESS_TYPES: { type, whoTheyAre, howTheyMakeMoney, painPoints, productFit }[]`
- Export `CONTAINER_JOURNEY: { step, description, touchpoint? }[]`
- Export `MONEY_FLOW: { scenario, costRange, breakdown }[]`
- Merge with App-01's existing player cards, timeline, and money flow table data.

**Architecture data (architecture.ts ~300 lines):** Direct copy of App-20220's ARCH_SECTIONS array, re-exported with TypeScript types.

**Tariff data (tariff.ts ~300 lines):** Extract App-02's inline data arrays (competitor table, moat layers, revenue projections, timeline phases).

- If any data file exceeds 300 lines, split into `<name>-data.ts` and `<name>-types.ts`.

**Definition of Done:**
- [ ] All 5 data files created with typed exports
- [ ] `ideas.ts`: All 9 ideas with App-20220's full schema + `compositeScore` field; 6 ideas have scores from App-01, 3 have undefined
- [ ] `discovery.ts`: 50+ named companies with category field; PAIN_POINTS, COMPETITIVE_SIGNALS, EXPANSION_PORTS, ASSOCIATIONS arrays
- [ ] `ecosystem.ts`: 8 business type profiles from docx; container journey; money flow; merged with App-01 player data
- [ ] `architecture.ts`: Full ARCH_SECTIONS array from App-20220
- [ ] `tariff.ts`: All chart data, competitor table, moat layers from App-02
- [ ] Each file under 300 lines (split if needed)
- [ ] No new TypeScript errors beyond baseline

**Verify:** `npx tsc --noEmit`

---

### Task 3: Build main App shell with 10-section sidebar navigation

**Objective:** Create the new `src/App.tsx` with App-01's dark-theme sidebar layout, expanded to 10 navigation items, lazy-loading each section component.

**Dependencies:** Task 1

**Files:**
- Modify: `src/App.tsx`

**Key Decisions / Notes:**
- Follow App-01 lines 751-796 for the sidebar structure
- Navigation items (10 total):
  1. Executive Summary (Zap icon)
  2. Market Intelligence (TrendingUp)
  3. Gap Analysis (Target)
  4. Solutions Matrix (BarChart3)
  5. Customer Discovery (Users)
  6. Business Plan (DollarSign)
  7. Ecosystem Primer (Ship)
  8. Architecture Reference (Layers) — NEW from App-20220
  9. Tariff Deep Dive (Shield) — NEW from App-02
  10. Gaps & Conflicts (AlertTriangle) — NEW
- Import section components and render based on selected nav item
- Sidebar footer: "NWSA Port Logistics · AI Intelligence Platform · February 2026"

**Definition of Done:**
- [ ] Sidebar renders 10 navigation items with these exact labels and icons: Executive Summary (Zap), Market Intelligence (TrendingUp), Gap Analysis (Target), Solutions Matrix (BarChart3), Customer Discovery (Users), Business Plan (DollarSign), Ecosystem Primer (Ship), Architecture Reference (Layers), Tariff Deep Dive (Shield), Gaps & Conflicts (AlertTriangle)
- [ ] Clicking any nav item highlights it and switches the main content area to that section's component (placeholder `<div>` with section name is fine at this stage)
- [ ] Dark theme matches App-01: sidebar background `C.surface` (#111827), selected item background `C.card` (#1A2332), text `C.text` (#F1F5F9)
- [ ] Sidebar footer shows "NWSA Port Logistics · AI Intelligence Platform · February 2026"
- [ ] File under 200 lines
- [ ] No new TypeScript errors beyond baseline

**Verify:** `npm run dev` — app loads, sidebar shows 10 items with icons, clicking each switches content area

---

### Task 4: Port Executive Summary section

**Objective:** Port App-01's ExecSection to `src/sections/ExecSection.tsx` using shared components.

**Dependencies:** Task 1, Task 3

**Files:**
- Create: `src/sections/ExecSection.tsx`

**Key Decisions / Notes:**
- Port from App-01 lines 67-126
- Replace inline Card/Badge/Stat with imports from shared.tsx
- Content unchanged — this is the primary app's flagship section

**Definition of Done:**
- [ ] Section displays: 5 stat cards (TAM, Revenue Potential, Margin, Runway, Team), investment thesis card with gradient border, 6 pillar cards in 3×2 grid (Market Timing, Platform Play, Recurring Revenue, Data Moats, Capital Efficiency, Regulatory Tailwinds), strategic decision chain
- [ ] Uses `Card`, `Stat`, `SectionTitle`, `Badge` from shared.tsx (no inline component definitions)
- [ ] File under 200 lines
- [ ] No new TypeScript errors beyond baseline

**Verify:** `npm run dev` — Executive Summary section renders with all elements listed above

---

### Task 5: Port Market Intelligence section

**Objective:** Port App-01's MarketSection to its own file.

**Dependencies:** Task 1, Task 3

**Files:**
- Create: `src/sections/MarketSection.tsx`

**Key Decisions / Notes:**
- Port from App-01 lines 131-247
- Keep all recharts visualizations (BarChart for fundability, enterprise shifts)
- Keep reference deals table

**Definition of Done:**
- [ ] Section displays: VC fundability bar chart (6 categories), enterprise paradigm shifts grid, reference deals table (5+ comparable deals), VC consensus insight callout
- [ ] Recharts BarChart renders with `createTooltipStyle()` for tooltip
- [ ] File under 250 lines
- [ ] No new TypeScript errors beyond baseline

**Verify:** `npm run dev` — Market Intelligence renders with bar chart, shifts grid, deals table

---

### Task 6: Port Gap Analysis section

**Objective:** Port App-01's GapSection to its own file.

**Dependencies:** Task 1, Task 3

**Files:**
- Create: `src/sections/GapSection.tsx`

**Key Decisions / Notes:**
- Port from App-01 lines 252-322
- Keep pressure cards, pain points table with urgency dots, product mapping badges

**Definition of Done:**
- [ ] Section displays: 4 pressure cards (labor, compliance, digital, consolidation), pain points table with 8 rows including urgency indicators (colored dots) and product mapping badges, gap insight callout
- [ ] File under 200 lines
- [ ] No new TypeScript errors beyond baseline

**Verify:** `npm run dev` — Gap Analysis renders with pressure cards, pain table rows, and callout

---

### Task 7: Build expanded Solutions Matrix (all 9 ideas)

**Objective:** Expand App-01's MatrixSection to display all 9 ideas from App-20220, while keeping App-01's scoring and top-2 emphasis.

**Dependencies:** Task 1, Task 2 (ideas.ts), Task 3

**Files:**
- Create: `src/sections/MatrixSection.tsx`

**Key Decisions / Notes:**
- Base structure from App-01 lines 327-418 (top 3 cards, radar, horizontal bar chart, lead/moat product descriptions)
- Expand bar chart to show all 9 ideas (App-01 only had 6)
- Top 3 cards remain: Drayage #1, FF Agent #2, Tariff #3
- Add expandable detail cards for all 9 ideas using App-20220's tech stacks, moats, and pitches
- Ideas 4-9 (CapEx, Real Estate, Grants) shown in a collapsible "Additional Ideas" section
- Flag the 3 ideas NOT in App-01's scoring (CapEx, Real Estate, Grants) with a "Not Scored" badge
- Keep radar chart comparing top 2

**Definition of Done:**
- [ ] Top 3 cards render: Drayage (55.4), FF Agent (55.3), Tariff (48.5) with score badges
- [ ] Radar chart shows top-2 comparison (Drayage vs FF Agent)
- [ ] Horizontal bar chart shows all 9 ideas (6 scored + 3 unscored)
- [ ] Each idea has `Collapsible` detail panel with tech stack layers, moats, and pitch from ideas.ts
- [ ] 3 unscored ideas (CapEx Controls, Port Real Estate, Grant Optimization) flagged with amber "Not Scored" badge
- [ ] Lead Product (FF Ops Agent) and Moat Product (Drayage) description cards at bottom
- [ ] If section file exceeds 250 lines, extract `IdeaDetailCard` into `src/sections/matrix/IdeaDetailCard.tsx`
- [ ] No new TypeScript errors beyond baseline

**Verify:** `npm run dev` — 9 ideas visible in bar chart, top-3 cards show scores, Collapsible detail panels expand/collapse, radar chart renders

---

### Task 8: Build amplified Customer Discovery section

**Objective:** Replace App-01's minimal Customer Discovery (which displays only 20 example companies in a 5-segment × 4-example grid despite claiming "100+ named targets") with a comprehensive section that surfaces the full depth of customer-discovery.md's 50+ named companies.

**Dependencies:** Task 1, Task 2 (discovery.ts), Task 3

**Files:**
- Create: `src/sections/DiscoverySection.tsx`

**Key Decisions / Notes:**
- App-01 displays 20 companies (4 per 5 segments). customer-discovery.md has 50+ with a different taxonomy: Tier 1 forwarders, Tier 2 forwarders, Drayage, 3PL, BCO, Associations. Use the MD's 6-category taxonomy since it has richer data.
- Structure into `Collapsible` subsections (from shared.tsx):
  - **Summary Overview** — total count cards per category (always visible)
  - **Tier 1 Design Partners** (Sprint, MTI, JC Logistics, Spirit Transport, etc.) — `Collapsible`, `defaultOpen: true`
  - **Tier 2 Strong Candidates** (Coppersmith, Honolulu Freight, A.N. Deringer, Radiant, etc.) — `Collapsible`
  - **Drayage Carriers** (NW Carriers, Stryder, Pacific Coast Express, Lezcano, etc.) — `Collapsible`
  - **3PLs** (PNW Warehousing, Crane, Ryder/Whiplash, Salmon Terminals, etc.) — `Collapsible`
  - **BCO/Importers** (A&F, Harbor Freight, Allied Potato, International Feed) — `Collapsible`
  - **Validated Pain Points** — renders PAIN_POINTS array from discovery.ts with severity badges
  - **Competitive Signals** — renders COMPETITIVE_SIGNALS array (CargoWise backlash, Dray Alliance acquisition)
  - **Industry Associations & Events** — ASSOCIATIONS array (CBIFFAWS, WTA, Transportation Club, NWSA events)
  - **National Expansion Targets** — EXPANSION_PORTS array (LA/LB, Oakland, Savannah, Charleston, Houston)
- If section file exceeds 250 lines, extract company list rendering into `src/sections/discovery/CompanyList.tsx`

**Definition of Done:**
- [ ] 50+ named companies displayed, organized by 6 categories from customer-discovery.md (not App-01's 5-segment structure)
- [ ] Tier 1 (design partners) and Tier 2 (strong candidates) distinction visible with different card styling
- [ ] Each category in a `Collapsible` panel; Tier 1 open by default, others collapsed
- [ ] Validated pain points with quantified evidence strings from discovery.ts
- [ ] Competitive signals section with CargoWise and Dray Alliance items
- [ ] Industry associations with meeting schedules
- [ ] National expansion ports listed with volume context
- [ ] Section file under 300 lines (data in discovery.ts; extract CompanyList sub-component if needed)
- [ ] No new TypeScript errors beyond baseline

**Verify:** `npm run dev` — Customer Discovery renders 50+ companies, Collapsible sections toggle open/closed, pain points show severity badges

---

### Task 9: Build enriched Ecosystem Primer section

**Objective:** Replace App-01's Ecosystem section with a richer version incorporating the Port Logistics Ecosystem Primer docx narrative.

**Dependencies:** Task 1, Task 2 (ecosystem.ts), Task 3

**Files:**
- Create: `src/sections/EcosystemSection.tsx`

**Key Decisions / Notes:**
- Retain App-01's 8 player cards grid, container lifecycle timeline, and money flow table
- ADD: narrative subsections from docx for each of the 8 business types — "Who They Are", "How They Make Money", "Why This Matters to Us" (condensed to 2-3 sentences each in collapsible panels)
- ADD: "Follow the Container" opening narrative from docx
- ADD: "Central Node Strategy" from docx (forwarder = info hub, drayage = physical hub)
- ADD: "The Combined Platform" insight from docx (closed-loop data system)
- ADD: "The Appointment System" pain point detail from docx
- Keep the money flow table from App-01 but enrich with docx's cost breakdown narrative

**Definition of Done:**
- [ ] 8 player cards (BCO/Importer, Freight Forwarder, Customs Broker, Ocean Carrier, Marine Terminal, Drayage Trucker, Chassis, 3PL/Warehouse, Port Authority) in grid, each with `Collapsible` detail panel showing: Who They Are (2-3 sentences), How They Make Money, Pain Points, Product Fit
- [ ] "Follow the Container" opening narrative (2-sentence summary visible, full text in Collapsible)
- [ ] Container lifecycle timeline with product touchpoints
- [ ] Money flow table (smooth: $3,200-$7,000 vs friction: +$500-$3K+)
- [ ] "Central Node Strategy" callout card (forwarder = info hub, drayage = physical hub)
- [ ] "Combined Platform" callout card (closed-loop data insight)
- [ ] If section file exceeds 250 lines, extract player card grid into `src/sections/ecosystem/PlayerCards.tsx`
- [ ] No new TypeScript errors beyond baseline

**Verify:** `npm run dev` — Ecosystem section shows 8 player cards with toggleable Collapsible details, narrative text, money flow table, strategy callouts

---

### Task 10: Port Business Plan section

**Objective:** Port App-01's PlanSection to its own file.

**Dependencies:** Task 1, Task 3

**Files:**
- Create: `src/sections/PlanSection.tsx`

**Key Decisions / Notes:**
- Port from App-01 lines 517-620
- Keep MRR growth chart, revenue model, milestone timeline, hiring plan
- Content unchanged

**Definition of Done:**
- [ ] Section displays: MRR growth area chart, revenue model breakdown (subscription tiers + per-shipment fees), 5-phase milestone timeline, hiring plan table
- [ ] Recharts AreaChart renders with `createTooltipStyle()` for tooltip
- [ ] File under 250 lines
- [ ] No new TypeScript errors beyond baseline

**Verify:** `npm run dev` — Business Plan renders with MRR chart, revenue model cards, milestone timeline, hiring table

---

### Task 11: Build Architecture Reference section (from App-20220)

**Objective:** Create a new Architecture Reference section using App-20220's architecture content, re-styled to App-01's dark theme.

**Dependencies:** Task 1, Task 2 (architecture.ts), Task 3

**Files:**
- Create: `src/sections/ArchSection.tsx`

**Key Decisions / Notes:**
- Content from App-20220's ARCH_SECTIONS array. Verify actual count by reading `ARCH_SECTIONS.length` from source — the plan lists 16 titles (Executive Overview, Universal Five-Layer Stack, Provider Landscape, Pricing Comparison, Build vs Buy, Cost Optimization, Tech Stack Reference, Conditional Routing, Attribute Matrix, Six Patterns, Pattern Combinations, Selection Tree, Strategic Roadmap, Emerging Capabilities, Whiteboard Guide, VC Talking Points) but refers to "14 sections" elsewhere. Use the actual array length as the source of truth.
- Re-style from light theme to dark theme (App-01's `C` tokens)
- Use `Collapsible` from shared.tsx for each section (dark-themed accordion)
- Tables re-styled with dark borders (`C.border`) and surface background (`C.surface`)
- Subsections (like Provider Landscape sub-items) shown inline within expanded Collapsible
- If section file exceeds 250 lines, extract table rendering into `src/sections/arch/ArchTable.tsx`

**Definition of Done:**
- [ ] Architecture section renders with N sections matching `ARCH_SECTIONS.length` from architecture.ts (verify actual count from source)
- [ ] Each section renders in a `Collapsible` panel with title from ARCH_SECTIONS
- [ ] Sections with `table` property render formatted tables with dark theme (border `C.border`, header bg `C.surface`)
- [ ] Sections with `subsections` render nested content within the Collapsible
- [ ] All text uses `C.text`/`C.textMuted` colors (no light-theme remnants)
- [ ] Section file under 300 lines (data in architecture.ts; extract ArchTable sub-component if needed)
- [ ] No new TypeScript errors beyond baseline

**Verify:** `npm run dev` — Architecture Reference shows all sections from ARCH_SECTIONS, Collapsible expand/collapse works, tables readable with dark theme

---

### Task 12: Build Tariff Intelligence deep-dive section (from App-02)

**Objective:** Incorporate App-20221-02's tariff business case as a dedicated section, re-organized into the unified app's dark theme.

**Dependencies:** Task 1, Task 2 (tariff.ts), Task 3

**Files:**
- Create: `src/sections/TariffSection.tsx`

**Key Decisions / Notes:**
- Content from App-02's 8 tabs consolidated into a single scrollable section with sub-headers
- Sub-sections: Overview/Hero, The Problem (crisis cards + pain chart), Solution Pipeline (5-stage), Unit Economics (charts + table), Defensibility (radar + 6 moat layers), Competitors (table + deep dive), Beachhead (6 cards + timeline), 30s Pitch
- Re-style to App-01's dark theme (already dark, but use `C` tokens instead of `COLORS`)
- Note at top: "This section presents the detailed business case for Idea #3: Tariff Intelligence, which was developed as a standalone pitch option"

**Definition of Done:**
- [ ] All 8 sub-sections render: Overview/Hero, The Problem (crisis cards + BarChart), Solution Pipeline (5-stage), Unit Economics (AreaChart + table), Defensibility (RadarChart + 6 moat layers), Competitors (8-company table with threat level badges), Beachhead (6 cards + LineChart timeline), 30s Pitch (highlighted callout card)
- [ ] All colors use `C` tokens from shared.tsx — no references to App-02's `COLORS` object
- [ ] Charts use `createTooltipStyle()` for tooltip styling consistency
- [ ] Contextual note at top: "This section presents the detailed business case for Idea #3: Tariff Intelligence"
- [ ] If section file exceeds 250 lines, extract chart components into `src/sections/tariff/` directory
- [ ] No new TypeScript errors beyond baseline

**Verify:** `npm run dev` — Tariff section scrollable, all 8 sub-sections visible, 4 chart types render, competitor table shows 8 companies

---

### Task 13: Build Gaps & Conflicts section

**Objective:** Create a section that transparently highlights where the three source apps diverge, what data is missing from each, and what the resolution was.

**Dependencies:** Task 1, Task 3 (all other sections should be done first for reference)

**Files:**
- Create: `src/sections/GapsSection.tsx`

**Key Decisions / Notes:**
- Display the gap analysis table from this plan's "Content Gap Analysis" section
- Categorize gaps as: Scope Differences, Pricing Discrepancies, TAM Disagreements, Missing Content
- For each gap, show what each app says and what the unified resolution is
- Include a "Source Coverage Matrix" showing which of the 10 sections came from which source app(s)
- Use color-coded badges: `C.green` for "resolved", `C.cyan` for "noted discrepancy", `C.red` for "missing data"
- **Data verification:** Before hard-coding gap table values, grep each source app for the referenced data points (pricing strings, TAM figures, idea counts) and use actual source values. Update the plan's Content Gap Analysis table if source data differs from what's listed.

**Definition of Done:**
- [ ] Gap analysis table renders with all 9 identified conflicts from plan's Content Gap Analysis
- [ ] Each row shows: Gap name, App-01 value, App-20220 value, App-02 value (or "N/A"), Resolution
- [ ] Source coverage matrix: 10 rows (one per section), columns for App-01/App-20220/App-02/MD/DOCX, checkmarks or dashes
- [ ] Color-coded `Badge` components: green "Resolved", cyan "Noted Discrepancy", red "Missing"
- [ ] All numeric values verified against actual source code (not just plan table)
- [ ] File under 200 lines
- [ ] No new TypeScript errors beyond baseline

**Verify:** `npm run dev` — Gaps section renders gap table with 9 rows, source matrix with 10 rows, color badges visible

---

## Testing Strategy

- **Type checking:** `npx tsc --noEmit` after each task
- **Visual verification:** `npm run dev` + browser check after each task
- **Build verification:** `npm run build` after all tasks complete
- **No unit tests** — this is a static data dashboard with no business logic

## Risks and Mitigations

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| Files exceed 300-line limit | High | Med | Data extracted to separate files; sections split by sub-section if needed |
| recharts components don't render with new data shapes | Low | Med | Keep chart data shapes identical to source apps; test each chart individually |
| Import of shared components creates circular deps | Low | Low | Shared components have zero internal imports; data files are plain objects |
| Content from docx is too long for UI display | Med | Med | Use collapsible panels for narrative content; show summaries by default |
| 9-idea matrix is visually overwhelming | Med | Med | Top 3 prominent, remaining 6 in collapsible "Additional Ideas" section |

## Open Questions

- None — all requirements are clear from the source files and research documents.

### Deferred Ideas

- Search/filter functionality from App-20220 (could add later across all sections)
- Dark/light theme toggle
- Export/print functionality
