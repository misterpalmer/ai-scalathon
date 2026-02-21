import { useState, useEffect } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend, AreaChart, Area, CartesianGrid, PieChart, Pie, Cell } from "recharts";
import { Anchor, Ship, TrendingUp, Users, Target, Map, DollarSign, ChevronRight, ChevronDown, AlertTriangle, CheckCircle, ArrowRight, Truck, Package, FileText, Globe, BarChart3, Layers, Zap, Shield, Clock, Building2 } from "lucide-react";

// ─── DESIGN TOKENS ───
const C = {
  bg: "#0B1120", surface: "#111827", card: "#1A2332", elevated: "#1E293B",
  border: "#2A3A52", borderLight: "#334155",
  navy: "#1B2A4A", steel: "#3A5BA0", accent: "#2E75B6", cyan: "#06B6D4",
  green: "#10B981", red: "#EF4444", amber: "#F59E0B", purple: "#8B5CF6",
  orange: "#F97316", teal: "#14B8A6", pink: "#EC4899",
  text: "#F1F5F9", textMuted: "#94A3B8", textDim: "#64748B",
  gold: "#FBBF24",
};

// ─── NAV ITEMS ───
const NAV = [
  { id: "exec", label: "Executive Summary", icon: Zap },
  { id: "market", label: "Market Intelligence", icon: TrendingUp },
  { id: "gap", label: "Gap Analysis", icon: Target },
  { id: "matrix", label: "Solutions Matrix", icon: BarChart3 },
  { id: "discovery", label: "Customer Discovery", icon: Users },
  { id: "plan", label: "Business Plan", icon: DollarSign },
  { id: "ecosystem", label: "Ecosystem", icon: Ship },
];

// ─── SHARED COMPONENTS ───
const Card = ({ children, glow, style: sx }) => (
  <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: 24, ...(glow ? { boxShadow: `0 0 24px ${glow}22` } : {}), ...sx }}>{children}</div>
);

const Badge = ({ children, color = C.accent }) => (
  <span style={{ background: `${color}20`, color, padding: "4px 12px", borderRadius: 20, fontSize: 12, fontWeight: 600, letterSpacing: 0.5 }}>{children}</span>
);

const Stat = ({ value, label, color = C.cyan, sub }) => (
  <div style={{ textAlign: "center" }}>
    <div style={{ fontSize: 32, fontWeight: 800, color, letterSpacing: -1, lineHeight: 1.1 }}>{value}</div>
    <div style={{ fontSize: 13, color: C.textMuted, marginTop: 4 }}>{label}</div>
    {sub && <div style={{ fontSize: 11, color: C.textDim, marginTop: 2 }}>{sub}</div>}
  </div>
);

const SectionTitle = ({ icon: Icon, title, sub }) => (
  <div style={{ marginBottom: 32 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
      {Icon && <Icon size={24} color={C.cyan} />}
      <h2 style={{ fontSize: 28, fontWeight: 800, color: C.text, margin: 0, letterSpacing: -0.5 }}>{title}</h2>
    </div>
    {sub && <p style={{ color: C.textMuted, fontSize: 15, margin: 0, marginLeft: 36, lineHeight: 1.6 }}>{sub}</p>}
  </div>
);

const ProgressBar = ({ value, max = 5, color = C.cyan, label }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
    <span style={{ fontSize: 12, color: C.textMuted, width: 120, flexShrink: 0 }}>{label}</span>
    <div style={{ flex: 1, height: 8, background: C.elevated, borderRadius: 4, overflow: "hidden" }}>
      <div style={{ width: `${(value / max) * 100}%`, height: "100%", background: `linear-gradient(90deg, ${color}, ${color}88)`, borderRadius: 4, transition: "width 0.8s ease" }} />
    </div>
    <span style={{ fontSize: 12, color, fontWeight: 700, width: 24, textAlign: "right" }}>{value}</span>
  </div>
);

// ═══════════════════════════════════════════════════════
// SECTION 1: EXECUTIVE SUMMARY
// ═══════════════════════════════════════════════════════
function ExecSection() {
  const pillars = [
    { icon: TrendingUp, title: "Market Intelligence", desc: "VC landscape analysis: Vertical AI + Agents = highest fundability. $80B+ invested in AI 2025. 76% enterprises now buying vs building.", color: C.cyan },
    { icon: Target, title: "Gap Analysis", desc: "Port of Tacoma pain points mapped to funded AI categories. $15.4B in D&D fees, 80% invoice errors, 77-90% quote non-conversion.", color: C.green },
    { icon: BarChart3, title: "Solutions Matrix", desc: "6 ideas scored across 12 dimensions. Top two: FF Ops Agent (fastest to revenue) and Drayage Orchestration (strongest moat).", color: C.purple },
    { icon: Users, title: "Customer Discovery", desc: "100+ named target companies with contacts across the PNW beachhead. Design partners identified. Pain points validated.", color: C.orange },
    { icon: DollarSign, title: "Business Plan", desc: "$51.4M PNW TAM, $860M-$3.5B national. 12-month path to $2.2-$4.1M ARR. $1.5-$2.5M total capital through Month 12.", color: C.gold },
    { icon: Ship, title: "Ecosystem Primer", desc: "Complete stakeholder map: 8 business types, money flows, relationships, and exactly where our two products extract value.", color: C.teal },
  ];

  return (
    <div>
      <SectionTitle icon={Zap} title="Executive Summary" sub="End-to-end strategic intelligence for AI-native port logistics" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 16, marginBottom: 32 }}>
        {[
          { v: "$76B", l: "NWSA Trade Volume", c: C.cyan },
          { v: "$15.4B", l: "D&D Fees (5yr)", c: C.red },
          { v: "100+", l: "Target Companies", c: C.green },
          { v: "$51.4M", l: "PNW TAM", c: C.gold },
          { v: "$4.1M", l: "Yr 1 ARR Target", c: C.purple },
        ].map((s, i) => <Card key={i}><Stat value={s.v} label={s.l} color={s.c} /></Card>)}
      </div>
      <Card glow={C.cyan}>
        <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
          <div style={{ width: 4, minHeight: 80, background: `linear-gradient(${C.cyan}, ${C.purple})`, borderRadius: 2, flexShrink: 0 }} />
          <div>
            <div style={{ fontSize: 16, fontWeight: 700, color: C.cyan, marginBottom: 8 }}>INVESTMENT THESIS</div>
            <p style={{ color: C.text, fontSize: 15, lineHeight: 1.7, margin: 0 }}>
              The freight forwarder is the <strong style={{ color: C.cyan }}>information hub</strong> and the drayage carrier is the <strong style={{ color: C.orange }}>physical hub</strong> of a $76B trade gateway. Both nodes are drowning in manual processes that AI can automate today. Our dual-product strategy captures both central nodes, creating a closed-loop data system that compounds with every shipment and becomes increasingly impossible for competitors to replicate.
            </p>
          </div>
        </div>
      </Card>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginTop: 24 }}>
        {pillars.map((p, i) => (
          <Card key={i}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
              <div style={{ width: 36, height: 36, borderRadius: 8, background: `${p.color}15`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <p.icon size={18} color={p.color} />
              </div>
              <span style={{ fontSize: 14, fontWeight: 700, color: p.color }}>{p.title}</span>
            </div>
            <p style={{ color: C.textMuted, fontSize: 13, lineHeight: 1.6, margin: 0 }}>{p.desc}</p>
          </Card>
        ))}
      </div>
      <Card glow={C.green} style={{ marginTop: 24 }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: C.green, marginBottom: 12 }}>STRATEGIC DECISION CHAIN</div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          {["VC categories mapped", "Port pain points identified", "6 solutions designed", "Top 2 selected", "100+ prospects named", "12-month plan built", "Ecosystem understood"].map((s, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ background: `${C.green}20`, padding: "6px 14px", borderRadius: 20, fontSize: 12, fontWeight: 600, color: C.green, whiteSpace: "nowrap" }}>{s}</div>
              {i < 6 && <ChevronRight size={14} color={C.textDim} />}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// SECTION 2: MARKET INTELLIGENCE
// ═══════════════════════════════════════════════════════
function MarketSection() {
  const fundingData = [
    { name: "Vertical AI", seed: 5, seriesA: 5, growth: 4, fit: 5 },
    { name: "AI Agents", seed: 5, seriesA: 5, growth: 5, fit: 4 },
    { name: "AI-Native Ent.", seed: 4, seriesA: 5, growth: 4, fit: 4 },
    { name: "AI Infra", seed: 3, seriesA: 4, growth: 5, fit: 2 },
    { name: "Dev Tools", seed: 5, seriesA: 4, growth: 4, fit: 3 },
    { name: "Robotics", seed: 3, seriesA: 4, growth: 5, fit: 1 },
  ];

  const refDeals = [
    { co: "Harvey", cat: "Legal AI", raised: "$600M+", note: "Unicorn" },
    { co: "Sierra", cat: "AI Agents", raised: "$350M", note: "$10B val" },
    { co: "Cursor", cat: "Coding Agent", raised: "$200M ARR", note: "No sales team" },
    { co: "Glean", cat: "Enterprise AI", raised: "$400M+", note: "Search + agents" },
    { co: "ElevenLabs", cat: "Voice AI", raised: "$500M", note: "$11B val" },
    { co: "Baseten", cat: "AI Infra", raised: "$300M", note: "$5B val" },
  ];

  const shifts = [
    { label: "Buy vs Build", from: "47% buy (2024)", to: "76% buy (2025)", change: "+23pt swing", color: C.cyan },
    { label: "OpenAI Share", from: "Dominant", to: "27% market share", change: "Declining", color: C.red },
    { label: "Sales AI", from: "Incumbents", to: "78% → startups", change: "Disrupted", color: C.green },
    { label: "Finance AI", from: "SAP/Oracle", to: "91% → startups", change: "Disrupted", color: C.gold },
  ];

  return (
    <div>
      <SectionTitle icon={TrendingUp} title="Market Intelligence" sub="VC funding landscape, enterprise adoption signals, and competitive positioning context" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
        {[
          { v: "$80B+", l: "AI Investment 2025", s: "Foundation models + infra", c: C.cyan },
          { v: "76%", l: "Enterprises Buying", s: "Up from 47% in 2024", c: C.green },
          { v: "320%", l: "AI Coding Tool Growth", s: "Fastest category YoY", c: C.purple },
          { v: "50+", l: "AI Products >$100M ARR", s: "Production validated", c: C.gold },
        ].map((s, i) => <Card key={i}><Stat value={s.v} label={s.l} sub={s.s} color={s.c} /></Card>)}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16, marginBottom: 24 }}>
        <Card>
          <div style={{ fontSize: 14, fontWeight: 700, color: C.text, marginBottom: 16 }}>FUNDABILITY BY CATEGORY</div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={fundingData} barGap={2}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
              <XAxis dataKey="name" tick={{ fill: C.textMuted, fontSize: 11 }} />
              <YAxis domain={[0, 5]} tick={{ fill: C.textMuted, fontSize: 11 }} />
              <Tooltip contentStyle={{ background: C.elevated, border: `1px solid ${C.border}`, borderRadius: 8, color: C.text }} />
              <Bar dataKey="seed" name="Seed" fill={C.cyan} radius={[2, 2, 0, 0]} />
              <Bar dataKey="seriesA" name="Series A" fill={C.purple} radius={[2, 2, 0, 0]} />
              <Bar dataKey="fit" name="Scalathon Fit" fill={C.gold} radius={[2, 2, 0, 0]} />
              <Legend wrapperStyle={{ fontSize: 11, color: C.textMuted }} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
        <Card>
          <div style={{ fontSize: 14, fontWeight: 700, color: C.text, marginBottom: 16 }}>ENTERPRISE SHIFTS</div>
          {shifts.map((s, i) => (
            <div key={i} style={{ padding: "12px 0", borderBottom: i < shifts.length - 1 ? `1px solid ${C.border}` : "none" }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: s.color, marginBottom: 4 }}>{s.label}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ fontSize: 12, color: C.textDim }}>{s.from}</span>
                <ArrowRight size={12} color={s.color} />
                <span style={{ fontSize: 12, color: C.text, fontWeight: 600 }}>{s.to}</span>
              </div>
              <div style={{ fontSize: 11, color: C.textDim, marginTop: 2 }}>{s.change}</div>
            </div>
          ))}
        </Card>
      </div>
      <Card>
        <div style={{ fontSize: 14, fontWeight: 700, color: C.text, marginBottom: 16 }}>2026 VC CONSENSUS &amp; REFERENCE DEALS</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: C.cyan, marginBottom: 10 }}>WHAT VCs WANT</div>
            {["Proven revenue, not demos", "Agentic everything — software that acts", "Fewer, bigger bets on winners", "AI-native > AI-enhanced", "Data flywheel as moat"].map((t, i) => (
              <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start", marginBottom: 8 }}>
                <CheckCircle size={14} color={C.green} style={{ marginTop: 2, flexShrink: 0 }} />
                <span style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.4 }}>{t}</span>
              </div>
            ))}
            <div style={{ fontSize: 12, fontWeight: 700, color: C.red, marginBottom: 10, marginTop: 16 }}>WHAT'S DEAD</div>
            {["Horizontal AI wrappers", "Undifferentiated vertical SaaS", "AI without revenue proof"].map((t, i) => (
              <div key={i} style={{ display: "flex", gap: 8, marginBottom: 6 }}>
                <AlertTriangle size={14} color={C.red} style={{ marginTop: 2, flexShrink: 0 }} />
                <span style={{ fontSize: 13, color: C.textDim }}>{t}</span>
              </div>
            ))}
          </div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: C.purple, marginBottom: 10 }}>REFERENCE DEALS</div>
            <div style={{ display: "grid", gap: 8 }}>
              {refDeals.map((d, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 12px", background: C.elevated, borderRadius: 8 }}>
                  <div>
                    <span style={{ fontWeight: 700, color: C.text, fontSize: 13 }}>{d.co}</span>
                    <span style={{ color: C.textDim, fontSize: 12, marginLeft: 8 }}>{d.cat}</span>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <span style={{ color: C.green, fontWeight: 700, fontSize: 13 }}>{d.raised}</span>
                    <div style={{ fontSize: 10, color: C.textDim }}>{d.note}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>
      <Card glow={C.accent} style={{ marginTop: 16 }}>
        <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
          <div style={{ width: 4, minHeight: 40, background: C.accent, borderRadius: 2, flexShrink: 0 }} />
          <p style={{ color: C.textMuted, fontSize: 13, lineHeight: 1.7, margin: 0 }}>
            <strong style={{ color: C.cyan }}>Our positioning:</strong> Vertical AI SaaS + AI Agents — the two highest-fundability categories. We require proprietary data, deep domain workflow integration, and regulatory knowledge encoding that no foundation model API call can replicate. This passes the VC "Wrapper Test" decisively.
          </p>
        </div>
      </Card>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// SECTION 3: GAP ANALYSIS
// ═══════════════════════════════════════════════════════
function GapSection() {
  const pains = [
    { pain: "Demurrage & Detention Fees", cost: "$15.4B (5yr)", who: "BCOs, Forwarders", urgency: 5, cat: "Drayage Platform", color: C.red },
    { pain: "Quote Non-Conversion", cost: "77-90% wasted", who: "Freight Forwarders", urgency: 5, cat: "FF Ops Agent", color: C.cyan },
    { pain: "Carrier Invoice Errors", cost: "80% incorrect", who: "Freight Forwarders", urgency: 5, cat: "FF Ops Agent", color: C.cyan },
    { pain: "Missed Terminal Appointments", cost: "15-40% miss rate", who: "Drayage Carriers", urgency: 4, cat: "Drayage Platform", color: C.orange },
    { pain: "Empty Return Coordination", cost: "~50% unused slots", who: "Drayage + Terminal", urgency: 4, cat: "Drayage Platform", color: C.orange },
    { pain: "Workforce Shortages", cost: "76% report gaps", who: "All logistics", urgency: 4, cat: "FF Ops Agent", color: C.cyan },
    { pain: "Tariff Volatility (145%)", cost: "19% volume surge", who: "Importers, Brokers", urgency: 5, cat: "Both Products", color: C.purple },
    { pain: "West Coast Market Share Loss", cost: "45pt spread", who: "NWSA/Port Authority", urgency: 3, cat: "Ecosystem", color: C.teal },
  ];

  const pressures = [
    { label: "Competitive Divergence", desc: "45pt West Coast port performance spread. NWSA losing share to SoCal.", icon: TrendingUp, color: C.red },
    { label: "Regulatory Escalation", desc: "Net-zero by 2040, stormwater permits, higher state operational costs.", icon: Shield, color: C.purple },
    { label: "Tariff Volatility", desc: "145% on Chinese goods. 19% volume surge from frontloading, then unpredictable drops.", icon: Globe, color: C.amber },
    { label: "Drayage Complexity", desc: "Truck congestion, D&D fees, 100+ warehouses, fragmented coordination.", icon: Truck, color: C.orange },
  ];

  return (
    <div>
      <SectionTitle icon={Target} title="Gap Analysis" sub="Port of Tacoma / NWSA pain points mapped to AI solution opportunities" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
        {pressures.map((p, i) => (
          <Card key={i}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
              <p.icon size={18} color={p.color} />
              <span style={{ fontSize: 13, fontWeight: 700, color: p.color }}>{p.label}</span>
            </div>
            <p style={{ fontSize: 12, color: C.textMuted, lineHeight: 1.5, margin: 0 }}>{p.desc}</p>
          </Card>
        ))}
      </div>
      <Card>
        <div style={{ fontSize: 14, fontWeight: 700, color: C.text, marginBottom: 16 }}>QUANTIFIED PAIN POINTS → PRODUCT MAPPING</div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: `2px solid ${C.border}` }}>
                {["Pain Point", "Quantified Impact", "Who Suffers", "Urgency", "Our Solution"].map(h => (
                  <th key={h} style={{ textAlign: "left", padding: "10px 12px", fontSize: 11, fontWeight: 700, color: C.textDim, textTransform: "uppercase", letterSpacing: 0.5 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pains.map((p, i) => (
                <tr key={i} style={{ borderBottom: `1px solid ${C.border}` }}>
                  <td style={{ padding: 12, fontSize: 13, fontWeight: 600, color: C.text }}>{p.pain}</td>
                  <td style={{ padding: 12, fontSize: 13, color: C.red, fontWeight: 700 }}>{p.cost}</td>
                  <td style={{ padding: 12, fontSize: 12, color: C.textMuted }}>{p.who}</td>
                  <td style={{ padding: 12 }}>
                    <div style={{ display: "flex", gap: 3 }}>
                      {[...Array(5)].map((_, j) => <div key={j} style={{ width: 10, height: 10, borderRadius: 2, background: j < p.urgency ? C.red : C.border }} />)}
                    </div>
                  </td>
                  <td style={{ padding: 12 }}><Badge color={p.color}>{p.cat}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      <Card glow={C.green} style={{ marginTop: 16 }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: C.green, marginBottom: 8 }}>GAP → OPPORTUNITY INSIGHT</div>
        <p style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.7, margin: 0 }}>
          Every quantified pain maps to either the FF Ops Agent (information flow) or Drayage Platform (physical flow). The two products are complementary, not competing — they address the two central nodes in the ecosystem. Together they cover the full container lifecycle from vessel discharge to warehouse receipt.
        </p>
      </Card>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// SECTION 4: SOLUTIONS MATRIX
// ═══════════════════════════════════════════════════════
function MatrixSection() {
  const ideas = [
    { id: 1, name: "Drayage Orchestration", short: "Drayage", score: 55.4, time: "8-12 wk", tam: "$860M-$3.5B", color: C.orange,
      scores: { pain: 5, tam: 5, flywheel: 5, ease: 5, moat: 4, speed: 4, margin: 5, sticky: 4.5, expand: 5, risk: 3, gtm: 5, compete: 4.5 } },
    { id: 4, name: "FF Ops Agent", short: "FF Agent", score: 55.3, time: "4-6 wk", tam: "$680M-$2.4B", color: C.cyan,
      scores: { pain: 5, tam: 4, flywheel: 4, ease: 5, moat: 3.5, speed: 5, margin: 5, sticky: 4.5, expand: 4.5, risk: 4.5, gtm: 5, compete: 4.8 } },
    { id: 2, name: "Tariff Intelligence", short: "Tariff", score: 48.5, time: "6-8 wk", tam: "$400M-$1.2B", color: C.purple,
      scores: { pain: 5, tam: 4, flywheel: 5, ease: 4, moat: 5, speed: 3, margin: 4, sticky: 5, expand: 3.5, risk: 3, gtm: 3.5, compete: 3.5 } },
    { id: 6, name: "Trade Finance Intel", short: "Trade Fin", score: 46.5, time: "12-16 wk", tam: "$2.5T gap", color: C.gold,
      scores: { pain: 5, tam: 5, flywheel: 5, ease: 3, moat: 5, speed: 2.5, margin: 4, sticky: 5, expand: 5, risk: 2, gtm: 2.5, compete: 2.5 } },
    { id: 5, name: "Cargo Claims AI", short: "Claims", score: 44.8, time: "10-14 wk", tam: "$50B losses", color: C.pink,
      scores: { pain: 4, tam: 5, flywheel: 5, ease: 4, moat: 4, speed: 3, margin: 4.5, sticky: 4, expand: 3.5, risk: 3, gtm: 3.5, compete: 3.8 } },
    { id: 3, name: "Enviro Compliance", short: "Enviro", score: 40.2, time: "8-12 wk", tam: "$300M-$800M", color: C.teal,
      scores: { pain: 4, tam: 3, flywheel: 4, ease: 3, moat: 5, speed: 3, margin: 3.5, sticky: 5, expand: 3, risk: 3, gtm: 3, compete: 3.7 } },
  ];

  const radarData = [
    { dim: "Pain", a: 5, b: 5 }, { dim: "TAM", a: 5, b: 4 }, { dim: "Flywheel", a: 5, b: 4 },
    { dim: "Ease", a: 5, b: 5 }, { dim: "Speed", a: 4, b: 5 }, { dim: "Moat", a: 4, b: 3.5 },
    { dim: "GTM", a: 5, b: 5 }, { dim: "Margin", a: 5, b: 5 }, { dim: "Stickiness", a: 4.5, b: 4.5 },
  ];

  const dimLabels = { pain: "Pain Urgency", tam: "TAM Size", flywheel: "Data Flywheel", ease: "Ease of Explaining", moat: "Regulatory Moat", speed: "Speed to MVP", margin: "Gross Margin", sticky: "Customer Stickiness", expand: "Expansion Path", risk: "Low Exec Risk", gtm: "GTM Clarity", compete: "Competitive Edge" };

  return (
    <div>
      <SectionTitle icon={BarChart3} title="Solutions Matrix" sub="Six startup ideas scored across 12 dimensions — top two selected for dual-product strategy" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 24 }}>
        {ideas.slice(0, 3).map((idea, i) => (
          <Card key={i} glow={i < 2 ? idea.color : undefined}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: C.textDim }}>#{i + 1} RANKED</div>
                <div style={{ fontSize: 18, fontWeight: 800, color: idea.color }}>{idea.name}</div>
              </div>
              <div style={{ fontSize: 28, fontWeight: 800, color: idea.color }}>{idea.score}</div>
            </div>
            <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
              <Badge color={idea.color}>MVP: {idea.time}</Badge>
              <Badge color={C.green}>TAM: {idea.tam}</Badge>
            </div>
            {Object.entries(idea.scores).slice(0, 6).map(([k, v]) => (
              <ProgressBar key={k} label={dimLabels[k]} value={v} color={idea.color} />
            ))}
          </Card>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
        <Card>
          <div style={{ fontSize: 14, fontWeight: 700, color: C.text, marginBottom: 16 }}>TOP 2: HEAD-TO-HEAD COMPARISON</div>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={radarData}>
              <PolarGrid stroke={C.border} />
              <PolarAngleAxis dataKey="dim" tick={{ fill: C.textMuted, fontSize: 11 }} />
              <PolarRadiusAxis domain={[0, 5]} tick={false} axisLine={false} />
              <Radar name="Drayage Platform" dataKey="a" stroke={C.orange} fill={C.orange} fillOpacity={0.2} />
              <Radar name="FF Ops Agent" dataKey="b" stroke={C.cyan} fill={C.cyan} fillOpacity={0.2} />
              <Legend wrapperStyle={{ fontSize: 12, color: C.textMuted }} />
            </RadarChart>
          </ResponsiveContainer>
        </Card>
        <Card>
          <div style={{ fontSize: 14, fontWeight: 700, color: C.text, marginBottom: 16 }}>ALL 6 IDEAS — COMPOSITE SCORE</div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={ideas} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
              <XAxis type="number" domain={[35, 60]} tick={{ fill: C.textMuted, fontSize: 11 }} />
              <YAxis dataKey="short" type="category" width={80} tick={{ fill: C.textMuted, fontSize: 11 }} />
              <Tooltip contentStyle={{ background: C.elevated, border: `1px solid ${C.border}`, borderRadius: 8, color: C.text }} />
              <Bar dataKey="score" name="Composite Score" radius={[0, 4, 4, 0]}>
                {ideas.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <Card glow={C.cyan}>
          <div style={{ fontSize: 16, fontWeight: 800, color: C.cyan, marginBottom: 8 }}>✦ FF Ops Agent — Lead Product</div>
          <p style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.6, margin: 0 }}>
            Fastest path to revenue (4-6 weeks to MVP). Sits inside forwarder's email workflow performing tasks of 2-3 junior ops employees. $1,500/mo + $3/shipment. Directly replaces labor cost the customer is already paying. 100+ forwarders within 15 miles of NWSA.
          </p>
        </Card>
        <Card glow={C.orange}>
          <div style={{ fontSize: 16, fontWeight: 800, color: C.orange, marginBottom: 8 }}>✦ Drayage Platform — Moat Product</div>
          <p style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.6, margin: 0 }}>
            Strongest long-term defensibility from terminal integrations and compound data. Orchestrates container lifecycle from discharge to empty return. $5-$15/container. Prevents $75-$300/day D&D fees for $10 once. 20-30 carriers at NWSA.
          </p>
        </Card>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// SECTION 5: CUSTOMER DISCOVERY
// ═══════════════════════════════════════════════════════
function DiscoverySection() {
  const segments = [
    { type: "Freight Forwarder", count: "~100", color: C.cyan, examples: [
      { name: "Sprint Forwarders", detail: "Tukwila · 14 emp · 30K+ TEUs/yr" },
      { name: "MTI Worldwide", detail: "Tukwila · 16-19 emp · $7.2M rev" },
      { name: "JC Logistics", detail: "Auburn · Family-owned · Since 2005" },
      { name: "Coppersmith Global", detail: "Seattle · NCBFAA past president" },
    ]},
    { type: "Customs Broker", count: "50+", color: C.purple, examples: [
      { name: "Robert E. Landweer", detail: "Seattle · Since 1936 · Dedicated" },
      { name: "Coppersmith Global", detail: "Seattle · Combined FF + broker" },
      { name: "YSK International", detail: "SeaTac corridor · Specialized" },
      { name: "A.N. Deringer", detail: "National · Regional NWSA office" },
    ]},
    { type: "Drayage Carrier", count: "20-30", color: C.orange, examples: [
      { name: "Spirit Transport", detail: "NWSA North Star Award · WTA chair" },
      { name: "Northwest Carriers", detail: "75 tractors · 4 states" },
      { name: "Lezcano Trucking", detail: "Tacoma · 25 private chassis" },
      { name: "Pacific Coast Express", detail: "27 trucks · NWSA regular" },
    ]},
    { type: "3PL / Warehouse", count: "100+", color: C.gold, examples: [
      { name: "PNW Warehousing", detail: "Fife · 70-140 FEU/month" },
      { name: "Crane Worldwide", detail: "Seattle · 265K sqft · 38 docks" },
      { name: "Ryder/Whiplash", detail: "Sumner · Transload + fulfillment" },
      { name: "Salmon Terminals", detail: "209K sqft · Rail transload" },
    ]},
    { type: "BCO / Importer", count: "100s", color: C.green, examples: [
      { name: "Abercrombie & Fitch", detail: "2025 NWSA Importer of Year · 10x" },
      { name: "Regional distributors", detail: "Auburn-Kent · $2-50M/yr" },
      { name: "Auto parts importers", detail: "Guangzhou → NWSA → distro" },
      { name: "DTC / E-commerce", detail: "Sumner 3PL fulfillment" },
    ]},
  ];

  const validatedPains = [
    { finding: "Quote response within 10 min = 5-8x higher conversion", source: "Industry benchmarks", impact: "Highest-ROI Agent feature" },
    { finding: "80% carrier invoice error rate, 40% out-of-tolerance", source: "Forwarder data + Xeneta", impact: "Core reconciliation module" },
    { finding: "15-40% appointment miss rates; ~50% empty return no-shows", source: "NWSA 2024 presentation", impact: "Platform appointment optimization" },
    { finding: "CargoWise Dec 2025 pricing backlash — 67% dissatisfaction", source: "Industry reports", impact: "Migration window open now" },
    { finding: "Dray Alliance acquired Mar 2025 — 6-12 month disruption", source: "M&A reports", impact: "Competitive gap in drayage SW" },
    { finding: "76% logistics firms report workforce shortages", source: "TIA/TMC labor report", impact: "AI augmentation resonates" },
  ];

  return (
    <div>
      <SectionTitle icon={Users} title="Customer Discovery" sub="100+ named targets validated across PNW with quantified pain points and competitive signals" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 16, marginBottom: 24 }}>
        {segments.map((s, i) => (
          <Card key={i}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
              <div style={{ width: 10, height: 10, borderRadius: 5, background: s.color }} />
              <span style={{ fontSize: 12, fontWeight: 700, color: s.color }}>{s.type}</span>
            </div>
            <div style={{ fontSize: 28, fontWeight: 800, color: C.text }}>{s.count}</div>
            <div style={{ fontSize: 11, color: C.textDim }}>companies identified</div>
          </Card>
        ))}
      </div>
      <Card>
        <div style={{ fontSize: 14, fontWeight: 700, color: C.text, marginBottom: 16 }}>NAMED TARGET COMPANIES BY SEGMENT</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12 }}>
          {segments.map((seg, si) => (
            <div key={si}>
              <div style={{ fontSize: 11, fontWeight: 700, color: seg.color, marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.5 }}>{seg.type}</div>
              {seg.examples.map((ex, ei) => (
                <div key={ei} style={{ padding: "8px 10px", marginBottom: 6, background: C.elevated, borderRadius: 6, borderLeft: `3px solid ${seg.color}` }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: C.text }}>{ex.name}</div>
                  <div style={{ fontSize: 10, color: C.textDim, marginTop: 2 }}>{ex.detail}</div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </Card>
      <Card style={{ marginTop: 16 }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: C.text, marginBottom: 16 }}>VALIDATED PAIN POINTS &amp; COMPETITIVE SIGNALS</div>
        <div style={{ display: "grid", gap: 10 }}>
          {validatedPains.map((v, i) => (
            <div key={i} style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 16, padding: "12px 16px", background: C.elevated, borderRadius: 8, alignItems: "center" }}>
              <div style={{ fontSize: 13, color: C.text, fontWeight: 600 }}>{v.finding}</div>
              <div style={{ fontSize: 12, color: C.textDim }}>{v.source}</div>
              <div><Badge color={C.green}>{v.impact}</Badge></div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// SECTION 6: BUSINESS PLAN
// ═══════════════════════════════════════════════════════
function PlanSection() {
  const arrData = [
    { m: "M1", ff: 0, dray: 0 }, { m: "M2", ff: 3, dray: 0 }, { m: "M3", ff: 12, dray: 0 },
    { m: "M4", ff: 30, dray: 5 }, { m: "M5", ff: 54, dray: 15 }, { m: "M6", ff: 84, dray: 30 },
    { m: "M7", ff: 120, dray: 50 }, { m: "M8", ff: 156, dray: 80 }, { m: "M9", ff: 192, dray: 120 },
    { m: "M10", ff: 228, dray: 160 }, { m: "M11", ff: 264, dray: 200 }, { m: "M12", ff: 300, dray: 250 },
  ];

  const milestones = [
    { phase: "Foundation", months: "M1-3", items: ["FF Ops Agent MVP", "3 design partners", "First paid customer"], color: C.cyan },
    { phase: "Traction", months: "M4-6", items: ["10 paying FF customers", "Drayage MVP launched", "2 terminal integrations"], color: C.green },
    { phase: "Scale", months: "M7-9", items: ["25+ FF customers", "5 drayage carriers", "$120K+ MRR"], color: C.purple },
    { phase: "Expand", months: "M10-12", items: ["Second port complex", "$300K+ MRR", "Series A preparation"], color: C.gold },
  ];

  const team = [
    { role: "CEO / GTM", when: "Founder", cost: "$0-80K" },
    { role: "CTO / AI", when: "Founder", cost: "$0-80K" },
    { role: "Founding Eng", when: "Month 2", cost: "$130-160K" },
    { role: "Domain Expert", when: "Month 3", cost: "$110-140K" },
    { role: "Sales Lead", when: "Month 5", cost: "$100-130K" },
    { role: "2nd Engineer", when: "Month 7", cost: "$130-160K" },
    { role: "Sales Rep", when: "Month 9", cost: "$80-110K" },
  ];

  return (
    <div>
      <SectionTitle icon={DollarSign} title="Business Plan" sub="Dual-product GTM strategy, 12-month financials, and operational milestones" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
        {[
          { v: "$51.4M", l: "PNW TAM", s: "Combined products", c: C.cyan },
          { v: "$2.2-4.1M", l: "Yr 1 ARR Target", s: "Month 12 run rate", c: C.green },
          { v: "$1.5-2.5M", l: "Capital Required", s: "Through Month 12", c: C.amber },
          { v: "7-8", l: "Team Size M12", s: "$730K-$910K/yr cost", c: C.purple },
        ].map((s, i) => <Card key={i}><Stat value={s.v} label={s.l} sub={s.s} color={s.c} /></Card>)}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16, marginBottom: 24 }}>
        <Card>
          <div style={{ fontSize: 14, fontWeight: 700, color: C.text, marginBottom: 16 }}>PROJECTED MRR GROWTH (12 MONTHS)</div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={arrData}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
              <XAxis dataKey="m" tick={{ fill: C.textMuted, fontSize: 11 }} />
              <YAxis tick={{ fill: C.textMuted, fontSize: 11 }} tickFormatter={v => `$${v}K`} />
              <Tooltip contentStyle={{ background: C.elevated, border: `1px solid ${C.border}`, borderRadius: 8, color: C.text }} formatter={v => [`$${v}K`, ""]} />
              <Area type="monotone" dataKey="ff" name="FF Ops Agent" stackId="1" fill={C.cyan} stroke={C.cyan} fillOpacity={0.4} />
              <Area type="monotone" dataKey="dray" name="Drayage Platform" stackId="1" fill={C.orange} stroke={C.orange} fillOpacity={0.4} />
              <Legend wrapperStyle={{ fontSize: 11, color: C.textMuted }} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
        <Card>
          <div style={{ fontSize: 14, fontWeight: 700, color: C.text, marginBottom: 16 }}>REVENUE MODEL</div>
          <div style={{ padding: 12, background: `${C.cyan}10`, borderRadius: 8, marginBottom: 12 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: C.cyan }}>FF Ops Agent</div>
            <div style={{ fontSize: 12, color: C.textMuted, marginTop: 4 }}>$1,500/mo base + $3/shipment</div>
            <div style={{ fontSize: 11, color: C.textDim, marginTop: 2 }}>Replaces $45-65K/yr employee cost</div>
          </div>
          <div style={{ padding: 12, background: `${C.orange}10`, borderRadius: 8, marginBottom: 12 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: C.orange }}>Drayage Platform</div>
            <div style={{ fontSize: 12, color: C.textMuted, marginTop: 4 }}>$5-15/container transaction</div>
            <div style={{ fontSize: 11, color: C.textDim, marginTop: 2 }}>Prevents $75-300/day D&D fees</div>
          </div>
          <div style={{ padding: 12, background: `${C.green}10`, borderRadius: 8 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: C.green }}>Unit Economics</div>
            <div style={{ fontSize: 12, color: C.textMuted, marginTop: 4 }}>AI cost: &lt;$0.05/decision</div>
            <div style={{ fontSize: 11, color: C.textDim, marginTop: 2 }}>Gross margin: 80-90%</div>
          </div>
        </Card>
      </div>
      <Card>
        <div style={{ fontSize: 14, fontWeight: 700, color: C.text, marginBottom: 16 }}>12-MONTH MILESTONE TIMELINE</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
          {milestones.map((m, i) => (
            <div key={i} style={{ borderTop: `3px solid ${m.color}`, paddingTop: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <span style={{ fontSize: 14, fontWeight: 800, color: m.color }}>{m.phase}</span>
                <Badge color={m.color}>{m.months}</Badge>
              </div>
              {m.items.map((item, j) => (
                <div key={j} style={{ display: "flex", gap: 6, marginBottom: 6 }}>
                  <CheckCircle size={12} color={m.color} style={{ marginTop: 2, flexShrink: 0 }} />
                  <span style={{ fontSize: 12, color: C.textMuted }}>{item}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </Card>
      <Card style={{ marginTop: 16 }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: C.text, marginBottom: 12 }}>HIRING PLAN</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 8 }}>
          {team.map((t, i) => (
            <div key={i} style={{ padding: 10, background: C.elevated, borderRadius: 8, textAlign: "center" }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: C.text }}>{t.role}</div>
              <div style={{ fontSize: 11, color: C.cyan, marginTop: 4 }}>{t.when}</div>
              <div style={{ fontSize: 10, color: C.textDim, marginTop: 2 }}>{t.cost}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// SECTION 7: ECOSYSTEM
// ═══════════════════════════════════════════════════════
function EcosystemSection() {
  const players = [
    { name: "BCO / Importer", role: "Owns cargo, pays for everything", example: "Costco, A&F, distributors", color: C.green, icon: Package, margin: "$3,200-$7K/container" },
    { name: "Freight Forwarder", role: "Central coordinator — info hub", example: "Sprint, MTI, JC Logistics", color: C.cyan, icon: FileText, margin: "$200-$600 gross/ctn", product: "FF OPS AGENT" },
    { name: "Ocean Carrier", role: "Moves container across Pacific", example: "Maersk, COSCO, MSC, ONE", color: C.steel, icon: Ship, margin: "$1.5K-$5K freight + D&D" },
    { name: "Customs Broker", role: "Files CBP entries, compliance", example: "Landweer, Coppersmith", color: C.purple, icon: Shield, margin: "$150-$300/entry" },
    { name: "Marine Terminal", role: "Unloads vessels, manages yard", example: "SSA Marine, WUT, TTI", color: C.teal, icon: Anchor, margin: "$300-$500/container" },
    { name: "Drayage Carrier", role: "Physical hub — last 15 miles", example: "Spirit, NW Carriers, Lezcano", color: C.orange, icon: Truck, margin: "$300-$800/move", product: "DRAYAGE PLATFORM" },
    { name: "Chassis Pool", role: "Wheeled frames for containers", example: "DCLI, Flexi-Van", color: C.amber, icon: Layers, margin: "$20-$40/day rental" },
    { name: "3PL / Warehouse", role: "Receives, stores, distributes", example: "PNW Whse, Crane, Ryder", color: C.gold, icon: Building2, margin: "$25-$50/pallet recv" },
  ];

  const timeline = [
    { day: "Day -7", event: "BCO requests quote from forwarder", phase: "booking", agentRole: "Agent auto-generates quote" },
    { day: "Day -5", event: "Forwarder books vessel space", phase: "booking", agentRole: "Agent sends booking via API" },
    { day: "Day 0", event: "Container loaded, B/L issued", phase: "booking", agentRole: "Agent creates compliance docs" },
    { day: "Day 1-18", event: "Ocean transit: Shanghai → Tacoma", phase: "transit" },
    { day: "Day 12", event: "Manifest transmitted to CBP", phase: "transit", agentRole: "Agent pre-fills customs entry" },
    { day: "Day 18", event: "Vessel arrives NWSA, container discharged", phase: "arrival", platformRole: "Platform begins tracking" },
    { day: "Day 18", event: "FREE TIME CLOCK STARTS (4-7 days)", phase: "critical", platformRole: "Scores by last-free-day" },
    { day: "Day 19", event: "Broker files entry with CBP", phase: "arrival", agentRole: "Validates vs prior filings" },
    { day: "Day 20", event: "CBP releases container", phase: "arrival", platformRole: "Updates status real-time" },
    { day: "Day 21", event: "Appointment booked via eModal", phase: "drayage", platformRole: "Optimal appointment + chassis" },
    { day: "Day 22", event: "Driver: pickup → warehouse → return empty", phase: "drayage", platformRole: "Optimizes full trip plan" },
    { day: "Day 25", event: "Carrier sends freight invoice", phase: "settle", agentRole: "Reconciles vs contracted rate" },
    { day: "Day 28", event: "Forwarder invoices BCO", phase: "settle", agentRole: "Auto-generates invoice" },
  ];

  const phaseColors = { booking: C.cyan, transit: C.steel, arrival: C.teal, critical: C.red, drayage: C.orange, settle: C.green };

  return (
    <div>
      <SectionTitle icon={Ship} title="Ecosystem Map" sub="Eight interconnected businesses, their economics, and where our products extract value" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 24 }}>
        {players.map((p, i) => (
          <Card key={i} glow={p.product ? p.color : undefined}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: `${p.color}18`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <p.icon size={16} color={p.color} />
              </div>
              <span style={{ fontSize: 13, fontWeight: 800, color: p.color }}>{p.name}</span>
            </div>
            <p style={{ fontSize: 11, color: C.textMuted, margin: "0 0 4px", lineHeight: 1.4 }}>{p.role}</p>
            <p style={{ fontSize: 10, color: C.textDim, margin: "0 0 6px", fontStyle: "italic" }}>{p.example}</p>
            <div style={{ fontSize: 11, fontWeight: 700, color: C.green }}>{p.margin}</div>
            {p.product && (
              <div style={{ marginTop: 8, padding: "4px 10px", background: `${C.red}20`, borderRadius: 12, display: "inline-block" }}>
                <span style={{ fontSize: 10, fontWeight: 800, color: C.red }}>→ {p.product}</span>
              </div>
            )}
          </Card>
        ))}
      </div>
      <Card glow={C.accent}>
        <div style={{ fontSize: 14, fontWeight: 700, color: C.accent, marginBottom: 10 }}>CENTRAL NODE STRATEGY</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: C.cyan, marginBottom: 6 }}>Information Hub: Freight Forwarder</div>
            <p style={{ fontSize: 12, color: C.textMuted, lineHeight: 1.6, margin: 0 }}>
              All information converges here: rate requests, booking confirmations, customs clearances, delivery schedules, invoices. 20-30 documents per container across 4-6 organizations. FF Ops Agent performs tasks autonomously, shifting operators from data entry to exception management.
            </p>
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: C.orange, marginBottom: 6 }}>Physical Hub: Drayage Carrier</div>
            <p style={{ fontSize: 12, color: C.textMuted, lineHeight: 1.6, margin: 0 }}>
              All physical movement converges here: containers at terminals, chassis at pools, drivers on road, warehouses with receiving windows, empties needing return. Platform optimizes continuously as holds clear and appointments open.
            </p>
          </div>
        </div>
      </Card>
      <Card style={{ marginTop: 16 }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: C.text, marginBottom: 16 }}>CONTAINER LIFECYCLE: DAY-BY-DAY WITH PRODUCT TOUCHPOINTS</div>
        <div style={{ display: "grid", gap: 4 }}>
          {timeline.map((t, i) => (
            <div key={i} style={{ display: "grid", gridTemplateColumns: "80px 2fr 1fr 1fr", gap: 8, alignItems: "center", padding: "8px 12px", background: t.phase === "critical" ? `${C.red}10` : (i % 2 === 0 ? C.elevated : "transparent"), borderRadius: 6, borderLeft: `3px solid ${phaseColors[t.phase]}` }}>
              <span style={{ fontSize: 12, fontWeight: 800, color: phaseColors[t.phase] }}>{t.day}</span>
              <span style={{ fontSize: 12, color: t.phase === "critical" ? C.red : C.text, fontWeight: t.phase === "critical" ? 700 : 400 }}>{t.event}</span>
              <span style={{ fontSize: 11, color: C.cyan, fontWeight: 600 }}>{t.agentRole || ""}</span>
              <span style={{ fontSize: 11, color: C.orange, fontWeight: 600 }}>{t.platformRole || ""}</span>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 16, marginTop: 12, paddingTop: 12, borderTop: `1px solid ${C.border}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}><div style={{ width: 10, height: 10, borderRadius: 2, background: C.cyan }} /><span style={{ fontSize: 11, color: C.textMuted }}>FF Ops Agent</span></div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}><div style={{ width: 10, height: 10, borderRadius: 2, background: C.orange }} /><span style={{ fontSize: 11, color: C.textMuted }}>Drayage Platform</span></div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}><div style={{ width: 10, height: 10, borderRadius: 2, background: C.red }} /><span style={{ fontSize: 11, color: C.textMuted }}>D&D risk window</span></div>
        </div>
      </Card>
      <Card style={{ marginTop: 16 }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: C.text, marginBottom: 12 }}>MONEY FLOW: ONE CONTAINER, SHANGHAI → KENT, WA</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
          {[
            { svc: "Ocean Freight", cost: "$2K-$4.5K", to: "Carrier", c: C.steel },
            { svc: "Terminal Handling", cost: "$300-$500", to: "Terminal Op", c: C.teal },
            { svc: "Customs Brokerage", cost: "$150-$300", to: "Broker/FF", c: C.purple },
            { svc: "Drayage", cost: "$300-$800", to: "Trucker", c: C.orange },
            { svc: "Chassis Rental", cost: "$20-$40/day", to: "Pool", c: C.amber },
            { svc: "Warehouse Recv", cost: "$200-$500", to: "3PL", c: C.gold },
            { svc: "FF Coordination", cost: "$200-$600", to: "Forwarder", c: C.cyan },
            { svc: "D&D (if late)", cost: "$75-$300/day", to: "Carrier", c: C.red },
          ].map((f, i) => (
            <div key={i} style={{ padding: 10, background: C.elevated, borderRadius: 8, borderLeft: `3px solid ${f.c}` }}>
              <div style={{ fontSize: 11, color: C.textDim }}>{f.svc}</div>
              <div style={{ fontSize: 16, fontWeight: 800, color: f.c }}>{f.cost}</div>
              <div style={{ fontSize: 10, color: C.textDim }}>→ {f.to}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 12, padding: "12px 16px", background: `${C.green}10`, borderRadius: 8, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <span style={{ fontSize: 13, fontWeight: 700, color: C.green }}>Total: $3,200-$7,000 when smooth</span>
            <span style={{ fontSize: 12, color: C.textDim, marginLeft: 12 }}>+$500-$3K+ when not</span>
          </div>
          <div>
            <span style={{ fontSize: 12, color: C.textDim }}>Our fee: </span>
            <span style={{ fontSize: 13, fontWeight: 700, color: C.cyan }}>$3-$15/container</span>
          </div>
        </div>
      </Card>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════════════════
export default function App() {
  const [section, setSection] = useState("exec");

  const SECTIONS = { exec: ExecSection, market: MarketSection, gap: GapSection, matrix: MatrixSection, discovery: DiscoverySection, plan: PlanSection, ecosystem: EcosystemSection };
  const CurrentSection = SECTIONS[section];

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: C.bg, fontFamily: "'Inter', 'SF Pro Display', -apple-system, sans-serif", color: C.text }}>
      <div style={{ width: 240, flexShrink: 0, background: C.surface, borderRight: `1px solid ${C.border}`, padding: "20px 0", display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "0 20px 20px", borderBottom: `1px solid ${C.border}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: `linear-gradient(135deg, ${C.cyan}, ${C.purple})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Anchor size={18} color="#fff" />
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 800, color: C.text, letterSpacing: -0.3 }}>PORT AI</div>
              <div style={{ fontSize: 10, color: C.textDim, letterSpacing: 0.5 }}>STRATEGIC INTEL</div>
            </div>
          </div>
        </div>
        <div style={{ flex: 1, padding: "12px 10px" }}>
          {NAV.map(n => (
            <button key={n.id} onClick={() => setSection(n.id)} style={{
              width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", marginBottom: 2,
              background: section === n.id ? `${C.accent}18` : "transparent",
              border: "none", borderRadius: 8, cursor: "pointer", textAlign: "left",
              borderLeft: section === n.id ? `3px solid ${C.cyan}` : "3px solid transparent",
              transition: "all 0.15s",
            }}>
              <n.icon size={16} color={section === n.id ? C.cyan : C.textDim} />
              <span style={{ fontSize: 13, fontWeight: section === n.id ? 700 : 400, color: section === n.id ? C.text : C.textMuted }}>{n.label}</span>
            </button>
          ))}
        </div>
        <div style={{ padding: "12px 20px", borderTop: `1px solid ${C.border}` }}>
          <div style={{ fontSize: 10, color: C.textDim, lineHeight: 1.6 }}>
            NWSA Port Logistics<br />AI Intelligence Platform<br />February 2026
          </div>
        </div>
      </div>
      <div style={{ flex: 1, overflow: "auto", padding: "32px 40px" }}>
        <CurrentSection />
      </div>
    </div>
  );
}
