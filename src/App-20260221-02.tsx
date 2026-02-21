import { useState, type ReactNode, type CSSProperties } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  LineChart, Line, CartesianGrid, Legend, AreaChart, Area,
} from "recharts";

// ─────────────────────────────────────────────────────────────
// Design Tokens
// ─────────────────────────────────────────────────────────────

const COLORS = {
  navy:       "#0f172a",
  slate:      "#1e293b",
  darkSlate:  "#334155",
  accent:     "#f97316",
  accentLight:"#fb923c",
  accentDim:  "#c2410c",
  teal:       "#14b8a6",
  tealDim:    "#0d9488",
  emerald:    "#10b981",
  red:        "#ef4444",
  amber:      "#f59e0b",
  blue:       "#3b82f6",
  purple:     "#8b5cf6",
  white:      "#f8fafc",
  gray:       "#94a3b8",
  grayDark:   "#475569",
  bgDark:     "#020617",
  cardBg:     "#0f172a",
  cardBorder: "#1e293b",
} as const;

type ColorKey = keyof typeof COLORS;
type ColorValue = (typeof COLORS)[ColorKey];

// ─────────────────────────────────────────────────────────────
// Domain Types
// ─────────────────────────────────────────────────────────────

type TabId =
  | "overview"
  | "problem"
  | "solution"
  | "economics"
  | "moat"
  | "competitors"
  | "beachhead"
  | "pitch";

interface TabDef {
  readonly id: TabId;
  readonly label: string;
}

interface TamSegment {
  readonly name: string;
  readonly value: number;
  readonly fill: ColorValue;
}

interface PainPoint {
  readonly pain: string;
  readonly cost: number;
  readonly label: string;
}

interface UnitEconRow {
  readonly metric: string;
  readonly value: string;
}

interface MarginDataPoint {
  readonly month: string;
  readonly revenue: number;
  readonly cost: number;
  readonly margin: number;
}

interface RadarDataPoint {
  readonly axis: string;
  readonly tariff: number;
  readonly drayage: number;
  readonly forwarder: number;
  readonly claims: number;
}

type ThreatLevel = "Low" | "Medium" | "High";
type CompetitorType = "Legacy" | "Digital FF" | "Customs Broker" | "TMS" | "Marketplace";

interface Competitor {
  readonly name: string;
  readonly type: CompetitorType;
  readonly hq: string;
  readonly pnw: boolean;
  readonly aiNative: boolean;
  readonly smbFocus: boolean;
  readonly threat: ThreatLevel;
  readonly notes: string;
}

interface MoatLayer {
  readonly layer: string;
  readonly time: string;
  readonly desc: string;
}

interface TimelinePhase {
  readonly phase: string;
  readonly milestone: string;
  readonly detail: string;
}

interface VcReference {
  readonly company: string;
  readonly raise: string;
  readonly valuation: string;
  readonly relevance: string;
}

interface RevenueItem {
  readonly label: string;
  readonly value: string;
  readonly desc: string;
}

interface CrisisCard {
  readonly icon: string;
  readonly title: string;
  readonly desc: string;
}

interface SolutionBlock {
  readonly title: string;
  readonly icon: string;
  readonly items: readonly string[];
}

interface ArchLayer {
  readonly layer: string;
  readonly desc: string;
}

interface WhyNowItem {
  readonly label: string;
  readonly desc: string;
}

interface ComboPlay {
  readonly combo: string;
  readonly desc: string;
  readonly badge: string;
}

interface BeachheadCard {
  readonly title: string;
  readonly desc: string;
}

// ─────────────────────────────────────────────────────────────
// Component Props
// ─────────────────────────────────────────────────────────────

interface CardProps {
  readonly children: ReactNode;
  readonly className?: string;
}

interface StatCardProps {
  readonly label: string;
  readonly value: string;
  readonly sub?: string;
  readonly color?: ColorValue;
}

interface BadgeProps {
  readonly children: ReactNode;
  readonly color?: ColorValue;
}

interface SectionTitleProps {
  readonly children: ReactNode;
  readonly sub?: string;
}

// ─────────────────────────────────────────────────────────────
// Tab Definitions
// ─────────────────────────────────────────────────────────────

const tabs: readonly TabDef[] = [
  { id: "overview",   label: "Overview" },
  { id: "problem",    label: "The Problem" },
  { id: "solution",   label: "Solution" },
  { id: "economics",  label: "Unit Economics" },
  { id: "moat",       label: "Defensibility" },
  { id: "competitors",label: "Competitors" },
  { id: "beachhead",  label: "PNW Beachhead" },
  { id: "pitch",      label: "30s Pitch" },
] as const;

// ─────────────────────────────────────────────────────────────
// Reusable Components
// ─────────────────────────────────────────────────────────────

const Card = ({ children, className = "" }: CardProps): JSX.Element => (
  <div
    style={{
      background: COLORS.cardBg,
      border: `1px solid ${COLORS.cardBorder}`,
      borderRadius: 12,
      padding: 24,
    }}
    className={className}
  >
    {children}
  </div>
);

const StatCard = ({ label, value, sub, color = COLORS.accent }: StatCardProps): JSX.Element => (
  <div
    style={{
      background: `linear-gradient(135deg, ${COLORS.slate} 0%, ${COLORS.navy} 100%)`,
      border: `1px solid ${COLORS.cardBorder}`,
      borderRadius: 12,
      padding: "20px 24px",
      minWidth: 0,
      flex: "1 1 200px",
    }}
  >
    <div style={{ color: COLORS.gray, fontSize: 12, textTransform: "uppercase", letterSpacing: 1.2, marginBottom: 6 }}>
      {label}
    </div>
    <div style={{ color, fontSize: 28, fontWeight: 800, lineHeight: 1.1, fontFamily: "monospace" }}>
      {value}
    </div>
    {sub && (
      <div style={{ color: COLORS.grayDark, fontSize: 12, marginTop: 4 }}>{sub}</div>
    )}
  </div>
);

const Badge = ({ children, color = COLORS.accent }: BadgeProps): JSX.Element => (
  <span
    style={{
      display: "inline-block",
      background: `${color}18`,
      color,
      border: `1px solid ${color}40`,
      borderRadius: 6,
      padding: "3px 10px",
      fontSize: 11,
      fontWeight: 700,
      textTransform: "uppercase",
      letterSpacing: 0.8,
    }}
  >
    {children}
  </span>
);

const SectionTitle = ({ children, sub }: SectionTitleProps): JSX.Element => (
  <div style={{ marginBottom: 20 }}>
    <h2 style={{ color: COLORS.white, fontSize: 22, fontWeight: 800, margin: 0 }}>{children}</h2>
    {sub && <p style={{ color: COLORS.gray, fontSize: 14, margin: "4px 0 0" }}>{sub}</p>}
  </div>
);

// ─────────────────────────────────────────────────────────────
// Data Definitions
// ─────────────────────────────────────────────────────────────

const tamData: readonly TamSegment[] = [
  { name: "Trade Compliance SW", value: 8,  fill: COLORS.accent },
  { name: "Customs Brokerage",   value: 18, fill: COLORS.teal },
  { name: "Trade Finance",       value: 12, fill: COLORS.blue },
  { name: "Supply Chain Viz",    value: 6,  fill: COLORS.purple },
] as const;

const painData: readonly PainPoint[] = [
  { pain: "HS Misclassification", cost: 10000,  label: "$10K+ penalty per incident" },
  { pain: "Customs Delays",       cost: 7500,   label: "30% of demurrage from bad codes" },
  { pain: "Unclaimed Drawbacks",  cost: 250000, label: "Millions left on table/yr" },
  { pain: "Compliance Staff",     cost: 150000, label: "$150K/yr per analyst" },
  { pain: "Audit Penalties",      cost: 50000,  label: "CBP audit exposure" },
] as const;

const unitEconData: readonly UnitEconRow[] = [
  { metric: "AI Cost / Classification", value: "$0.05–$0.20" },
  { metric: "Price to Customer",        value: "$1K–$10K/mo + $2–5/class" },
  { metric: "Value Delivered",           value: "$10K–$500K/yr saved" },
  { metric: "AI Cost as % Revenue",     value: "< 5%" },
  { metric: "Gross Margin at Scale",    value: "85–92%" },
  { metric: "Single Save Event",        value: "$10K+ avoided penalty" },
] as const;

const marginData: readonly MarginDataPoint[] = [
  { month: "M1",  revenue: 5,    cost: 4,   margin: 20 },
  { month: "M3",  revenue: 25,   cost: 12,  margin: 52 },
  { month: "M6",  revenue: 80,   cost: 20,  margin: 75 },
  { month: "M9",  revenue: 160,  cost: 32,  margin: 80 },
  { month: "M12", revenue: 300,  cost: 42,  margin: 86 },
  { month: "M18", revenue: 600,  cost: 72,  margin: 88 },
  { month: "M24", revenue: 1200, cost: 120, margin: 90 },
] as const;

const radarData: readonly RadarDataPoint[] = [
  { axis: "Pain Urgency",   tariff: 5, drayage: 5, forwarder: 4, claims: 4 },
  { axis: "TAM Size",       tariff: 4, drayage: 5, forwarder: 4, claims: 3 },
  { axis: "Data Flywheel",  tariff: 5, drayage: 5, forwarder: 4, claims: 5 },
  { axis: "Regulatory Moat",tariff: 5, drayage: 3, forwarder: 3, claims: 4 },
  { axis: "Customer Lock-in",tariff: 5, drayage: 4, forwarder: 5, claims: 4 },
  { axis: "Ease of Pitch",  tariff: 4, drayage: 5, forwarder: 3, claims: 4 },
] as const;

const competitorData: readonly Competitor[] = [
  { name: "Descartes",                type: "Legacy",         hq: "Waterloo, ON",   pnw: true,  aiNative: false, smbFocus: false, threat: "Medium", notes: "Pre-AI architecture, enterprise-focused. Bolting AI onto legacy." },
  { name: "E2open (Amber Road)",      type: "Legacy",         hq: "Austin, TX",     pnw: false, aiNative: false, smbFocus: false, threat: "Low",    notes: "Fortune 500 only. Ignores SMBs entirely." },
  { name: "Thomson Reuters ONESOURCE",type: "Legacy",         hq: "Toronto, ON",    pnw: false, aiNative: false, smbFocus: false, threat: "Low",    notes: "Enterprise pricing, zero SMB play." },
  { name: "Flexport",                 type: "Digital FF",     hq: "San Francisco",  pnw: true,  aiNative: false, smbFocus: false, threat: "Low",    notes: "Freight forwarder, not compliance. Potential CUSTOMER." },
  { name: "Expeditors Intl",          type: "Customs Broker", hq: "Seattle, WA",    pnw: true,  aiNative: false, smbFocus: false, threat: "Low",    notes: "HQ in Seattle. They're the ICP, not competitor." },
  { name: "GoFreight",                type: "TMS",            hq: "Los Angeles",    pnw: false, aiNative: false, smbFocus: true,  threat: "Low",    notes: "Pre-AI TMS, bolting on features." },
  { name: "Magaya",                   type: "TMS",            hq: "Miami, FL",      pnw: false, aiNative: false, smbFocus: true,  threat: "Low",    notes: "Logistics software, not compliance intelligence." },
  { name: "Freightos",                type: "Marketplace",    hq: "Hong Kong",      pnw: false, aiNative: false, smbFocus: true,  threat: "Low",    notes: "Rate marketplace. Integration partner, not rival." },
] as const;

const moatLayers: readonly MoatLayer[] = [
  { layer: "Regulatory Data Assembly",        time: "12–18 months",   desc: "CBP rulings DB + USTR tracking + FTA matrices are complex to assemble and maintain. No shortcut." },
  { layer: "Classification Accuracy Flywheel",time: "Compounds daily",desc: "Every broker-validated HS classification trains the model. Competitors starting cold can't match accuracy." },
  { layer: "Compliance History Lock-in",       time: "Immediate",      desc: "Customer's entire classification history lives in system. Switching = rebuilding audit trails from scratch." },
  { layer: "Expert Encoding",                  time: "18+ months",     desc: "Regulatory expertise that takes 18 months to train a human customs broker is baked into the AI." },
  { layer: "Audit Trail Dependency",           time: "6+ months",      desc: "CBP expects consistent documentation. Switching systems means compliance gap risk." },
  { layer: "Two-Sided Network",                time: "12+ months",     desc: "More importers → better models → more brokers want to use it → more importers." },
] as const;

const timelineData: readonly TimelinePhase[] = [
  { phase: "M0–3",   milestone: "Beachhead",        detail: "5–10 design partners from NWSA importer community. Manual-assist mode. Build HS classification model on CBP rulings." },
  { phase: "M3–6",   milestone: "Product-Market Fit",detail: "95%+ classification accuracy. First paying customers at $1K–5K/mo. Tariff monitoring live. Landed cost calculator." },
  { phase: "M6–12",  milestone: "Scale",             detail: "50+ importers. $30K+ MRR. Duty drawback module. Integration with top TMS/ERP platforms. Series seed positioning." },
  { phase: "M12–18", milestone: "Expand",            detail: "Multi-port expansion (LA/LB, Savannah). 200+ customers. $150K+ MRR. Full FTA optimization engine." },
  { phase: "M18–24", milestone: "Dominate",          detail: "National coverage. Strategic partnerships with CBP, trade associations. $500K+ MRR. Series A at $10M+ ARR run rate." },
] as const;

const vcRefData: readonly VcReference[] = [
  { company: "Harvey (Legal AI)",  raise: "$600M+",     valuation: "Unicorn", relevance: "Vertical AI + regulatory complexity = same thesis" },
  { company: "Corti (Healthcare)", raise: "$80M Ser. C", valuation: "$800M+",  relevance: "AI agent for claims processing = analogous model" },
  { company: "Sierra",            raise: "$350M",       valuation: "$10B",    relevance: "Enterprise AI agents = same category" },
  { company: "Cursor/Anysphere",  raise: "$200M ARR",   valuation: "$9B+",    relevance: "Vertical AI tool, no sales team needed" },
] as const;

// ─────────────────────────────────────────────────────────────
// Helper: threat color resolution
// ─────────────────────────────────────────────────────────────

const threatColor = (level: ThreatLevel): ColorValue => {
  switch (level) {
    case "High":   return COLORS.red;
    case "Medium": return COLORS.amber;
    case "Low":    return COLORS.emerald;
  }
};

// ─────────────────────────────────────────────────────────────
// Shared tooltip style
// ─────────────────────────────────────────────────────────────

const tooltipStyle: CSSProperties = {
  background: COLORS.navy,
  border: `1px solid ${COLORS.cardBorder}`,
  borderRadius: 8,
  color: COLORS.white,
  fontSize: 12,
};

// ─────────────────────────────────────────────────────────────
// Tab Content: Overview
// ─────────────────────────────────────────────────────────────

const OverviewTab = (): JSX.Element => (
  <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
    {/* Hero */}
    <div
      style={{
        background: `linear-gradient(135deg, ${COLORS.accentDim}22 0%, ${COLORS.navy} 60%)`,
        border: `1px solid ${COLORS.accent}30`,
        borderRadius: 16,
        padding: 32,
      }}
    >
      <Badge color={COLORS.accent}>VENTURE MECHANICS AI SCALATHON</Badge>
      <h1 style={{ color: COLORS.white, fontSize: 32, fontWeight: 900, margin: "16px 0 8px", lineHeight: 1.15 }}>
        AI Trade Compliance &<br />Tariff Intelligence Agent
      </h1>
      <p style={{ color: COLORS.accentLight, fontSize: 16, fontStyle: "italic", margin: "0 0 16px" }}>
        "The Bloomberg Terminal for import/export compliance — real-time tariff intelligence that prevents costly errors before they happen"
      </p>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <Badge color={COLORS.teal}>Vertical AI SaaS</Badge>
        <Badge color={COLORS.blue}>Data Intelligence Platform</Badge>
        <Badge color={COLORS.purple}>Regulatory Moat</Badge>
        <Badge color={COLORS.emerald}>Port of Tacoma Beachhead</Badge>
      </div>
    </div>

    {/* KPI Row */}
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
      <StatCard label="Global TAM" value="~$8B" sub="Trade compliance SW, 12%+ CAGR" />
      <StatCard label="Gross Margin" value="85–92%" sub="At scale" color={COLORS.teal} />
      <StatCard label="Beachhead" value="$76B" sub="NWSA waterborne trade" color={COLORS.blue} />
      <StatCard label="Scalathon Fit" value="★★★★★" sub="Extreme urgency + clear $$$ pain" color={COLORS.amber} />
    </div>

    {/* VC Reference Deals */}
    <Card>
      <SectionTitle sub="How this maps to funded VC categories">Why VCs Fund This</SectionTitle>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
        {vcRefData.map((r: VcReference, i: number) => (
          <div key={i} style={{ background: COLORS.slate, borderRadius: 8, padding: 16, border: `1px solid ${COLORS.cardBorder}` }}>
            <div style={{ color: COLORS.accent, fontWeight: 800, fontSize: 14 }}>{r.company}</div>
            <div style={{ color: COLORS.gray, fontSize: 12, margin: "4px 0" }}>{r.raise} · {r.valuation}</div>
            <div style={{ color: COLORS.grayDark, fontSize: 12 }}>{r.relevance}</div>
          </div>
        ))}
      </div>
    </Card>

    {/* Revenue Model */}
    <Card>
      <SectionTitle>Revenue Model</SectionTitle>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
        {([
          { label: "SaaS Subscription",  value: "$1K–$10K/mo", desc: "Based on import volume" },
          { label: "Per Classification",  value: "$2–$5 each",  desc: "Usage-based layer" },
          { label: "Duty Recovery Share", value: "10–15%",       desc: "Of recovered drawbacks" },
          { label: "Value to Customer",   value: "$10K–$500K/yr",desc: "In avoided penalties + recovered duties" },
        ] satisfies readonly RevenueItem[]).map((item: RevenueItem, i: number) => (
          <div key={i} style={{ background: COLORS.slate, borderRadius: 8, padding: 16, textAlign: "center", border: `1px solid ${COLORS.cardBorder}` }}>
            <div style={{ color: COLORS.accent, fontSize: 22, fontWeight: 900, fontFamily: "monospace" }}>{item.value}</div>
            <div style={{ color: COLORS.white, fontSize: 13, fontWeight: 700, marginTop: 4 }}>{item.label}</div>
            <div style={{ color: COLORS.grayDark, fontSize: 11, marginTop: 2 }}>{item.desc}</div>
          </div>
        ))}
      </div>
    </Card>
  </div>
);

// ─────────────────────────────────────────────────────────────
// Tab Content: Problem
// ─────────────────────────────────────────────────────────────

const ProblemTab = (): JSX.Element => (
  <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
    <Card>
      <SectionTitle sub="The tariff landscape in 2025–2026 is the most complex in modern history">The Crisis: Tariff Chaos</SectionTitle>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
        {([
          { icon: "⚡", title: "145% Tariffs on China",     desc: "NWSA volumes surged 19% YoY from frontloading, then collapsed. Importers absorbing unprecedented cost shock." },
          { icon: "🔄", title: "Weekly Policy Whiplash",    desc: "Rates change via executive orders, trade negotiations, and retaliatory actions across 10,000+ product categories." },
          { icon: "📋", title: "Classification Chaos",      desc: "Incorrect HS codes cause 30% of customs demurrage. Single misclassification = $10K+ penalties and shipment holds." },
          { icon: "💰", title: "Landed Cost Blindness",     desc: "Most importers don't know true landed cost until weeks after arrival. Millions in duty drawbacks go unclaimed." },
          { icon: "🧩", title: "Compliance Fragmentation",  desc: "USTR lists, CBP rulings, AD/CVD, Section 301/201/232, UFLPA, FTA rules — all simultaneously." },
          { icon: "👤", title: "Expert Shortage",           desc: "Training customs brokers takes 12–18 months. Complexity growing faster than workforce." },
        ] satisfies readonly CrisisCard[]).map((item: CrisisCard, i: number) => (
          <div key={i} style={{ background: COLORS.slate, borderRadius: 8, padding: 20, border: `1px solid ${COLORS.cardBorder}` }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>{item.icon}</div>
            <div style={{ color: COLORS.white, fontWeight: 800, fontSize: 14, marginBottom: 6 }}>{item.title}</div>
            <div style={{ color: COLORS.gray, fontSize: 13, lineHeight: 1.5 }}>{item.desc}</div>
          </div>
        ))}
      </div>
    </Card>

    <Card>
      <SectionTitle sub="What a single incident can cost">Quantified Pain Per Event</SectionTitle>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={[...painData]} layout="vertical" margin={{ left: 20, right: 30 }}>
          <XAxis type="number" tick={{ fill: COLORS.gray, fontSize: 11 }} tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}K`} />
          <YAxis type="category" dataKey="pain" tick={{ fill: COLORS.gray, fontSize: 11 }} width={140} />
          <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => [`$${v.toLocaleString()}`, "Cost"]} />
          <Bar dataKey="cost" fill={COLORS.accent} radius={[0, 6, 6, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </Card>

    <div style={{ background: `${COLORS.red}15`, border: `1px solid ${COLORS.red}30`, borderRadius: 12, padding: 24 }}>
      <div style={{ color: COLORS.red, fontWeight: 900, fontSize: 16, marginBottom: 8 }}>THE BOTTOM LINE</div>
      <div style={{ color: COLORS.white, fontSize: 14, lineHeight: 1.6 }}>
        Port Commissioner Kristin Ang has publicly acknowledged that manufacturers and distributors in automotive, electronics, and industrial sectors are feeling the impact. Importers are desperate for tools. The current landscape is dominated by legacy players (Descartes, E2open, Thomson Reuters) built for a more predictable tariff world. None have AI-native architectures for 2026's speed and complexity.
      </div>
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────
// Tab Content: Solution
// ─────────────────────────────────────────────────────────────

const PIPELINE_STEPS: readonly string[] = [
  "PRODUCT & SHIPMENT DATA",
  "AI CLASSIFY & VALIDATE",
  "TARIFF CALCULATION ENGINE",
  "COMPLIANCE ALERTS & DECISIONS",
  "AUDIT & DUTY RECOVERY",
] as const;

const SOLUTION_BLOCKS: readonly SolutionBlock[] = [
  { title: "CLASSIFIES", icon: "🏷️", items: ["Ingests product descriptions, images, spec sheets, prior classifications", "Domain fine-tuned model suggests HS codes with confidence scores", "Cross-references CBP rulings database", "Flags ambiguous classifications for human review"] },
  { title: "MONITORS",   icon: "📡", items: ["Scrapes Federal Register, USTR announcements, CBP bulletins", "Tracks international trade agreements in real-time", "Alerts within hours of tariff changes affecting portfolio", "Covers Section 301/201/232, AD/CVD, UFLPA"] },
  { title: "CALCULATES", icon: "🧮", items: ["True landed cost: base + freight + insurance + duty + AD/CVD + HMT + MPF", "What-if analysis for alternative sourcing countries", "FTA qualification analysis with rules of origin", "First Sale valuation identification"] },
  { title: "OPTIMIZES",  icon: "💎", items: ["Identifies duty drawback opportunities worth millions/yr", "FTZ benefit analysis per product line", "Tariff engineering recommendations", "Binding ruling preparation to lock in favorable treatment"] },
  { title: "AUDITS",     icon: "🛡️", items: ["Maintains complete audit trail for CBP", "Proactive self-audit against 2-year CBP lookback", "Risk scoring per entry for examination probability", "Generates dispute documentation automatically"] },
] as const;

const ARCH_LAYERS: readonly ArchLayer[] = [
  { layer: "Presentation",  desc: "Interactive compliance dashboard. Real-time tariff alerts. Landed cost simulator. Audit trail explorer." },
  { layer: "AI Layer",      desc: "Fine-tuned classification model on CBP rulings. NLP for regulatory document parsing. Confidence scoring engine." },
  { layer: "Data Layer",    desc: "HTS database (daily updates). CBP rulings DB. Federal Register / USTR feeds. Customer classification history. FTA matrices." },
  { layer: "Feedback Loop", desc: "Every broker-validated classification trains the model. CBP examination outcomes improve risk scoring. Drawback claim results validate optimization." },
] as const;

const SolutionTab = (): JSX.Element => (
  <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
    <Card>
      <SectionTitle sub="What the AI agent actually does">Five-Stage Intelligence Pipeline</SectionTitle>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", marginBottom: 24 }}>
        {PIPELINE_STEPS.map((step: string, i: number) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div
              style={{
                background: i === 0 ? COLORS.accent : COLORS.slate,
                border: `1px solid ${i === 0 ? COLORS.accent : COLORS.cardBorder}`,
                borderRadius: 8, padding: "10px 16px",
                color: COLORS.white, fontSize: 11, fontWeight: 800, textAlign: "center", minWidth: 120,
              }}
            >
              {step}
            </div>
            {i < PIPELINE_STEPS.length - 1 && (
              <span style={{ color: COLORS.accent, fontSize: 18, fontWeight: 900 }}>→</span>
            )}
          </div>
        ))}
      </div>
    </Card>

    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
      {SOLUTION_BLOCKS.map((block: SolutionBlock, i: number) => (
        <Card key={i}>
          <div style={{ fontSize: 28, marginBottom: 8 }}>{block.icon}</div>
          <div style={{ color: COLORS.accent, fontWeight: 900, fontSize: 14, marginBottom: 12 }}>{block.title}</div>
          <ul style={{ margin: 0, paddingLeft: 16, color: COLORS.gray, fontSize: 13, lineHeight: 1.8 }}>
            {block.items.map((item: string, j: number) => (
              <li key={j}>{item}</li>
            ))}
          </ul>
        </Card>
      ))}
    </div>

    <Card>
      <SectionTitle>Technology Architecture</SectionTitle>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12 }}>
        {ARCH_LAYERS.map((item: ArchLayer, i: number) => (
          <div key={i} style={{ background: COLORS.slate, borderRadius: 8, padding: 16, border: `1px solid ${COLORS.cardBorder}` }}>
            <div style={{ color: COLORS.teal, fontWeight: 800, fontSize: 13, marginBottom: 6 }}>{item.layer}</div>
            <div style={{ color: COLORS.gray, fontSize: 12, lineHeight: 1.6 }}>{item.desc}</div>
          </div>
        ))}
      </div>
    </Card>
  </div>
);

// ─────────────────────────────────────────────────────────────
// Tab Content: Economics
// ─────────────────────────────────────────────────────────────

const EconomicsTab = (): JSX.Element => (
  <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
      <StatCard label="AI Cost / Classification" value="$0.05–0.20" sub="Foundation model inference" />
      <StatCard label="Price / Customer" value="$1K–10K/mo" sub="+ $2–5/classification" color={COLORS.teal} />
      <StatCard label="Gross Margin" value="85–92%" sub="At scale" color={COLORS.emerald} />
      <StatCard label="Payback Event" value="1 save" sub="Single prevented misclass = $10K+" color={COLORS.amber} />
    </div>

    <Card>
      <SectionTitle sub="Revenue and margin trajectory, $K">Projected Revenue & Margin Ramp</SectionTitle>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={[...marginData]} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={COLORS.cardBorder} />
          <XAxis dataKey="month" tick={{ fill: COLORS.gray, fontSize: 11 }} />
          <YAxis tick={{ fill: COLORS.gray, fontSize: 11 }} tickFormatter={(v: number) => `$${v}K`} />
          <Tooltip contentStyle={tooltipStyle} />
          <Area type="monotone" dataKey="revenue" stroke={COLORS.accent} fill={`${COLORS.accent}30`} name="Revenue ($K)" />
          <Area type="monotone" dataKey="cost" stroke={COLORS.red} fill={`${COLORS.red}20`} name="Cost ($K)" />
          <Legend wrapperStyle={{ color: COLORS.gray, fontSize: 11 }} />
        </AreaChart>
      </ResponsiveContainer>
    </Card>

    <Card>
      <SectionTitle sub="Margin expansion as data flywheel kicks in">Gross Margin % Over Time</SectionTitle>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={[...marginData]}>
          <CartesianGrid strokeDasharray="3 3" stroke={COLORS.cardBorder} />
          <XAxis dataKey="month" tick={{ fill: COLORS.gray, fontSize: 11 }} />
          <YAxis tick={{ fill: COLORS.gray, fontSize: 11 }} domain={[0, 100]} tickFormatter={(v: number) => `${v}%`} />
          <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => [`${v}%`, "Gross Margin"]} />
          <Line type="monotone" dataKey="margin" stroke={COLORS.teal} strokeWidth={3} dot={{ fill: COLORS.teal, r: 5 }} />
        </LineChart>
      </ResponsiveContainer>
    </Card>

    <Card>
      <SectionTitle>Unit Economics Breakdown</SectionTitle>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <tbody>
            {unitEconData.map((row: UnitEconRow, i: number) => (
              <tr key={i} style={{ borderBottom: `1px solid ${COLORS.cardBorder}` }}>
                <td style={{ color: COLORS.gray, fontSize: 13, padding: "12px 16px" }}>{row.metric}</td>
                <td style={{ color: COLORS.white, fontSize: 14, fontWeight: 800, padding: "12px 16px", textAlign: "right", fontFamily: "monospace" }}>{row.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  </div>
);

// ─────────────────────────────────────────────────────────────
// Tab Content: Moat / Defensibility
// ─────────────────────────────────────────────────────────────

const MoatTab = (): JSX.Element => (
  <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
    <Card>
      <SectionTitle sub="Comparing all Scalathon ideas across key dimensions">Idea Comparison Radar</SectionTitle>
      <ResponsiveContainer width="100%" height={340}>
        <RadarChart data={[...radarData]} cx="50%" cy="50%" outerRadius="70%">
          <PolarGrid stroke={COLORS.cardBorder} />
          <PolarAngleAxis dataKey="axis" tick={{ fill: COLORS.gray, fontSize: 11 }} />
          <PolarRadiusAxis angle={30} domain={[0, 5]} tick={false} />
          <Radar name="Tariff Intel"   dataKey="tariff"    stroke={COLORS.accent} fill={COLORS.accent} fillOpacity={0.25} strokeWidth={2} />
          <Radar name="Drayage"        dataKey="drayage"   stroke={COLORS.teal}   fill={COLORS.teal}   fillOpacity={0.1}  strokeWidth={2} />
          <Radar name="Forwarder Ops"  dataKey="forwarder" stroke={COLORS.blue}   fill={COLORS.blue}   fillOpacity={0.1}  strokeWidth={2} />
          <Radar name="Cargo Claims"   dataKey="claims"    stroke={COLORS.purple} fill={COLORS.purple} fillOpacity={0.1}  strokeWidth={2} />
          <Legend wrapperStyle={{ color: COLORS.gray, fontSize: 11 }} />
        </RadarChart>
      </ResponsiveContainer>
    </Card>

    <Card>
      <SectionTitle sub="Each layer requires 6–18 months to replicate">Six Layers of Defensibility</SectionTitle>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {moatLayers.map((m: MoatLayer, i: number) => (
          <div
            key={i}
            style={{
              background: COLORS.slate, borderRadius: 8, padding: 16,
              display: "flex", gap: 16, alignItems: "flex-start",
              border: `1px solid ${COLORS.cardBorder}`,
              borderLeft: `4px solid ${COLORS.accent}`,
            }}
          >
            <div
              style={{
                minWidth: 28, height: 28, borderRadius: "50%",
                background: COLORS.accent, color: COLORS.navy,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontWeight: 900, fontSize: 13, flexShrink: 0,
              }}
            >
              {i + 1}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
                <span style={{ color: COLORS.white, fontWeight: 800, fontSize: 14 }}>{m.layer}</span>
                <Badge color={COLORS.teal}>{m.time}</Badge>
              </div>
              <div style={{ color: COLORS.gray, fontSize: 13, marginTop: 4, lineHeight: 1.5 }}>{m.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </Card>

    <div style={{ background: `${COLORS.teal}12`, border: `1px solid ${COLORS.teal}30`, borderRadius: 12, padding: 24 }}>
      <div style={{ color: COLORS.teal, fontWeight: 900, fontSize: 14, marginBottom: 8 }}>THE WRAPPER TEST: PASSED</div>
      <div style={{ color: COLORS.gray, fontSize: 13, lineHeight: 1.7 }}>
        This is NOT a ChatGPT wrapper. It requires proprietary regulatory data assembly (12–18 months), deep CBP rulings integration, classification accuracy that compounds with every validated transaction, customer-specific compliance history that creates switching cost, and audit trail dependency that makes migration risky. A competitor starting today with the same LLM cannot match accuracy for 12+ months.
      </div>
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────
// Tab Content: Competitors
// ─────────────────────────────────────────────────────────────

const COMPETITOR_TABLE_HEADERS: readonly string[] = [
  "Company", "Type", "PNW?", "AI-Native?", "SMB Focus?", "Threat",
] as const;

const CompetitorsTab = (): JSX.Element => (
  <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
    <Card>
      <SectionTitle sub="Nobody in PNW does AI-native tariff intelligence for SMB importers">Competitive Landscape</SectionTitle>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 700 }}>
          <thead>
            <tr style={{ borderBottom: `2px solid ${COLORS.accent}` }}>
              {COMPETITOR_TABLE_HEADERS.map((h: string) => (
                <th key={h} style={{ color: COLORS.accent, fontSize: 11, fontWeight: 800, textTransform: "uppercase", letterSpacing: 1, padding: "10px 12px", textAlign: "left" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {competitorData.map((c: Competitor, i: number) => (
              <tr key={i} style={{ borderBottom: `1px solid ${COLORS.cardBorder}` }}>
                <td style={{ color: COLORS.white, fontWeight: 700, fontSize: 13, padding: "12px" }}>{c.name}</td>
                <td style={{ padding: "12px" }}><Badge color={COLORS.grayDark}>{c.type}</Badge></td>
                <td style={{ color: c.pnw ? COLORS.emerald : COLORS.grayDark, fontSize: 13, padding: "12px", fontWeight: 700 }}>{c.pnw ? "YES" : "No"}</td>
                <td style={{ color: c.aiNative ? COLORS.emerald : COLORS.red, fontSize: 13, padding: "12px", fontWeight: 700 }}>{c.aiNative ? "YES" : "No"}</td>
                <td style={{ color: c.smbFocus ? COLORS.emerald : COLORS.red, fontSize: 13, padding: "12px", fontWeight: 700 }}>{c.smbFocus ? "YES" : "No"}</td>
                <td style={{ padding: "12px" }}><Badge color={threatColor(c.threat)}>{c.threat}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>

    <Card>
      <SectionTitle>Competitor Deep Dive</SectionTitle>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {competitorData.map((c: Competitor, i: number) => (
          <div key={i} style={{ background: COLORS.slate, borderRadius: 8, padding: 16, border: `1px solid ${COLORS.cardBorder}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
              <span style={{ color: COLORS.white, fontWeight: 800, fontSize: 14 }}>{c.name}</span>
              <span style={{ color: COLORS.grayDark, fontSize: 12 }}>{c.hq}</span>
            </div>
            <div style={{ color: COLORS.gray, fontSize: 13, lineHeight: 1.5 }}>{c.notes}</div>
          </div>
        ))}
      </div>
    </Card>

    <div style={{ background: `${COLORS.emerald}12`, border: `1px solid ${COLORS.emerald}30`, borderRadius: 12, padding: 24 }}>
      <div style={{ color: COLORS.emerald, fontWeight: 900, fontSize: 14, marginBottom: 8 }}>KEY INSIGHT</div>
      <div style={{ color: COLORS.gray, fontSize: 13, lineHeight: 1.7 }}>
        The competitive landscape is thin — that's the thesis. Legacy players serve enterprise. Digital-native players do freight, not compliance. Local brokerages (Expeditors, regional customs brokers) are drowning in manual work — they're the ICP, not rivals. You'd be first-mover in a gap every stakeholder acknowledges.
      </div>
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────
// Tab Content: Beachhead
// ─────────────────────────────────────────────────────────────

const BEACHHEAD_CARDS: readonly BeachheadCard[] = [
  { title: "Concentrated Geography",  desc: "Hundreds of SMB importers and 100+ warehouse/logistics providers within a 15-mile radius of NWSA terminals. Walkable beachhead — a single founder can land 5–10 design partners by walking the industrial district." },
  { title: "Maximum Tariff Impact",   desc: "Closest US port to Asia means most China-origin goods. 145% tariffs create acute, existential pain for local importers. 19% volume surge then collapse proves desperation." },
  { title: "Political Tailwind",      desc: "Port Commissioner publicly acknowledging impact on local businesses. Maritime 253 skills center opening Fall 2026. NWSA actively investing in digital transformation." },
  { title: "Zero ILWU Exposure",      desc: "All target customers are office-based knowledge workers: importers, customs brokers, freight forwarders, compliance teams. No represented labor, no terminal gate operations." },
  { title: "Dense ICP Concentration", desc: "Importers in automotive, electronics, and industrial sectors — exactly the categories most disrupted by tariff chaos. Each processes same document types, faces same classification risks." },
  { title: "Expansion Launchpad",     desc: "Success at Tacoma validates for every US port. LA/LB, Savannah, NY/NJ — all face identical tariff pain. Port-to-port expansion is the natural geographic wedge." },
] as const;

const BeachheadTab = (): JSX.Element => (
  <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
      <StatCard label="NWSA Trade Value" value="$76B" sub="Waterborne trade annually" />
      <StatCard label="Logistics Providers" value="100+" sub="Within 15 miles of terminals" color={COLORS.teal} />
      <StatCard label="Jobs in Ecosystem" value="52,000" sub="Direct port-related employment" color={COLORS.blue} />
      <StatCard label="Asia Proximity" value="#1" sub="Closest US port to Asia" color={COLORS.emerald} />
    </div>

    <Card>
      <SectionTitle sub="Why Port of Tacoma is the ideal starting market">Beachhead Thesis</SectionTitle>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
        {BEACHHEAD_CARDS.map((item: BeachheadCard, i: number) => (
          <div key={i} style={{ background: COLORS.slate, borderRadius: 8, padding: 20, border: `1px solid ${COLORS.cardBorder}` }}>
            <div style={{ color: COLORS.accent, fontWeight: 800, fontSize: 14, marginBottom: 8 }}>{item.title}</div>
            <div style={{ color: COLORS.gray, fontSize: 13, lineHeight: 1.6 }}>{item.desc}</div>
          </div>
        ))}
      </div>
    </Card>

    <Card>
      <SectionTitle>Go-to-Market Timeline</SectionTitle>
      <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
        {timelineData.map((t: TimelinePhase, i: number) => (
          <div key={i} style={{ display: "flex", gap: 16, position: "relative" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", minWidth: 70 }}>
              <div style={{ background: COLORS.accent, color: COLORS.navy, borderRadius: 8, padding: "6px 12px", fontWeight: 900, fontSize: 12, whiteSpace: "nowrap" }}>{t.phase}</div>
              {i < timelineData.length - 1 && (
                <div style={{ width: 2, flex: 1, background: COLORS.cardBorder, minHeight: 40 }} />
              )}
            </div>
            <div style={{ paddingBottom: 20, flex: 1 }}>
              <div style={{ color: COLORS.white, fontWeight: 800, fontSize: 14, marginBottom: 4 }}>{t.milestone}</div>
              <div style={{ color: COLORS.gray, fontSize: 13, lineHeight: 1.6 }}>{t.detail}</div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  </div>
);

// ─────────────────────────────────────────────────────────────
// Tab Content: Pitch
// ─────────────────────────────────────────────────────────────

const WHY_NOW_ITEMS: readonly WhyNowItem[] = [
  { label: "LLMs Finally Good Enough",  desc: "Document understanding for complex regulatory layouts crossed the quality threshold in 2025." },
  { label: "Tariff Volatility Peak",    desc: "145% China tariffs, weekly executive orders, retaliatory actions — most complex landscape in modern history." },
  { label: "Legacy Players Stale",      desc: "Descartes, E2open, Thomson Reuters — all pre-AI architectures built for a predictable tariff world." },
  { label: "YC RFS Alignment",          desc: "YC Spring 2026 explicitly calls for AI tools for government and compliance workflows." },
  { label: "Bessemer Thesis Match",     desc: "Supply chain fintech thesis names this exact category as investable." },
  { label: "Expert Shortage Acute",     desc: "Training compliance staff takes 12–18 months. Complexity growing faster than workforce can scale." },
] as const;

const COMBO_PLAYS: readonly ComboPlay[] = [
  { combo: "Tariff Intel + Trade Finance", desc: "Tariff intelligence for compliance cost reduction, trade finance for working capital to absorb those costs. Together they help importers survive the tariff volatility era.", badge: "Idea 2 + Idea 6" },
  { combo: "Drayage + Forwarder Ops",      desc: "Drayage orchestration for the physical move, forwarder ops agent for the paperwork. Together they cover the full container lifecycle from vessel discharge to warehouse receipt.", badge: "Idea 1 + Idea 4" },
  { combo: "Cargo Claims (Standalone)",     desc: "Multi-sided platform story (shipper + insurer + carrier) is a natural moat narrative that VCs love. $50B annual loss. Unique enough to anchor its own pitch.", badge: "Idea 5" },
] as const;

const PitchTab = (): JSX.Element => (
  <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
    {/* Elevator Pitch */}
    <div style={{ background: `linear-gradient(135deg, ${COLORS.accentDim}22 0%, ${COLORS.navy} 60%)`, border: `2px solid ${COLORS.accent}50`, borderRadius: 16, padding: 32 }}>
      <Badge color={COLORS.accent}>30-SECOND ELEVATOR PITCH</Badge>
      <div style={{ color: COLORS.white, fontSize: 16, lineHeight: 1.8, marginTop: 20 }}>
        <p style={{ marginBottom: 16 }}>
          <span style={{ color: COLORS.accent, fontWeight: 900 }}>Tariff complexity has exploded</span> — 145% duties on China, weekly policy changes, 10,000+ product categories, and a chronic shortage of customs brokers. Incorrect HS classifications cause 30% of customs delays and penalties can exceed $10K per incident.
        </p>
        <p style={{ marginBottom: 16 }}>
          <span style={{ color: COLORS.teal, fontWeight: 900 }}>Our AI platform</span> continuously monitors global trade policy, automatically classifies products with 95%+ accuracy, calculates true landed cost before goods ship, and identifies duty recovery opportunities worth millions. We fine-tune on CBP's own rulings database so every classification gets smarter.
        </p>
        <p style={{ marginBottom: 16 }}>
          <span style={{ color: COLORS.blue, fontWeight: 900 }}>Starting with importers through Port of Tacoma</span> — the closest US port to Asia and the frontline of tariff impact — we expand to every US port of entry.
        </p>
        <p style={{ marginBottom: 0 }}>
          At <span style={{ color: COLORS.accent, fontWeight: 900, fontFamily: "monospace" }}>$5K/month</span> per importer with <span style={{ color: COLORS.accent, fontWeight: 900, fontFamily: "monospace" }}>90% margins</span>, we replace a $150K/year compliance analyst and outperform them on accuracy. The classification database becomes the moat no competitor can replicate.
        </p>
      </div>
    </div>

    {/* Why Now */}
    <Card>
      <SectionTitle>Why Now — Convergence of Forces</SectionTitle>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12 }}>
        {WHY_NOW_ITEMS.map((item: WhyNowItem, i: number) => (
          <div key={i} style={{ background: COLORS.slate, borderRadius: 8, padding: 16, border: `1px solid ${COLORS.cardBorder}` }}>
            <div style={{ color: COLORS.teal, fontWeight: 800, fontSize: 13, marginBottom: 6 }}>{item.label}</div>
            <div style={{ color: COLORS.gray, fontSize: 12, lineHeight: 1.5 }}>{item.desc}</div>
          </div>
        ))}
      </div>
    </Card>

    {/* Conviction */}
    <div style={{ background: COLORS.slate, borderRadius: 12, padding: 24, border: `1px solid ${COLORS.accent}40` }}>
      <div style={{ color: COLORS.accent, fontWeight: 900, fontSize: 14, marginBottom: 12 }}>CONVICTION STATEMENT</div>
      <div style={{ color: COLORS.white, fontSize: 14, lineHeight: 1.8, fontStyle: "italic" }}>
        "I'm not here to build a wrapper. I'm here to build the intelligence layer that the $76B Tacoma trade gateway needs to compete against every other port on the West Coast. The competitive moat is proprietary data that compounds with every transaction — classification outcomes, compliance histories, tariff rulings. These are the datasets that make AI-native startups impossible to replicate once they have a 12-month head start."
      </div>
    </div>

    {/* Combo Plays */}
    <Card>
      <SectionTitle>Combo Plays (Back Pocket)</SectionTitle>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 12 }}>
        {COMBO_PLAYS.map((item: ComboPlay, i: number) => (
          <div key={i} style={{ background: COLORS.slate, borderRadius: 8, padding: 16, border: `1px solid ${COLORS.cardBorder}` }}>
            <Badge color={COLORS.purple}>{item.badge}</Badge>
            <div style={{ color: COLORS.white, fontWeight: 800, fontSize: 14, margin: "8px 0 6px" }}>{item.combo}</div>
            <div style={{ color: COLORS.gray, fontSize: 13, lineHeight: 1.6 }}>{item.desc}</div>
          </div>
        ))}
      </div>
    </Card>
  </div>
);

// ─────────────────────────────────────────────────────────────
// Main App
// ─────────────────────────────────────────────────────────────

export default function ScalathonDashboard(): JSX.Element {
  const [activeTab, setActiveTab] = useState<TabId>("overview");

  const tabContent: Record<TabId, JSX.Element> = {
    overview:    <OverviewTab />,
    problem:     <ProblemTab />,
    solution:    <SolutionTab />,
    economics:   <EconomicsTab />,
    moat:        <MoatTab />,
    competitors: <CompetitorsTab />,
    beachhead:   <BeachheadTab />,
    pitch:       <PitchTab />,
  };

  return (
    <div
      style={{
        background: COLORS.bgDark,
        minHeight: "100vh",
        color: COLORS.white,
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      }}
    >
      {/* Sticky Header + Tabs */}
      <div
        style={{
          background: `linear-gradient(180deg, ${COLORS.navy} 0%, ${COLORS.bgDark} 100%)`,
          borderBottom: `1px solid ${COLORS.cardBorder}`,
          padding: "16px 24px 0",
          position: "sticky",
          top: 0,
          zIndex: 50,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
          <div
            style={{
              background: COLORS.accent, borderRadius: 8, width: 32, height: 32,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontWeight: 900, fontSize: 16, color: COLORS.navy,
            }}
          >
            T
          </div>
          <div>
            <div style={{ color: COLORS.white, fontWeight: 800, fontSize: 15 }}>Scalathon Business Case</div>
            <div style={{ color: COLORS.grayDark, fontSize: 11 }}>AI Trade Compliance & Tariff Intelligence</div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 0, overflowX: "auto", paddingBottom: 0 }}>
          {tabs.map((tab: TabDef) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                background: "none",
                border: "none",
                borderBottom: activeTab === tab.id ? `2px solid ${COLORS.accent}` : "2px solid transparent",
                color: activeTab === tab.id ? COLORS.accent : COLORS.grayDark,
                fontWeight: activeTab === tab.id ? 800 : 500,
                fontSize: 12,
                padding: "8px 14px",
                cursor: "pointer",
                whiteSpace: "nowrap",
                transition: "all 0.15s",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div style={{ padding: "24px", maxWidth: 1100, margin: "0 auto" }}>
        {tabContent[activeTab]}
      </div>

      {/* Footer */}
      <div style={{ textAlign: "center", padding: "24px", borderTop: `1px solid ${COLORS.cardBorder}` }}>
        <div style={{ color: COLORS.grayDark, fontSize: 11 }}>
          Venture Mechanics AI Scalathon · Port of Tacoma Ecosystem · All 6 Ideas Available
        </div>
      </div>
    </div>
  );
}
