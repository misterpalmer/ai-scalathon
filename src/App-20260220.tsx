import { useState, useMemo, useCallback, useEffect, type CSSProperties, type ReactNode, type MouseEvent } from "react";

// ═══════════════════════════════════════════════════════════════════
// TYPE DEFINITIONS
// ═══════════════════════════════════════════════════════════════════

interface TableData {
  headers: string[];
  rows: string[][];
}

interface Subsection {
  title: string;
  content?: string;
  keyInsight?: string;
  table?: TableData;
}

interface ArchSection {
  id: string;
  title: string;
  icon: string;
  content: string;
  tags?: string[];
  table?: TableData;
  subsections?: Subsection[];
}

interface PatternAssignment {
  code: string;
  name: string;
  role: "primary" | "secondary" | "tertiary";
}

interface UnitEconomics {
  aiCost: string;
  value: string;
  roi: string;
}

interface TechStackLayer {
  layer: string;
  spec: string;
}

interface Idea {
  num: number;
  id: string;
  title: string;
  tagline: string;
  laborImpact: "safe" | "adjacent";
  laborNote: string;
  vcCategory: string;
  tam: string;
  revenue: string;
  margin: string;
  aiCostPct: string;
  unitEcon: UnitEconomics;
  patterns: PatternAssignment[];
  combo: string;
  comboRationale: string;
  agentFlow: string[];
  techStack: TechStackLayer[];
  moats: string[];
  pitch: string;
  source: string;
  tags: string[];
}

interface PatternMeta {
  name: string;
  color: string;
  short: string;
}

type AppMode = "arch" | "ideas";
type LaborFilter = "all" | "safe" | "adjacent";
type PatternFilter = "all" | "P1" | "P2" | "P4" | "P5";

// ═══════════════════════════════════════════════════════════════════
// ARCHITECTURE SECTIONS DATA
// ═══════════════════════════════════════════════════════════════════
const ARCH_SECTIONS: ArchSection[] = [
  {
    id: "overview", title: "Executive Overview", icon: "◈",
    content: `Frontier-quality AI is now a commodity input, not a differentiator. What differentiates a venture-scale AI startup in 2026 is the **data flywheel**, the **domain-specific workflow**, and the **go-to-market execution**—not the choice of foundation model.\n\nEvery AI architecture is a variation on a universal five-layer stack: Presentation → Orchestration → AI Layer → Data Layer → Feedback Loop. The differences are in what each layer contains, where AI creates leverage, and which layers compound your competitive advantage over time.`,
    tags: ["strategy", "overview", "moat", "flywheel"],
  },
  {
    id: "stack", title: "Universal Five-Layer Stack", icon: "⬡",
    content: "Before selecting a pattern, internalize these five layers. Every AI architecture you whiteboard, pitch, or build is a variation on this stack.",
    tags: ["architecture", "stack", "layers", "fundamentals"],
    table: {
      headers: ["Layer", "What Happens", "Key Insight"],
      rows: [
        ["1. PRESENTATION", "Interface: web dashboards, mobile apps, APIs, Slack bots, embedded widgets (Salesforce, Epic, SAP)", "A superior interface on the same AI creates more value than a superior model behind a poor interface"],
        ["2. ORCHESTRATION", "Logic: prompt templates, context assembly, model routing, multi-step pipelines, tool calling, agent workflows, confidence scoring, HITL escalation", "This is your proprietary intelligence and IP. What context to assemble, which model to call, when to escalate."],
        ["3. AI LAYER", "Foundation model APIs (Claude, GPT-5, Gemini) or self-hosted (Llama 4). Fine-tuned models. Embeddings.", "This layer is a commodity. Never build your moat here. API Phase 1 → Fine-tune Phase 2 → Self-host Phase 3."],
        ["4. DATA LAYER", "Vector DBs (Pinecone, Weaviate), relational (Postgres), document stores (S3), event streams (Kafka), caches (Redis)", "Data gravity is the strongest moat. Once operational data lives in your system, switching cost becomes prohibitive."],
        ["5. FEEDBACK LOOP", "User corrections, outcome tracking, A/B testing, eval pipelines, fine-tuning datasets, usage analytics", "This IS the moat. A pitch without a feedback loop is a pitch without defensibility."],
      ],
    },
  },
  {
    id: "providers", title: "Provider Landscape", icon: "◉",
    content: "Four major providers plus open-weight ecosystem. Pricing has dropped dramatically; frontier AI is accessible to startups at a fraction of prior costs.",
    tags: ["providers", "openai", "anthropic", "google", "meta", "llama", "pricing"],
    subsections: [
      { title: "OpenAI (GPT-5 Family)", content: "Market leader in developer adoption. Full spectrum nano → pro. Agents (Agent Builder, Agents SDK), coding (Codex), computer use, real-time audio/voice. Most mature production ecosystem.\n\n• Flagship: GPT-5.2 — $1.75/$14.00/MTok\n• Best Value: GPT-5-mini — $0.25/$2.00\n• Budget: GPT-5-nano — $0.05/$0.40\n• Reasoning: o3 ($2.00/$8.00), o4-mini ($1.10/$4.40)\n• Pro: GPT-5.2-pro — $21.00/$168.00" },
      { title: "Anthropic (Claude 4.5 Family)", content: "Safety-first, enterprise-grade. 66% cost reduction vs prior gen. Excels at coding, long-context, agentic workflows. Opus 4.6 (Feb 2026): 1M context, agent teams, compaction.\n\n• Most Capable: Opus 4.6/4.5 — $5.00/$25.00/MTok (1M ctx, 80.9% SWE-bench)\n• Production: Sonnet 4.5 — $3.00/$15.00\n• High-Volume: Haiku 4.5 — $1.00/$5.00" },
      { title: "Google (Gemini 3/2.5 Family)", content: "Unmatched multimodal breadth—native text, image, audio, video, code in single platform. Most generous free tier.\n\n• Frontier: Gemini 3 Pro — $2.00/$12.00 (preview, 1M ctx)\n• Reasoning: Gemini 2.5 Pro — $1.25/$10.00\n• Speed: Gemini 3 Flash — $0.50/$3.00\n• Budget: Flash-Lite — $0.10/$0.40" },
      { title: "Meta (Llama 4 — Open-Weight)", content: "Free to download/deploy. MoE architecture for efficiency.\n\n• Scout: 109B params, 17B active, 10M context, single H100\n• Maverick: 400B params, 17B active, ~$0.19–0.49/MTok self-hosted\n• Behemoth: 2T params, in training\n\nLimitation: license restricts >700M monthly users. No reasoning models yet. Requires infra expertise." },
    ],
  },
  {
    id: "pricing", title: "Pricing Comparison", icon: "◆",
    content: "Head-to-head pricing per million tokens, standard tier (February 2026).",
    tags: ["pricing", "cost", "tokens", "models", "comparison"],
    table: {
      headers: ["Model", "Input", "Output", "Context", "Batch", "Best For"],
      rows: [
        ["GPT-5.2", "$1.75", "$14.00", "200K+", "50% off", "Flagship tasks"],
        ["GPT-5-mini", "$0.25", "$2.00", "200K+", "50% off", "Production apps"],
        ["GPT-5-nano", "$0.05", "$0.40", "200K+", "50% off", "High-volume"],
        ["o3 (reasoning)", "$2.00", "$8.00", "200K", "50% off", "STEM / logic"],
        ["Claude Opus 4.5", "$5.00", "$25.00", "1M", "50% off", "Coding / agents"],
        ["Claude Sonnet 4.5", "$3.00", "$15.00", "1M", "50% off", "Balanced prod."],
        ["Claude Haiku 4.5", "$1.00", "$5.00", "1M", "50% off", "Fast / cheap"],
        ["Gemini 3 Pro", "$2.00", "$12.00", "1M", "50% off", "Multimodal"],
        ["Gemini 2.5 Pro", "$1.25", "$10.00", "1M", "50% off", "Coding / reason"],
        ["Gemini 2.5 Flash", "$0.15", "$0.60", "1M", "50% off", "Speed + value"],
        ["Llama 4 Maverick", "~$0.19*", "blended", "1M", "N/A", "Self-hosted"],
        ["Llama 4 Scout", "~$0.10*", "blended", "10M", "N/A", "Long-context"],
      ],
    },
  },
  {
    id: "buildbuy", title: "Build vs. Buy vs. Fine-Tune", icon: "⬢",
    content: "The decision framework used most often. Every technical architecture discussion comes back to this question.",
    tags: ["build", "buy", "fine-tune", "strategy", "decision"],
    table: {
      headers: ["Strategy", "When to Choose", "Economics", "Investor Story"],
      rows: [
        ["BUY (API)", "Product AI works with general-purpose models. Differentiation in workflow/UX/data. Need speed.", "Zero infra cost. GPT-5-mini: ~$23/month for 1K interactions/day.", "We validate PMF with APIs, then optimize costs as we scale."],
        ["FINE-TUNE", "Proprietary training data improves performance. Need consistent domain outputs. Regulated vertical.", "OpenAI: $25/MTok training, 1.5x base. Llama: free, GPU cost. Timeline: weeks.", "Proprietary data creates compounding advantage—unreplicable moat."],
        ["BUILD", "Almost never for startups. Only if business IS the model. $10M+ compute + world-class ML team.", "Self-hosting Llama: ~$2–4/hr per H100. Maverick: $5K–10K/month.", "Open-weight models + proprietary fine-tuning = ownership without $100M bill."],
      ],
    },
  },
  {
    id: "costopt", title: "Cost Optimization Levers", icon: "◇",
    content: "VCs will ask about unit economics. These are the levers you cite:",
    tags: ["cost", "optimization", "routing", "caching", "batch", "economics"],
    table: {
      headers: ["Lever", "How It Works", "Impact"],
      rows: [
        ["Model Routing", "Cheap model (nano, Flash-Lite, Haiku) for 70–80% of requests; premium for 20%.", "60–70% cost reduction"],
        ["Prompt Caching", "All providers: 90% savings on cached input tokens. Cache system prompts + ref docs.", "90% on repeated context"],
        ["Batch Processing", "50% discount across OpenAI, Anthropic, Google for 24hr turnaround.", "50% on async work"],
        ["Context Mgmt (RAG)", "Send targeted snippets, not full docs. Domain-aware chunking +30–50%.", "Major token reduction"],
        ["Output Optimization", "Output costs 4–8x more. Constrain max_tokens, JSON mode, concise prompts.", "4–8x savings on output"],
        ["Open-Weight Fallback", "At 10K+ daily calls, model break-even for self-hosting Llama.", "Variable; scale-dependent"],
      ],
    },
  },
  {
    id: "techstack", title: "Technology Stack Reference", icon: "⬟",
    tags: ["postgres", "pinecone", "weaviate", "redis", "kafka", "s3", "neo4j", "langgraph", "temporal"],
    content: "Select specific technologies for each layer based on your use case.",
    subsections: [
      { title: "Data Layer Technologies", table: { headers: ["Technology", "Data Type", "Query Pattern", "Scale", "When to Use"], rows: [
        ["Postgres", "Structured", "Relational", "Millions rows", "Customer records, configs, audit logs"],
        ["Pinecone", "Vector embeddings", "Similarity search", "Billions vectors", "RAG retrieval, semantic search"],
        ["Weaviate", "Vector + structured", "Hybrid search", "Millions objects", "Filtered vector search"],
        ["Redis", "Key-value / cache", "Point lookups", "Hot data", "Session state, inference caching"],
        ["InfluxDB / Timescale", "Time-series", "Aggregation", "Billions points", "IoT, metrics, telemetry"],
        ["S3 / GCS", "Binary objects", "Fetch by key", "Unlimited", "Document originals, media, artifacts"],
        ["Kafka / Redpanda", "Event streams", "Pub/sub, replay", "M events/sec", "Real-time event processing"],
        ["Neo4j", "Graph", "Traversal", "Millions nodes", "Supply chains, regulatory graphs"],
      ] } },
      { title: "Orchestration Frameworks", table: { headers: ["Framework", "Complexity", "Strengths", "Weaknesses", "Best For"], rows: [
        ["Custom Python", "Low–Med", "Full control", "Build retry/state", "Simple pipelines (<5 steps)"],
        ["LangGraph", "Medium", "Stateful graphs, cycles", "Learning curve", "Multi-step conditional agents"],
        ["OpenAI Agents SDK", "Medium", "Tool calling, handoffs", "OpenAI-centric", "Tool-heavy OpenAI agents"],
        ["Temporal / Inngest", "High", "Durable execution, replay", "Infra overhead", "Mission-critical, financial"],
        ["CrewAI / AutoGen", "Medium", "Multi-agent collab", "Unpredictable", "Research only (not prod)"],
      ] } },
    ],
  },
  {
    id: "routing", title: "Conditional Routing Logic", icon: "⟐",
    content: "Architecture decisions are not static. Real-time routing decisions apply across all six patterns.",
    tags: ["routing", "model", "quality", "escalation", "hitl", "confidence"],
    subsections: [
      { title: "Model Routing: Cost vs. Quality", keyInsight: "Route 80% cheap, 20% premium = difference between 40% margin (unfundable) and 90% margin (fundable).", table: { headers: ["IF (Condition)", "THEN (Route)"], rows: [
        ["Simple classification / triage (<50 tokens)", "Gemini Flash or GPT-5-mini ($0.15–$0.30/MTok). <500ms."],
        ["Structured extraction from known doc types", "Haiku 4.5 ($0.80/MTok). Pre-built schemas. Validate."],
        ["Multi-step reasoning or ambiguous judgment", "Sonnet 4.5 ($3/MTok). Domain examples. Confidence threshold."],
        ["Mid-tier confidence < 0.85", "Escalate to Opus 4.5 ($15/MTok). Still <0.85 → human review."],
        ["Customer-facing output", "Sonnet minimum. Quality ≠ cost compromise."],
        ["Cache hit (identical/near-identical)", "Return cached. Zero AI cost. 15–40% hit rate typical."],
        ["Volume >100K/day for single task type", "Evaluate self-hosting Llama 4. Break-even: 50K–200K/day."],
        ["User requests explanation / audit trail", "Reasoning model (o3/Opus). Chain-of-thought. Store trace."],
      ] } },
      { title: "Output Validation: Quality Gates", table: { headers: ["IF (Condition)", "THEN (Action)"], rows: [
        ["Triggers financial transaction", "Require human approval. No autonomous financial actions."],
        ["Classification confidence > 0.95", "Auto-approve. Log for periodic audit (5% weekly sample)."],
        ["Confidence 0.80–0.95", "Lightweight human review queue. AI rec + confidence displayed."],
        ["Confidence < 0.80", "Expert review. Reasoning trace + top-3 alternatives."],
        ["Contradicts prior output for same entity", "Flag conflict. Both outputs shown. Human resolution required."],
        ["Numerical values", "Deterministic: range checks, cross-reference, format validation."],
        ["Regulatory/compliance-critical", "Two-model verification. Disagreement → human review."],
        ["Customer-facing document", "Formatting, tone, accuracy pipeline. Brand/style auto-applied."],
      ] } },
      { title: "Human-in-the-Loop Escalation", table: { headers: ["IF (Condition)", "THEN (Action)"], rows: [
        ["Zero-shot scenario (never seen this input)", "Route to human w/ AI best-guess. Decision → training data."],
        ["Customer flagged prior AI decision wrong", "All decisions for customer → human review for 30 days."],
        ["Monetary value exceeds threshold", "Human approval. Threshold starts $500, rises with reliability."],
        ["Two consecutive outputs disagree", "Flag unstable. Human review. Investigate data/model uncertainty."],
        ["Override rate > 15% for decision type", "Trigger model review. Retrain or add business rules."],
        ["Regulatory audit pending", "All audit-scope outputs → human-verified mode."],
      ] } },
    ],
  },
  {
    id: "matrix", title: "Attribute Decision Matrix", icon: "⊞",
    content: "Score your startup 1–5 on each attribute before committing to a pattern. Any attribute scoring 4–5 is a hard constraint.",
    tags: ["scoring", "matrix", "attributes", "decision", "latency", "regulatory", "security"],
    table: {
      headers: ["Attribute", "Score 1 (Low)", "Score 3 (Medium)", "Score 5 (High)", "Arch Implication"],
      rows: [
        ["Data Volume/Cust", "<100 docs/mo", "1K–10K docs/mo", ">100K docs/mo", "High → batch, async, self-host"],
        ["Latency Sensitivity", "Hours OK", "Minutes OK", "Sub-second", "High → caching, edge, distillation"],
        ["Decision Consequence", "Informational", "Workflow impact", "Financial/legal", "High → HITL, dual-model, audit"],
        ["Regulatory Exposure", "None", "Industry-specific", "Govt/financial", "High → on-prem, SOC 2, HIPAA"],
        ["Integration Depth", "Standalone", "2–3 systems", "Deep ERP/TMS", "High → API-first, webhooks, MCP"],
        ["User Sophistication", "Consumer", "Business user", "Domain expert", "High → configurable, transparent AI"],
        ["Data Sensitivity", "Public", "Biz confidential", "PII/PHI/financial", "High → masking, encryption, VPC"],
        ["Multi-tenancy", "Single-tenant", "Shared infra", "Strict isolation", "High → scoped indices, per-cust keys"],
      ],
    },
  },
  {
    id: "patterns", title: "Six Architecture Patterns", icon: "⬣",
    content: "Each pattern includes recognition criteria, five-stage data flow, routing logic, and unit economics.",
    tags: ["patterns", "b2b", "marketplace", "consumer", "agent", "data intelligence", "api", "saas"],
    subsections: [
      { title: "P1: B2B Vertical SaaS", content: "\"AI-powered [function] for [industry]\" — Most fundable pattern 2025–2026.\n\n**USE WHEN:** Domain experts spend 40%+ time on repetitive analysis; output is structured/actionable (score, redline, classification, checklist); industry knowledge barriers exist; customers pay $100K+ salaries for the work AI augments.\n\n**Data Flow:** Domain Documents → Ingest & Index (domain-aware chunking, 30–50% better than fixed) → RAG + LLM Analysis (prompt template library = your IP) → Structured Output (never a chatbot—scores, redlines, checklists) → Expert Feedback (correction data = most valuable asset)\n\n**Unit Economics:** AI cost $0.02–$0.50/analysis. SaaS $200–$2K/seat/month. Replaces $100K–$200K analyst labor. Margin 85–95%. AI cost <5% revenue." },
      { title: "P2: AI-Powered Marketplace", content: "\"Intelligent matching for [supply] and [demand]\" — AI replaces manual search.\n\n**USE WHEN:** Fragmented supply meets complex demand; matching is manual/imprecise; quality evident after transaction; network effects create winner-take-most.\n\n**Unit Economics:** AI cost $0.001–$0.01/match. Revenue 10–20% take rate or $50–$500/month. Margin 70–85%. AI cost <1% revenue. Liquidity ratio target >15–20%." },
      { title: "P3: AI-Native Consumer App", content: "\"An AI that [does something] better than they can themselves.\"\n\n**USE WHEN:** End user is individual consumer; personalization is core differentiator; daily engagement; 1M+ potential users for 3–8% freemium conversion.\n\n**Key Insight:** Model routing is existential. Route 80% to cheapest adequate model. At $15/month sub + $2/month AI cost, need 100K+ paid users for venture-scale." },
      { title: "P4: Workflow Agent", content: "\"AI that does the work, not just analyzes it\" — The 2026 frontier.\n\n**USE WHEN:** 5+ manual steps across 2+ systems; event-triggered; 80% predictable patterns; value = 'work without human touching it'.\n\n**Data Flow:** Trigger Event (durable queue) → Plan & Decompose (reasoning model; cache plans after 10+ successes for 80–90% cost reduction) → Execute Steps (tool calls w/ retry + fallback; agent reliability = weakest tool) → Verify & Deliver → Learn & Adapt (escalation rate ↓ monotonically)\n\n**Unit Economics:** Routine $0.05–$0.50/task. Complex $1–$5. Price $5–$50/task or $500–$5K/month. Margin 70–90%." },
      { title: "P5: Data Intelligence Platform", content: "\"Turn your data into decisions\" — Raw data → actionable insights.\n\n**USE WHEN:** Data in 3+ systems with no unified view; analysis requires data team (days/weeks); users want NL questions not SQL.\n\n**Key Insight:** Proactive alerting ('Your largest customer's orders dropped 40%') justifies 10x more revenue than reactive querying." },
      { title: "P6: Specialized AI API", content: "\"The Stripe of [AI capability]\" — Horizontal capability others build on.\n\n**USE WHEN:** Multiple industries need same AI capability; 5–10x better or cheaper vs. foundation APIs.\n\n**Unit Economics:** Cost $0.001–$0.05/call. Price $0.01–$0.50 (5–10x markup). Margin 60–80%. NRR >120%." },
    ],
  },
  {
    id: "combinations", title: "Pattern Combinations", icon: "⊕",
    content: "Most successful AI startups combine 2–3 patterns for compound defensibility.",
    tags: ["combinations", "compound", "phased", "anti-patterns"],
    subsections: [
      { title: "Strong Combinations", content: "**P1 + P4 (Analyze Then Act):** P1 months 1–6 → Identify top actions → Agent for those actions → Full autonomous pipeline 18+ months. Moat: 18 months of analysis + execution data.\n\n**P1 + P5 (Deep + Broad):** P1 for doc type → Build data connectors → Cross-reference compound insights → Proactive alerting. Neither doc AI nor BI tool alone can compete.\n\n**P4 + P5 (See & Act):** P5 first (visibility) → Identify common alerts → Build agent workflows → Closed-loop operations." },
      { title: "Anti-Patterns", content: "**P3 + P6 (Consumer + API):** Splits focus, confuses positioning.\n**P2 + P3 (Marketplace + Consumer):** Conflicting growth motions.\n**Any + 'build a foundation model':** $100M+ endeavor." },
    ],
  },
  {
    id: "decision-tree", title: "Pattern Selection Tree", icon: "⟁",
    content: "Identify the right pattern in under 60 seconds:",
    tags: ["decision", "selection", "tree", "quick"],
    table: { headers: ["IF your customer / product...", "THEN use..."], rows: [
      ["Customer is an individual consumer", "Pattern 3: Consumer App"],
      ["Customer is a developer integrating AI", "Pattern 6: API Platform"],
      ["Product connects buyers and sellers", "Pattern 2: Marketplace"],
      ["Product analyzes domain-specific documents", "Pattern 1: B2B Vertical SaaS"],
      ["Product executes multi-step processes", "Pattern 4: Agent"],
      ["Product aggregates data for decision-makers", "Pattern 5: Data Intelligence"],
      ["Analyzes docs AND acts on results", "Combine P1 + P4"],
      ["Monitors data AND responds to anomalies", "Combine P4 + P5"],
      ["Not sure which fits", "Default P1: Most fundable, most proven"],
    ] },
  },
  {
    id: "roadmap", title: "Strategic Roadmap", icon: "▸",
    content: "Default three-phase approach that wins pitches:",
    tags: ["roadmap", "phases", "mvp", "growth", "scale"],
    table: { headers: ["Phase", "Actions", "AI Budget"], rows: [
      ["Phase 1: MVP (0–6 mo)", "API-first with mid-tier (GPT-5-mini, Sonnet 4.5, Gemini 2.5 Flash). Validate PMF.", "<$500/month"],
      ["Phase 2: Growth (6–18 mo)", "Add model routing + caching + batch. Begin collecting proprietary training data.", "$2K–$10K/month"],
      ["Phase 3: Scale (18+ mo)", "Fine-tune on proprietary data. Evaluate self-hosting. Internal eval pipelines.", "Declining % of rev"],
    ] },
  },
  {
    id: "emerging", title: "Emerging Capabilities", icon: "✦",
    content: "Cutting-edge features to weave into technical narrative:",
    tags: ["agents", "computer use", "voice", "multimodal", "thinking", "context", "mcp"],
    table: { headers: ["Capability", "Details"], rows: [
      ["AI Agents", "All 4 providers: OpenAI (Agent Builder/SDK), Anthropic (computer use, Cowork), Google (agentic Gemini), Llama 4."],
      ["Computer Use", "Models operate GUIs. OpenAI CUA + Anthropic computer use. Massive workflow automation."],
      ["Real-Time Voice", "OpenAI Realtime API + Google Live API. Sub-second voice. Support, sales, accessibility."],
      ["Native Multimodality", "Gemini + Llama 4: text, image, video in single pass."],
      ["Extended Thinking", "Claude extended thinking, o-series, Gemini Deep Think."],
      ["1M+ Token Context", "Claude 4.5, Gemini 2.5/3, Llama Scout (10M). Whole-codebase analysis."],
      ["MCP", "Anthropic's open standard: AI ↔ external tools/data. Growing ecosystem."],
    ] },
  },
  {
    id: "whiteboard", title: "60-Second Whiteboard Guide", icon: "□",
    content: "**Draw five boxes top to bottom:**\n\n**Box 1 — INPUT:** What data enters? (documents, queries, events, profiles)\n**Box 2 — CONTEXT:** What gets assembled? (RAG retrieval, user history, business rules)\n**Box 3 — AI:** What model + why? Name the model AND cost ('Sonnet 4.5 at $3/MTok')\n**Box 4 — OUTPUT:** What structured value? Not 'chat' — score, decision, document, action, alert\n**Box 5 — FLYWHEEL:** What feeds back? Corrections, outcomes, engagement. This = moat.\n\n**Credibility Killers:** Starting with model not problem. Saying 'we'll use GPT' without tier/cost. Chatbot interface as output. No feedback loop. Over-architecting (>7 boxes).",
    tags: ["whiteboard", "pitch", "presentation", "credibility"],
  },
  {
    id: "vc", title: "VC Talking Points", icon: "◎",
    content: "Crisp answers for questions VCs and teammates will ask:",
    tags: ["vc", "investor", "pitch", "questions", "moat", "hallucination"],
    table: { headers: ["Question", "Response Framework"], rows: [
      ["\"Can't someone copy this with ChatGPT?\"", "Value isn't in the model call—it's in data flywheel, domain workflow, integrations, network effects."],
      ["\"AI costs at scale?\"", "Walk model routing strategy. Show $0.05/MTok vs $25/MTok awareness. Per-customer-per-month estimate."],
      ["\"Better model comes out?\"", "Architecture is model-agnostic. Abstract LLM layer, swap in days. Price drops benefit us."],
      ["\"Hallucinations?\"", "Acknowledge directly. RAG w/ authoritative sources, HITL for high-stakes, confidence scoring, domain eval suites."],
      ["\"Why not Llama for free?\"", "On roadmap. APIs for speed-to-market. Migrate at [X] daily reqs. Low switching—architect for portability."],
    ] },
  },
];

// ═══════════════════════════════════════════════════════════════════
// IDEAS DATA
// ═══════════════════════════════════════════════════════════════════
const IDEAS: Idea[] = [
  { num: 1, id: "drayage", title: "AI-Powered Drayage Orchestration Platform", tagline: "The operating system for container movement between port and warehouse", laborImpact: "adjacent", laborNote: "Interfaces with terminal gate operations and appointment systems adjacent to ILWU-represented work. Terminal operator adoption may require labor relations review.", vcCategory: "AI Agent + Vertical SaaS", tam: "$12B US drayage", revenue: "$5–15/container + $500–$2K/mo analytics", margin: "85–90%", aiCostPct: "<3%", unitEcon: { aiCost: "$0.02–$0.05/decision", value: "$50–$500/container avoided D&D", roi: "10–50x" },
    patterns: [{ code: "P4", name: "Workflow Agent", role: "primary" }, { code: "P5", name: "Data Intelligence", role: "secondary" }],
    combo: "P4 + P5: See Everything, Act on Anything", comboRationale: "Event-triggered multi-step automation (P4) layered on aggregated real-time data from terminal, vessel, and warehouse systems (P5). Classic closed-loop operations.",
    agentFlow: ["Container Availability", "AI Priority Engine", "Appointment Booking", "Route & Dispatch", "Return Optimization"],
    techStack: [
      { layer: "Presentation", spec: "Mobile-first dispatcher dashboard + driver app. Real-time SMS/push alerts. Slack/email for importers and 3PLs." },
      { layer: "Orchestration", spec: "Multi-system ingestion (terminal TOS, eModal, carrier portals, CBP). Agent loop: monitor → prioritize → recommend/execute → verify." },
      { layer: "AI Layer", spec: "GPT-5-mini or Sonnet 4.5 for NL interface. Time-series forecasting for vessel ETA and gate congestion. Optimization model for truck-container matching." },
      { layer: "Data Layer", spec: "AIS vessel tracking, terminal APIs, appointment systems (Kafka). Historical dwell/turn/fee DBs (Postgres). Warehouse capacity. Redis cache." },
      { layer: "Feedback Loop", spec: "Actual vs. predicted gate times and dwell. Dispatcher overrides train model. Fee savings tracked per customer." }
    ],
    moats: ["Integration depth (months)", "Data flywheel (gate/fee history)", "Network effect (truckers)", "Regulatory encoding (FMC/OSRA)", "Local NWSA knowledge"],
    pitch: "$12B market, $7B in D&D fees every 3 years. AI orchestrates vessel-to-return. $10/container, 85% margins, <$0.05 AI cost per decision.",
    source: "Vol 1", tags: ["drayage", "logistics", "agent", "trucking", "terminal", "dispatch"] },
  { num: 2, id: "tariff", title: "AI Trade Compliance & Tariff Intelligence", tagline: "The Bloomberg Terminal for import/export compliance", laborImpact: "safe", laborNote: "", vcCategory: "Vertical AI SaaS + Data Intelligence", tam: "$8B trade compliance", revenue: "$1K–$10K/mo SaaS + $2–5/classification", margin: "85–92%", aiCostPct: "<5%", unitEcon: { aiCost: "$0.05–$0.20/classification", value: "$10K–$500K/yr avoided penalties", roi: "20x+" },
    patterns: [{ code: "P1", name: "B2B Vertical SaaS", role: "primary" }, { code: "P5", name: "Data Intelligence", role: "secondary" }],
    combo: "P1 + P5: Deep Analysis + Broad Visibility", comboRationale: "Domain-specific document analysis of tariff schedules and CBP rulings (P1) with broad aggregation across regulatory sources and trade signals (P5).",
    agentFlow: ["Product & Shipment Data", "AI Classify & Validate", "Tariff Calculation", "Compliance Alerts", "Audit & Duty Recovery"],
    techStack: [
      { layer: "Presentation", spec: "Web dashboard with shipment-level tariff visibility. Real-time alerting. TMS/ERP API. Mobile for field brokers." },
      { layer: "Orchestration", spec: "Multi-step classification: product data → embedding match → LLM analysis → confidence scoring → human review routing." },
      { layer: "AI Layer", spec: "Fine-tuned model on CBP rulings (100K+). GPT-5/Sonnet for regulatory NLP. Embeddings for semantic tariff search." },
      { layer: "Data Layer", spec: "Harmonized Tariff Schedule (Postgres, daily). CBP rulings. Federal Register/USTR feeds. FTA origin matrices. Pinecone for search." },
      { layer: "Feedback Loop", spec: "Broker-validated classifications train model. CBP exam outcomes improve risk scoring. Drawback claim results validate optimization." }
    ],
    moats: ["Regulatory data moat (CBP+USTR+FTA)", "Classification accuracy flywheel", "Compliance history lock-in", "Expert encoding (18mo training)", "Audit trail dependency"],
    pitch: "145% tariffs, weekly changes, 10K+ categories. AI classifies 95%+ accuracy, monitors policy, calculates landed cost. $5K/mo, 90% margins.",
    source: "Vol 1", tags: ["tariff", "compliance", "trade", "customs", "HS codes", "CBP"] },
  { num: 3, id: "enviro", title: "Port Environmental Compliance & Emissions Intel", tagline: "AI compliance officer for ports racing toward net-zero", laborImpact: "adjacent", laborNote: "Monitors terminal operations (vessel hoteling, crane energy, truck idle times, shore power) where ILWU members work. Operational changes could affect conditions under ILWU agreements.", vcCategory: "Vertical AI SaaS + AI Agent", tam: "$5B enviro compliance", revenue: "$10K–$50K/mo per port + per-report fee", margin: "80–90%", aiCostPct: "<5%", unitEcon: { aiCost: "$0.50–$2.00/report", value: "Avoid $100K–$1M+ fines, replace 2–3 FTE", roi: "5–20x" },
    patterns: [{ code: "P1", name: "B2B Vertical SaaS", role: "primary" }, { code: "P4", name: "Workflow Agent", role: "secondary" }],
    combo: "P1 + P4: Analyze, Then Act", comboRationale: "Deep regulatory analysis (P1) extended into autonomous report generation, filing, and predictive alerting (P4). Build trust with analysis first, automate actions second.",
    agentFlow: ["IoT Sensor & Equipment Data", "Continuous Monitor & Anomaly Detect", "Regulatory Mapping Engine", "Automated Reports & Alerts", "Net-Zero Pathway Optimizer"],
    techStack: [
      { layer: "Presentation", spec: "Real-time environmental dashboard with drill-down by terminal, equipment class, emission source. Compliance calendar. Board-ready reports." },
      { layer: "Orchestration", spec: "IoT data ingestion pipeline. Anomaly detection + threshold alerts. Report generation agent. Net-zero scenario modeling engine." },
      { layer: "AI Layer", spec: "Time-series forecasting for emissions. NLP for regulatory text parsing and change detection. GPT-5-mini for report narrative. Optimization for net-zero pathway." },
      { layer: "Data Layer", spec: "IoT time-series (InfluxDB/TimescaleDB). Equipment asset registry. Regulatory graph (Neo4j). Historical compliance. GHG emissions factors. S3." },
      { layer: "Feedback Loop", spec: "Actual vs. predicted emissions. Agency feedback on filings. Equipment performance validates electrification ROI models." }
    ],
    moats: ["Regulatory knowledge graph (12–18mo)", "Historical compliance data", "Sensor integration depth", "Government procurement stickiness", "Domain expertise encoding"],
    pitch: "Tacoma committed net-zero by 2040, tracks with spreadsheets. Violations $100K+. AI monitors, predicts, auto-files. $25K/mo, 85% margins, 360+ US ports.",
    source: "Vol 1", tags: ["environmental", "emissions", "compliance", "net-zero", "IoT", "regulatory"] },
  { num: 4, id: "capex", title: "AI Capital Project Controls & Construction Intel", tagline: "Digital control tower for port infrastructure", laborImpact: "safe", laborNote: "", vcCategory: "Vertical AI SaaS + AI Agent", tam: "$15B construction PM software", revenue: "$15K–$75K/mo per port + $5K–$25K/project", margin: "85–92%", aiCostPct: "<3%", unitEcon: { aiCost: "$1–$5/analysis cycle", value: "5% prevented overrun on $54M = $810K", roi: "15–30x" },
    patterns: [{ code: "P1", name: "B2B Vertical SaaS", role: "primary" }, { code: "P4", name: "Workflow Agent", role: "secondary" }],
    combo: "P1 + P4: Analyze, Then Act", comboRationale: "Deep project document analysis (P1) extended into autonomous corrective actions, federal compliance reporting, and variance alerting (P4).",
    agentFlow: ["Project Data Ingestion", "AI Health Scoring & Prediction", "Risk & Variance Alerts", "Corrective Action Recommender", "Compliance Report Generator"],
    techStack: [
      { layer: "Presentation", spec: "Executive dashboard with portfolio health scores. Commissioner-ready visualizations. Mobile for field PMs. Automated reports." },
      { layer: "Orchestration", spec: "Multi-source ingestion (Primavera P6, MS Project, ERP, email parsing, permit portals). Earned value analysis. Change order analyzer." },
      { layer: "AI Layer", spec: "Time-series for cost/schedule forecasting. NLP for contractor doc classification and risk extraction. LLM for compliance reports. Anomaly detection." },
      { layer: "Data Layer", spec: "Unified project model (schedule ↔ cost codes ↔ contracts ↔ permits ↔ risks). Historical benchmarks. Federal/state regulatory KB (Postgres + S3)." },
      { layer: "Feedback Loop", spec: "Actual outcomes vs. predictions. PM acceptance/rejection trains recommendations. Commissioner feedback improves reports." }
    ],
    moats: ["Historical project benchmarks", "Multi-system integration depth", "Federal compliance encoding (NEPA, Davis-Bacon)", "Government procurement stickiness", "Port-specific constraints"],
    pitch: "US ports: $10B+ capital/yr, 92% fail on time/budget. Tacoma has $200M+ active. AI predicts overruns, generates compliance reports. $50K/mo, 88% margins.",
    source: "Non-Labor", tags: ["construction", "capital", "infrastructure", "project controls", "federal", "NEPA"] },
  { num: 5, id: "realestate", title: "Port Industrial Real Estate & Tenant Intel", tagline: "AI-native asset manager for port-owned industrial property", laborImpact: "safe", laborNote: "", vcCategory: "AI-Native Enterprise + Vertical SaaS", tam: "$22B CRE tech", revenue: "$5K–$30K/mo SaaS + tenant matching fee", margin: "88–93%", aiCostPct: "<3%", unitEcon: { aiCost: "$0.10–$0.50/match", value: "Fill parcel 6mo faster = $500K–$2M", roi: "25–100x" },
    patterns: [{ code: "P5", name: "Data Intelligence", role: "primary" }, { code: "P2", name: "Marketplace", role: "secondary" }],
    combo: "P5 + P2: Intelligence-Driven Matching", comboRationale: "Aggregates trade flows, cargo volumes, regional economics (P5) then connects properties with optimal tenants through intelligent matching (P2). Unique cross-reference of trade data with real estate.",
    agentFlow: ["Property & Market Data", "Tenant Matching Engine", "Lease Optimization Model", "Economic Impact Quantifier", "FTZ Activation Agent"],
    techStack: [
      { layer: "Presentation", spec: "Interactive property portfolio with map. Commission-ready economic impact reports. Tenant pipeline. FTZ opportunity explorer." },
      { layer: "Orchestration", spec: "Property-tenant matching pipeline. Lease optimization with scenario analysis. Economic impact engine. FTZ eligibility screening. Tenant health monitor." },
      { layer: "AI Layer", spec: "Recommendation model trained on lease outcomes. NLP for market research, tenant financials, news. Forecasting for rates/demand. LLM for reports and FTZ apps." },
      { layer: "Data Layer", spec: "Property attributes. Regional market data (CoStar, Crexi). Cargo/trade lane data (NWSA). Business financials (SEC, D&B). FTZ regs (Postgres + Pinecone)." },
      { layer: "Feedback Loop", spec: "Lease outcomes improve pricing model. Tenant performance validates matching. Economic impact actuals refine multipliers." }
    ],
    moats: ["Property + trade data integration (unique)", "Calibrated economic models per port", "FTZ regulatory expertise", "Portfolio history lock-in", "Government buyer stickiness"],
    pitch: "Tacoma: 2,300 acres, FTZ #86 massively underutilized. Platform connects property to trade flow intelligence. One parcel 6mo faster = $500K+. $20K/mo, 90% margins.",
    source: "Non-Labor", tags: ["real estate", "proptech", "FTZ", "tenant", "industrial", "lease"] },
  { num: 6, id: "grants", title: "AI Grant & Federal Funding Optimization Agent", tagline: "Capturing more federal dollars with less administrative burden", laborImpact: "safe", laborNote: "", vcCategory: "AI Agent + Government Vertical", tam: "$8B+ grant mgmt", revenue: "$3K–$20K/mo SaaS + 1–3% of grants", margin: "85–92%", aiCostPct: "<3%", unitEcon: { aiCost: "$5–$25/application draft", value: "One $5M grant = $50K–$150K fees", roi: "10–100x" },
    patterns: [{ code: "P4", name: "Workflow Agent", role: "primary" }, { code: "P1", name: "B2B Vertical SaaS", role: "secondary" }],
    combo: "P4 + P1: Full Lifecycle Agent + Deep Domain", comboRationale: "Deep analysis of NOFOs and federal methodologies (P1) extended into autonomous grant discovery, application drafting, BCA modeling, and post-award compliance (P4).",
    agentFlow: ["Funding Opportunity Monitor", "AI Eligibility Matcher", "Application Drafting Engine", "BCA Model Builder", "Post-Award Compliance Agent"],
    techStack: [
      { layer: "Presentation", spec: "Grant pipeline with fit scores and deadlines. Application workspace with NOFO outline. BCA model with scenario toggles. Compliance calendar." },
      { layer: "Orchestration", spec: "Multi-source monitoring (daily Grants.gov/SAM.gov scans). Eligibility matching. Application assembly workflow. Post-award tracking + report gen." },
      { layer: "AI Layer", spec: "NLP for NOFO parsing and criteria extraction. RAG over prior applications and strategic plan. BCA model (USDOT methodology) + LLM narratives." },
      { layer: "Data Layer", spec: "Federal opportunities DB (daily). Port capital plan. Prior application archive. BCA methodology parameters. Compliance KB (Postgres + Pinecone)." },
      { layer: "Feedback Loop", spec: "Award outcomes train eligibility matcher. Reviewer feedback improves quality. Audit findings improve compliance. BCA accuracy improves post-project." }
    ],
    moats: ["Prior application archive (what wins)", "Federal methodology encoding", "Institutional knowledge capture", "Success-based fee alignment", "Compliance lock-in (mid-grant)"],
    pitch: "Federal grants >$100B/yr. Ports leave billions on table — apps take 200–500 hours. AI monitors, drafts including BCAs, automates compliance. $10K/mo + 2% of grants.",
    source: "Non-Labor", tags: ["grants", "federal", "government", "IIJA", "BCA", "compliance"] },
  { num: 7, id: "forwarder", title: "AI Freight Forwarder Operations Agent", tagline: "5-person quoting desk → 50-person desk — without hiring", laborImpact: "safe", laborNote: "", vcCategory: "AI Agent + Vertical SaaS", tam: "$200B+ freight forwarding", revenue: "$500–$3K/mo SaaS + $2–5/shipment", margin: "85–90%", aiCostPct: "<5%", unitEcon: { aiCost: "$0.10–$0.50/quote", value: "Replace 1–3 FTE, quote 45min → <5min", roi: "10–30x" },
    patterns: [{ code: "P4", name: "Workflow Agent", role: "primary" }, { code: "P1", name: "B2B Vertical SaaS", role: "secondary" }],
    combo: "P4 + P1: Full Lifecycle Agent + Domain Docs", comboRationale: "Document analysis of freight docs, rates, invoices (P1) extended into autonomous quote generation, booking, compliance docs, and invoice reconciliation (P4).",
    agentFlow: ["Inbound Request", "AI Rate Engine", "Quote Assembly", "Booking & Docs", "Invoice Recon"],
    techStack: [
      { layer: "Presentation", spec: "Operator dashboard: queue, quote pipeline, margin tracker. Customer self-service portal. Email integration (reads/sends from forwarder's domain)." },
      { layer: "Orchestration", spec: "Multi-step: RFQ parsing → rate lookup → margin calc → quote gen → booking → doc gen → invoice matching. Configurable automation per step." },
      { layer: "AI Layer", spec: "Sonnet 4.5 for email/doc understanding. Fine-tuned OCR for freight docs (BOLs, invoices, packing lists). Pricing model on quote-to-book conversion." },
      { layer: "Data Layer", spec: "Carrier rate DBs (contracted + spot). Customer pricing agreements. Shipment/margin history. Doc templates. Invoice archive (Postgres + Redis)." },
      { layer: "Feedback Loop", spec: "Quote outcome (won/lost/no-response) trains pricing. Operator overrides improve parsing. Invoice dispute outcomes refine anomaly detection." }
    ],
    moats: ["Customer-specific pricing + lane history", "Email thread context (non-exportable)", "Invoice dispute pattern DB", "Carrier rate integration depth", "Quote-to-book conversion model"],
    pitch: "$200B industry, 20% of time on docs, 85% of quotes never convert. AI quotes in minutes, catches 40% invoice discrepancies. $1.5K/mo, 88% margins.",
    source: "Vol 2", tags: ["freight", "forwarder", "quoting", "email", "invoice", "back-office"] },
  { num: 8, id: "claims", title: "AI Cargo Claims & Risk Intelligence Platform", tagline: "Turning $50B in annual cargo losses into competitive advantage", laborImpact: "safe", laborNote: "", vcCategory: "Vertical AI SaaS + Insurtech", tam: "$50B+ cargo losses", revenue: "Shipper $1K–$5K/mo; Insurer $5K–$25K/mo + per-claim", margin: "85–92%", aiCostPct: "<4%", unitEcon: { aiCost: "$0.50–$2.00/claim", value: "30–50% faster resolution, 15–25% higher recovery", roi: "10–50x" },
    patterns: [{ code: "P1", name: "B2B Vertical SaaS", role: "primary" }, { code: "P5", name: "Data Intelligence", role: "secondary" }, { code: "P2", name: "Marketplace", role: "tertiary" }],
    combo: "P1 + P5 + P2: Deep Analysis + Risk Intel + Multi-Party Network", comboRationale: "Deep claims/damage analysis (P1) + broad risk intelligence across carriers/routes/terminals (P5) + multi-party network effects (shipper+insurer+carrier) creating marketplace dynamics (P2).",
    agentFlow: ["Damage Detection", "AI Claim Builder", "Liability Analysis", "Settlement Engine", "Risk Prevention"],
    techStack: [
      { layer: "Presentation", spec: "Claims dashboard (shipper/insurer/logistics views). Mobile for delivery-point photo capture and damage documentation." },
      { layer: "Orchestration", spec: "Claims workflow: intake → doc assembly → liability routing → valuation → submission → negotiation → settlement tracking." },
      { layer: "AI Layer", spec: "Computer vision for damage classification. LLM for doc extraction and claim narrative. ML for liability attribution (multi-modal). Fraud detection." },
      { layer: "Data Layer", spec: "Claims DB with carrier/route/terminal/cargo dimensions (Postgres). IoT sensors (InfluxDB). AIS tracking. Historical settlements. Pinecone for similar-claim retrieval." },
      { layer: "Feedback Loop", spec: "Every claim outcome trains settlement prediction. Photo-damage model improves with adjuster validation. Prevention recs validated by reduced claims." }
    ],
    moats: ["Claims outcome database (years)", "Multi-party network effect", "Computer vision improving per photo", "Risk profiles as reference data", "Regulatory complexity (COGSA, Carmack, Montreal)"],
    pitch: "$50B annual losses. IoT + vision detect damage, auto-build claims with liability analysis. $3K/mo + $35/claim, 90% margins. Database = unreplicable moat.",
    source: "Vol 2", tags: ["claims", "cargo", "insurance", "computer vision", "IoT", "risk"] },
  { num: 9, id: "tradefinance", title: "AI Trade Finance & Working Capital Intelligence", tagline: "Closing the $2.5T finance gap with shipment data as credit signal", laborImpact: "safe", laborNote: "", vcCategory: "Embedded Finance + Vertical AI", tam: "$2.5T finance gap", revenue: "0.5–1.5% facilitated volume + $500–$2K/mo SaaS", margin: "75–85%", aiCostPct: "<3%", unitEcon: { aiCost: "$1–$5/assessment", value: "Access $100K–$5M capital previously unavailable", roi: "20–100x" },
    patterns: [{ code: "P2", name: "Marketplace", role: "primary" }, { code: "P5", name: "Data Intelligence", role: "secondary" }],
    combo: "P2 + P5: Intelligence-Driven Capital Matching", comboRationale: "Aggregates trade performance into proprietary credit intelligence (P5) then connects importers with capital providers through intelligent matching (P2). Trade signals invisible to traditional banks.",
    agentFlow: ["Trade Data Ingest", "AI Underwriting", "Capital Matching", "Shipment Collateral", "Repayment Tracking"],
    techStack: [
      { layer: "Presentation", spec: "Importer dashboard: cash flow, financing options, status. Lender dashboard: deal pipeline, risk, performance. Embedded TMS/ERP widgets." },
      { layer: "Orchestration", spec: "KYC/AML automation. Credit pipeline: ingest → scoring → matching → offer → acceptance → disbursement → repayment monitoring." },
      { layer: "AI Layer", spec: "Proprietary trade credit scoring on shipment performance. NLP for trade doc verification. Cash flow forecasting. Fraud detection via trade patterns." },
      { layer: "Data Layer", spec: "Shipment history (Postgres). Customs compliance. Supplier/buyer graphs (Neo4j). Financial time-series. AIS container tracking. Redis for real-time." },
      { layer: "Feedback Loop", spec: "Every funded deal + repayment trains credit model. Default patterns improve early warning. Lender feedback refines matching." }
    ],
    moats: ["Trade performance data (invisible to banks)", "Two-sided network (importers ↔ lenders)", "Repayment outcome database compounds", "Embedded workflow switching cost", "Regulatory (KYC/AML) as barrier"],
    pitch: "$2.5T gap. SMB importers can't get capital. AI turns shipment history into credit signals, connects at 30–50% better rates. 1% of volume + $1K/mo SaaS.",
    source: "Vol 2", tags: ["finance", "trade finance", "credit", "SMB", "fintech", "marketplace"] },
];

const PATTERN_META: Record<string, PatternMeta> = {
  P1: { name: "B2B Vertical SaaS", color: "#2B6CB0", short: "B2B SaaS" },
  P2: { name: "AI-Powered Marketplace", color: "#9B2C2C", short: "Marketplace" },
  P3: { name: "AI-Native Consumer", color: "#B7791F", short: "Consumer" },
  P4: { name: "Workflow Agent", color: "#0D7377", short: "Agent" },
  P5: { name: "Data Intelligence", color: "#6B46C1", short: "Data Intel" },
  P6: { name: "Specialized AI API", color: "#C05621", short: "API Platform" },
};

const LAYER_COLORS: Record<string, string> = { "Presentation": "#0D7377", "Orchestration": "#2B6CB0", "AI Layer": "#6B46C1", "Data Layer": "#9B2C2C", "Feedback Loop": "#C05621" };

const USED_PATTERNS: PatternFilter[] = ["P1", "P2", "P4", "P5"];

// ═══════════════════════════════════════════════════════════════════
// SHARED COMPONENTS
// ═══════════════════════════════════════════════════════════════════
function formatContent(text: string): ReactNode {
  if (!text) return null;
  return text.split("\n").map((line: string, i: number) => {
    const parts = line.split(/(\*\*.*?\*\*)/g).map((part: string, j: number) => {
      if (part.startsWith("**") && part.endsWith("**")) return <strong key={j} style={{ color: "#1B2A4A" }}>{part.slice(2, -2)}</strong>;
      return <span key={j}>{part}</span>;
    });
    return <span key={i}>{i > 0 && <br />}{parts}</span>;
  });
}

function DataTable({ table }: { table: TableData }): JSX.Element {
  return (
    <div style={{ overflowX: "auto", margin: "14px 0" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12.5px", lineHeight: 1.5 }}>
        <thead><tr>{table.headers.map((h: string, i: number) => (
          <th key={i} style={{ background: "#1B2A4A", color: "#fff", padding: "9px 11px", textAlign: "left", fontWeight: 600, fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.4px", borderBottom: "2px solid #0D7377", whiteSpace: "nowrap" }}>{h}</th>
        ))}</tr></thead>
        <tbody>{table.rows.map((row: string[], ri: number) => (
          <tr key={ri} style={{ background: ri % 2 === 0 ? "#fff" : "#F7FAFC", transition: "background 0.15s" }}
            onMouseOver={(e: MouseEvent<HTMLTableRowElement>) => (e.currentTarget.style.background = "#EBF4FF")}
            onMouseOut={(e: MouseEvent<HTMLTableRowElement>) => (e.currentTarget.style.background = ri % 2 === 0 ? "#fff" : "#F7FAFC")}>
            {row.map((cell: string, ci: number) => (
              <td key={ci} style={{ padding: "8px 11px", borderBottom: "1px solid #E2E8F0", fontWeight: ci === 0 ? 600 : 400, color: ci === 0 ? "#1B2A4A" : "#4A5568" }}>{cell}</td>
            ))}
          </tr>
        ))}</tbody>
      </table>
    </div>
  );
}

function LaborBadge({ type, size = "normal" }: { type: "safe" | "adjacent"; size?: "small" | "normal" }): JSX.Element {
  const s = size === "small";
  if (type === "safe") return <span style={{ display: "inline-flex", alignItems: "center", gap: s ? "3px" : "5px", background: "#F0FFF4", border: "1px solid #C6F6D5", borderRadius: "6px", padding: s ? "2px 6px" : "4px 10px", fontSize: s ? "10px" : "12px", fontWeight: 600, color: "#276749" }}>✅ Safe</span>;
  return <span style={{ display: "inline-flex", alignItems: "center", gap: s ? "3px" : "5px", background: "#FFFAF0", border: "1px solid #FEEBC8", borderRadius: "6px", padding: s ? "2px 6px" : "4px 10px", fontSize: s ? "10px" : "12px", fontWeight: 600, color: "#C05621" }}>⚠️ Adjacent</span>;
}

function PatternPill({ code, role }: { code: string; role: string }): JSX.Element | null {
  const m = PATTERN_META[code]; if (!m) return null;
  return <span style={{ display: "inline-flex", alignItems: "center", gap: "3px", background: `${m.color}12`, border: `1px solid ${m.color}33`, borderRadius: "5px", padding: "2px 7px", fontSize: "10.5px", fontWeight: 600, color: m.color }}>
    <span style={{ fontWeight: 800 }}>{code}</span> <span style={{ fontWeight: 400, opacity: 0.8 }}>{m.short}</span>
    {role !== "primary" && <span style={{ fontSize: "9px", opacity: 0.6 }}>({role})</span>}
  </span>;
}

// ═══════════════════════════════════════════════════════════════════
// ARCHITECTURE SECTION CARD
// ═══════════════════════════════════════════════════════════════════
function ArchSectionCard({ section, onTagClick }: { section: ArchSection; onTagClick: (tag: string) => void }): JSX.Element {
  const [expanded, setExpanded] = useState<boolean>(true);
  return (
    <div id={`section-${section.id}`} style={{ background: "#fff", borderRadius: "10px", padding: "22px 26px", marginBottom: "16px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)", scrollMarginTop: "72px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer", userSelect: "none" }} onClick={() => setExpanded(!expanded)}>
        <span style={{ fontSize: "20px", color: "#0D7377", lineHeight: 1 }}>{section.icon}</span>
        <h2 style={{ margin: 0, fontSize: "17px", fontWeight: 700, color: "#1B2A4A", flex: 1 }}>{section.title}</h2>
        <span style={{ fontSize: "13px", color: "#94A3B8", transition: "transform 0.2s", transform: expanded ? "rotate(0)" : "rotate(-90deg)" }}>▾</span>
      </div>
      {expanded && (
        <div style={{ marginTop: "14px" }}>
          <p style={{ color: "#4A5568", lineHeight: 1.7, fontSize: "13px", margin: "0 0 6px" }}>{formatContent(section.content)}</p>
          {section.table && <DataTable table={section.table} />}
          {section.subsections?.map((sub: Subsection, i: number) => (
            <div key={i} style={{ marginTop: "16px", paddingTop: "12px", borderTop: "1px solid #E2E8F0" }}>
              <h3 style={{ fontSize: "14.5px", fontWeight: 600, color: "#0D7377", margin: "0 0 6px" }}>{sub.title}</h3>
              {sub.keyInsight && <div style={{ background: "#E6FFFA", borderLeft: "3px solid #0D7377", padding: "8px 12px", borderRadius: "0 5px 5px 0", marginBottom: "10px", fontSize: "12px", color: "#0D7377", fontWeight: 500 }}>{sub.keyInsight}</div>}
              {sub.content && <p style={{ color: "#4A5568", lineHeight: 1.7, fontSize: "13px", margin: "0 0 6px" }}>{formatContent(sub.content)}</p>}
              {sub.table && <DataTable table={sub.table} />}
            </div>
          ))}
          {section.tags && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: "5px", marginTop: "12px" }}>
              {section.tags.map((tag: string) => (
                <span key={tag} onClick={() => onTagClick(tag)} style={{ fontSize: "10px", color: "#0D7377", background: "#E6FFFA", padding: "2px 7px", borderRadius: "8px", cursor: "pointer", fontWeight: 500, transition: "background 0.15s" }}
                  onMouseOver={(e: MouseEvent<HTMLSpanElement>) => (e.currentTarget.style.background = "#B2F5EA")}
                  onMouseOut={(e: MouseEvent<HTMLSpanElement>) => (e.currentTarget.style.background = "#E6FFFA")}>{tag}</span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// IDEA CARD
// ═══════════════════════════════════════════════════════════════════
function IdeaCard({ idea, expanded, onToggle }: { idea: Idea; expanded: boolean; onToggle: () => void }): JSX.Element {
  const [showTech, setShowTech] = useState<boolean>(false);
  const [showMoats, setShowMoats] = useState<boolean>(false);
  return (
    <div id={`idea-${idea.id}`} style={{ background: "#fff", borderRadius: "10px", border: idea.laborImpact === "adjacent" ? "1px solid #FEEBC8" : "1px solid #E2E8F0", boxShadow: "0 1px 3px rgba(0,0,0,0.06)", marginBottom: "14px", overflow: "hidden", scrollMarginTop: "72px" }}>
      <div onClick={onToggle} style={{ padding: "14px 18px", cursor: "pointer", display: "flex", alignItems: "flex-start", gap: "12px", background: expanded ? "linear-gradient(135deg, #F7FAFC, #EDF2F7)" : "#fff" }}>
        <div style={{ width: "38px", height: "38px", borderRadius: "8px", background: idea.laborImpact === "adjacent" ? "linear-gradient(135deg, #C05621, #DD6B20)" : "linear-gradient(135deg, #1B2A4A, #0D7377)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: "16px", flexShrink: 0 }}>{idea.num}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "7px", flexWrap: "wrap" }}>
            <span style={{ fontSize: "14.5px", fontWeight: 700, color: "#1B2A4A" }}>{idea.title}</span>
            <LaborBadge type={idea.laborImpact} size="small" />
          </div>
          <div style={{ fontSize: "12px", color: "#718096", fontStyle: "italic", marginTop: "1px" }}>{idea.tagline}</div>
          <div style={{ display: "flex", gap: "5px", marginTop: "5px", flexWrap: "wrap" }}>
            {idea.patterns.map((p: PatternAssignment) => <PatternPill key={p.code + p.role} code={p.code} role={p.role} />)}
          </div>
        </div>
        <span style={{ fontSize: "18px", color: "#94A3B8", transition: "transform 0.2s", transform: expanded ? "rotate(180deg)" : "rotate(0)" }}>▾</span>
      </div>
      {expanded && (
        <div style={{ padding: "0 18px 18px" }}>
          {idea.laborImpact === "adjacent" && idea.laborNote && (
            <div style={{ background: "#FFFAF0", borderLeft: "3px solid #DD6B20", padding: "8px 12px", borderRadius: "0 5px 5px 0", marginBottom: "12px", fontSize: "11.5px", color: "#7B341E", lineHeight: 1.5 }}>
              <strong>⚠️ LABOR CONSIDERATION:</strong> {idea.laborNote}
            </div>
          )}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "7px", marginBottom: "12px" }}>
            {[{ l: "VC Category", v: idea.vcCategory }, { l: "TAM", v: idea.tam }, { l: "Revenue", v: idea.revenue }, { l: "Source", v: idea.source }].map((m, i) => (
              <div key={i} style={{ background: "#F7FAFC", padding: "7px 10px", borderRadius: "5px", border: "1px solid #E2E8F0" }}>
                <div style={{ fontSize: "9px", color: "#94A3B8", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.4px" }}>{m.l}</div>
                <div style={{ fontSize: "12px", color: "#1A202C", fontWeight: 500, marginTop: "1px" }}>{m.v}</div>
              </div>
            ))}
          </div>
          <div style={{ background: "#F0F4F8", borderRadius: "7px", padding: "10px 14px", marginBottom: "12px", borderLeft: "3px solid #0D7377" }}>
            <div style={{ fontSize: "11px", fontWeight: 700, color: "#0D7377", marginBottom: "3px" }}>PATTERN: {idea.combo}</div>
            <div style={{ fontSize: "12px", color: "#4A5568", lineHeight: 1.5 }}>{idea.comboRationale}</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 0, margin: "10px 0", padding: "8px 12px", background: "linear-gradient(135deg, #1B2A4A, #0D7377)", borderRadius: "7px" }}>
            {idea.agentFlow.map((step: string, i: number) => (
              <div key={i} style={{ display: "flex", alignItems: "center" }}>
                <span style={{ color: "#fff", fontSize: "10.5px", fontWeight: 600, padding: "3px 8px", borderRadius: "3px", background: "rgba(255,255,255,0.12)", whiteSpace: "nowrap" }}>{step}</span>
                {i < idea.agentFlow.length - 1 && <span style={{ color: "#E6FFFA", margin: "0 5px", fontSize: "13px" }}>→</span>}
              </div>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: "6px", margin: "10px 0" }}>
            {[{ l: "AI Cost", v: idea.unitEcon.aiCost, c: "#6B46C1" }, { l: "Value", v: idea.unitEcon.value, c: "#276749" }, { l: "ROI", v: idea.unitEcon.roi, c: "#0D7377" }, { l: "Margin", v: idea.margin, c: "#2B6CB0" }, { l: "AI %", v: idea.aiCostPct, c: "#C05621" }].map((m, i) => (
              <div key={i} style={{ background: "#F7FAFC", border: "1px solid #E2E8F0", borderRadius: "5px", padding: "6px 8px", borderTop: `3px solid ${m.c}` }}>
                <div style={{ fontSize: "9px", color: "#94A3B8", fontWeight: 600, textTransform: "uppercase" }}>{m.l}</div>
                <div style={{ fontSize: "12px", color: "#1A202C", fontWeight: 600, marginTop: "1px" }}>{m.v}</div>
              </div>
            ))}
          </div>
          <div onClick={() => setShowTech(!showTech)} style={{ display: "flex", alignItems: "center", gap: "5px", cursor: "pointer", marginTop: "10px", padding: "6px 0" }}>
            <span style={{ fontSize: "10.5px", fontWeight: 700, color: "#2B6CB0", textTransform: "uppercase", letterSpacing: "0.4px" }}>Five-Layer Technology Stack</span>
            <span style={{ fontSize: "13px", color: "#94A3B8", transition: "transform 0.2s", transform: showTech ? "rotate(90deg)" : "rotate(0)" }}>▸</span>
          </div>
          {showTech && (
            <div style={{ borderRadius: "7px", overflow: "hidden", border: "1px solid #E2E8F0", margin: "6px 0" }}>
              {idea.techStack.map((row: TechStackLayer, i: number) => (
                <div key={i} style={{ display: "flex", borderBottom: i < idea.techStack.length - 1 ? "1px solid #E2E8F0" : "none", background: i % 2 === 0 ? "#fff" : "#F7FAFC" }}>
                  <div style={{ width: "110px", minWidth: "110px", padding: "8px 10px", background: LAYER_COLORS[row.layer] || "#4A5568", color: "#fff", fontSize: "10px", fontWeight: 700, display: "flex", alignItems: "center" }}>{row.layer.toUpperCase()}</div>
                  <div style={{ flex: 1, padding: "8px 12px", fontSize: "12px", color: "#4A5568", lineHeight: 1.5 }}>{row.spec}</div>
                </div>
              ))}
            </div>
          )}
          <div onClick={() => setShowMoats(!showMoats)} style={{ display: "flex", alignItems: "center", gap: "5px", cursor: "pointer", marginTop: "6px", padding: "6px 0" }}>
            <span style={{ fontSize: "10.5px", fontWeight: 700, color: "#276749", textTransform: "uppercase", letterSpacing: "0.4px" }}>Defensibility & Moat</span>
            <span style={{ fontSize: "13px", color: "#94A3B8", transition: "transform 0.2s", transform: showMoats ? "rotate(90deg)" : "rotate(0)" }}>▸</span>
          </div>
          {showMoats && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: "5px", margin: "4px 0" }}>
              {idea.moats.map((m: string, i: number) => <span key={i} style={{ fontSize: "10.5px", color: "#1B2A4A", background: "#E6FFFA", padding: "3px 8px", borderRadius: "10px", fontWeight: 500, border: "1px solid #B2F5EA" }}>🛡️ {m}</span>)}
            </div>
          )}
          <div style={{ background: "linear-gradient(135deg, #1B2A4A, #0D7377)", borderRadius: "7px", padding: "12px 14px", marginTop: "10px" }}>
            <div style={{ fontSize: "9px", fontWeight: 700, color: "#B2F5EA", textTransform: "uppercase", letterSpacing: "0.8px", marginBottom: "3px" }}>30-Second Pitch</div>
            <div style={{ fontSize: "12px", color: "#E6FFFA", lineHeight: 1.6, fontWeight: 500 }}>{idea.pitch}</div>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "4px", marginTop: "10px" }}>
            {idea.tags.map((t: string) => <span key={t} style={{ fontSize: "10px", color: "#0D7377", background: "#E6FFFA", padding: "2px 6px", borderRadius: "7px", fontWeight: 500 }}>{t}</span>)}
          </div>
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════════════════════════════
export default function App(): JSX.Element {
  const [mode, setMode] = useState<AppMode>("arch");
  const [search, setSearch] = useState<string>("");
  const [activeItem, setActiveItem] = useState<string | null>(null);
  const [expandedIdeas, setExpandedIdeas] = useState<Set<string>>(new Set());
  const [filterLabor, setFilterLabor] = useState<LaborFilter>("all");
  const [filterPattern, setFilterPattern] = useState<PatternFilter>("all");
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);

  const toggleIdea = useCallback((id: string): void => {
    setExpandedIdeas((prev: Set<string>) => { const n = new Set(prev); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  }, []);

  const filteredArch = useMemo((): ArchSection[] => {
    if (!search.trim()) return ARCH_SECTIONS;
    const q = search.toLowerCase();
    return ARCH_SECTIONS.filter((s: ArchSection) =>
      s.title.toLowerCase().includes(q) || s.content.toLowerCase().includes(q) ||
      s.tags?.some((t: string) => t.toLowerCase().includes(q)) ||
      s.table?.rows.some((r: string[]) => r.some((c: string) => c.toLowerCase().includes(q))) ||
      s.subsections?.some((sub: Subsection) => sub.title.toLowerCase().includes(q) || sub.content?.toLowerCase().includes(q) || sub.table?.rows.some((r: string[]) => r.some((c: string) => c.toLowerCase().includes(q))))
    );
  }, [search]);

  const filteredIdeas = useMemo((): Idea[] => {
    let r: Idea[] = IDEAS;
    if (search.trim()) {
      const q = search.toLowerCase();
      r = r.filter((i: Idea) => i.title.toLowerCase().includes(q) || i.tagline.toLowerCase().includes(q) || i.vcCategory.toLowerCase().includes(q) || i.combo.toLowerCase().includes(q) || i.pitch.toLowerCase().includes(q) || i.tags.some((t: string) => t.toLowerCase().includes(q)) || i.techStack.some((s: TechStackLayer) => s.spec.toLowerCase().includes(q)) || i.moats.some((m: string) => m.toLowerCase().includes(q)));
    }
    if (filterLabor !== "all") r = r.filter((i: Idea) => i.laborImpact === filterLabor);
    if (filterPattern !== "all") r = r.filter((i: Idea) => i.patterns.some((p: PatternAssignment) => p.code === filterPattern));
    return r;
  }, [search, filterLabor, filterPattern]);

  useEffect((): (() => void) => {
    const prefix = mode === "arch" ? "section-" : "idea-";
    const observer = new IntersectionObserver((entries: IntersectionObserverEntry[]) => {
      for (const entry of entries) { if (entry.isIntersecting) setActiveItem(entry.target.id.replace(prefix, "")); }
    }, { rootMargin: "-72px 0px -60% 0px", threshold: 0.1 });
    const els = document.querySelectorAll(`[id^="${prefix}"]`);
    els.forEach((el: Element) => observer.observe(el));
    return () => observer.disconnect();
  }, [mode, filteredArch, filteredIdeas]);

  const scrollTo = useCallback((id: string, prefix: string): void => {
    setActiveItem(id);
    const el = document.getElementById(`${prefix}${id}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const handleTagClick = useCallback((tag: string): void => setSearch(tag), []);

  const labSafe: number = IDEAS.filter((i: Idea) => i.laborImpact === "safe").length;
  const labAdj: number = IDEAS.filter((i: Idea) => i.laborImpact === "adjacent").length;

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "'DM Sans', 'Segoe UI', system-ui, sans-serif", background: "#F0F4F8" }}>
      {/* ─── SIDEBAR ─── */}
      <div style={{ width: sidebarOpen ? "272px" : "0px", minWidth: sidebarOpen ? "272px" : "0px", background: "#1B2A4A", color: "#fff", overflow: "hidden", transition: "all 0.25s", display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "16px 14px 10px" }}>
          <div style={{ fontSize: "13px", fontWeight: 700, color: "#E6FFFA", letterSpacing: "0.4px" }}>VENTURE MECHANICS</div>
          <div style={{ fontSize: "10px", color: "#64748B", marginTop: "2px", letterSpacing: "0.5px" }}>AI Architecture & Ideas Reference</div>
        </div>
        <div style={{ display: "flex", margin: "0 10px 8px", borderRadius: "6px", overflow: "hidden", border: "1px solid rgba(255,255,255,0.1)" }}>
          {([["arch", "⬡ Architecture"], ["ideas", "◈ Ideas (9)"]] as [AppMode, string][]).map(([m, label]) => (
            <div key={m} onClick={() => { setMode(m); setSearch(""); setActiveItem(null); }}
              style={{ flex: 1, padding: "7px 0", textAlign: "center", fontSize: "11px", fontWeight: 600, cursor: "pointer", background: mode === m ? "#0D7377" : "transparent", color: mode === m ? "#fff" : "#94A3B8", transition: "all 0.15s" }}>{label}</div>
          ))}
        </div>
        {mode === "ideas" && (
          <div style={{ padding: "0 10px 6px", display: "flex", gap: "4px", flexWrap: "wrap" }}>
            <span style={{ fontSize: "9.5px", background: "#276749", color: "#F0FFF4", padding: "2px 6px", borderRadius: "6px", fontWeight: 600, cursor: "pointer", opacity: filterLabor === "safe" ? 1 : 0.6 }} onClick={() => setFilterLabor(filterLabor === "safe" ? "all" : "safe")}>✅ {labSafe}</span>
            <span style={{ fontSize: "9.5px", background: "#C05621", color: "#FFFAF0", padding: "2px 6px", borderRadius: "6px", fontWeight: 600, cursor: "pointer", opacity: filterLabor === "adjacent" ? 1 : 0.6 }} onClick={() => setFilterLabor(filterLabor === "adjacent" ? "all" : "adjacent")}>⚠️ {labAdj}</span>
            {USED_PATTERNS.map((p: PatternFilter) => (
              <span key={p} onClick={() => setFilterPattern(filterPattern === p ? "all" : p)}
                style={{ fontSize: "9.5px", background: filterPattern === p ? PATTERN_META[p]?.color : "rgba(255,255,255,0.08)", color: filterPattern === p ? "#fff" : "#94A3B8", padding: "2px 6px", borderRadius: "6px", fontWeight: 600, cursor: "pointer" }}>{p}</span>
            ))}
          </div>
        )}
        <div style={{ flex: 1, overflowY: "auto", padding: "0 6px 12px" }}>
          {mode === "arch" ? ARCH_SECTIONS.map((s: ArchSection) => {
            const isActive = activeItem === s.id;
            const isHidden = search.trim() && !filteredArch.find((f: ArchSection) => f.id === s.id);
            return (
              <div key={s.id} onClick={() => { if (!isHidden) scrollTo(s.id, "section-"); }}
                style={{ padding: "7px 10px", borderRadius: "6px", cursor: isHidden ? "default" : "pointer", background: isActive ? "rgba(13,115,119,0.25)" : "transparent", color: isHidden ? "#4A5568" : isActive ? "#E6FFFA" : "#CBD5E0", fontSize: "12px", fontWeight: isActive ? 600 : 400, display: "flex", alignItems: "center", gap: "8px", opacity: isHidden ? 0.3 : 1, borderLeft: isActive ? "3px solid #0D7377" : "3px solid transparent", marginBottom: "1px", transition: "all 0.15s" }}>
                <span style={{ fontSize: "13px", width: "16px", textAlign: "center" }}>{s.icon}</span>
                <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{s.title}</span>
              </div>
            );
          }) : IDEAS.map((idea: Idea) => {
            const isActive = activeItem === idea.id;
            const isHidden = !filteredIdeas.find((f: Idea) => f.id === idea.id);
            return (
              <div key={idea.id} onClick={() => { if (!isHidden) { scrollTo(idea.id, "idea-"); if (!expandedIdeas.has(idea.id)) toggleIdea(idea.id); } }}
                style={{ padding: "7px 10px", borderRadius: "6px", cursor: isHidden ? "default" : "pointer", background: isActive ? "rgba(13,115,119,0.25)" : "transparent", color: isHidden ? "#4A5568" : isActive ? "#E6FFFA" : "#CBD5E0", fontSize: "12px", display: "flex", alignItems: "center", gap: "7px", opacity: isHidden ? 0.3 : 1, borderLeft: isActive ? "3px solid #0D7377" : "3px solid transparent", marginBottom: "1px", transition: "all 0.15s" }}>
                <span style={{ width: "20px", height: "20px", borderRadius: "5px", background: idea.laborImpact === "adjacent" ? "rgba(192,86,33,0.3)" : "rgba(13,115,119,0.3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", fontWeight: 800, flexShrink: 0, color: isActive ? "#fff" : "#CBD5E0" }}>{idea.num}</span>
                <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", fontWeight: isActive ? 600 : 400 }}>
                  {idea.laborImpact === "adjacent" ? "⚠️ " : ""}{idea.title.replace(/^AI /, "").substring(0, 26)}
                </span>
              </div>
            );
          })}
        </div>
        {mode === "ideas" && (
          <div style={{ padding: "8px 14px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
            <div style={{ fontSize: "9px", color: "#64748B", fontWeight: 700, letterSpacing: "0.8px", marginBottom: "4px" }}>PATTERNS</div>
            {Object.entries(PATTERN_META).filter(([c]) => (USED_PATTERNS as string[]).includes(c)).map(([code, m]: [string, PatternMeta]) => (
              <div key={code} style={{ fontSize: "10px", color: "#94A3B8", marginBottom: "1px", display: "flex", alignItems: "center", gap: "5px" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "2px", background: m.color, flexShrink: 0 }} />
                <span style={{ fontWeight: 700 }}>{code}</span> {m.name}
              </div>
            ))}
          </div>
        )}
        <div style={{ padding: "8px 14px", borderTop: "1px solid rgba(255,255,255,0.08)", fontSize: "9px", color: "#64748B" }}>Venture Mechanics · Feb 2026</div>
      </div>

      {/* ─── MAIN PANEL ─── */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <div style={{ height: "56px", background: "#fff", borderBottom: "1px solid #E2E8F0", display: "flex", alignItems: "center", padding: "0 18px", gap: "12px", flexShrink: 0, position: "sticky", top: 0, zIndex: 10 }}>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} style={{ background: "none", border: "1px solid #E2E8F0", borderRadius: "6px", padding: "5px 8px", cursor: "pointer", fontSize: "14px", color: "#4A5568" }}>☰</button>
          <div style={{ position: "relative", flex: "1 1 200px", maxWidth: "340px" }}>
            <span style={{ position: "absolute", left: "9px", top: "50%", transform: "translateY(-50%)", fontSize: "13px", color: "#94A3B8" }}>⌕</span>
            <input type="text" placeholder={mode === "arch" ? "Search architecture..." : "Search ideas, patterns, tech..."}
              value={search} onChange={(e) => setSearch(e.target.value)}
              style={{ width: "100%", padding: "6px 9px 6px 28px", fontSize: "12.5px", border: "1px solid #E2E8F0", borderRadius: "7px", outline: "none", background: "#F7FAFC", color: "#1A202C" }} />
          </div>
          <div style={{ display: "flex", borderRadius: "6px", overflow: "hidden", border: "1px solid #E2E8F0" }}>
            {([["arch", "Architecture & Tooling"], ["ideas", "Port of Tacoma Ideas"]] as [AppMode, string][]).map(([m, label]) => (
              <div key={m} onClick={() => { setMode(m); setSearch(""); setActiveItem(null); }}
                style={{ padding: "6px 14px", fontSize: "11.5px", fontWeight: 600, cursor: "pointer", background: mode === m ? "#1B2A4A" : "#fff", color: mode === m ? "#E6FFFA" : "#4A5568", transition: "all 0.15s", whiteSpace: "nowrap" }}>{label}</div>
            ))}
          </div>
          {mode === "ideas" && (
            <>
              <button onClick={() => setExpandedIdeas(new Set(IDEAS.map((i: Idea) => i.id)))} style={{ padding: "5px 9px", fontSize: "10.5px", background: "#0D7377", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer", fontWeight: 600 }}>Expand All</button>
              <button onClick={() => setExpandedIdeas(new Set())} style={{ padding: "5px 9px", fontSize: "10.5px", background: "#E2E8F0", color: "#4A5568", border: "none", borderRadius: "5px", cursor: "pointer", fontWeight: 600 }}>Collapse</button>
            </>
          )}
          <span style={{ fontSize: "10.5px", color: "#94A3B8", fontWeight: 600, marginLeft: "auto" }}>
            {mode === "arch" ? `${filteredArch.length}/${ARCH_SECTIONS.length} sections` : `${filteredIdeas.length}/${IDEAS.length} ideas`}
          </span>
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: "18px" }}>
          {mode === "arch" ? (
            filteredArch.length === 0 ? (
              <div style={{ textAlign: "center", color: "#94A3B8", padding: "60px", fontSize: "13px" }}>No sections match "{search}"</div>
            ) : filteredArch.map((s: ArchSection) => <ArchSectionCard key={s.id} section={s} onTagClick={handleTagClick} />)
          ) : (
            <>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: "8px", marginBottom: "16px" }}>
                {[
                  { l: "Total Ideas", v: "9", s: "3 source documents", c: "#1B2A4A" },
                  { l: "Labor Safe", v: `${labSafe}`, s: "Zero ILWU overlap", c: "#276749" },
                  { l: "Labor Adjacent", v: `${labAdj}`, s: "Review recommended", c: "#C05621" },
                  { l: "Patterns Used", v: "4", s: "P1, P2, P4, P5", c: "#6B46C1" },
                  { l: "TAM Range", v: "$5B–$2.5T", s: "Across all ideas", c: "#0D7377" },
                  { l: "Margin Range", v: "75–93%", s: "Gross at scale", c: "#2B6CB0" },
                ].map((stat, i) => (
                  <div key={i} style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: "7px", padding: "10px 12px", borderTop: `3px solid ${stat.c}` }}>
                    <div style={{ fontSize: "20px", fontWeight: 800, color: stat.c }}>{stat.v}</div>
                    <div style={{ fontSize: "11px", fontWeight: 600, color: "#1A202C" }}>{stat.l}</div>
                    <div style={{ fontSize: "9px", color: "#94A3B8" }}>{stat.s}</div>
                  </div>
                ))}
              </div>
              {filteredIdeas.length === 0 ? (
                <div style={{ textAlign: "center", color: "#94A3B8", padding: "60px", fontSize: "13px" }}>No ideas match current filters.</div>
              ) : filteredIdeas.map((idea: Idea) => (
                <IdeaCard key={idea.id} idea={idea} expanded={expandedIdeas.has(idea.id)} onToggle={() => toggleIdea(idea.id)} />
              ))}
              <div style={{ background: "#fff", borderRadius: "10px", border: "1px solid #E2E8F0", padding: "16px", marginTop: "8px", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
                <h3 style={{ fontSize: "14px", fontWeight: 700, color: "#1B2A4A", margin: "0 0 10px" }}>Pattern × Idea Cross-Reference</h3>
                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "10.5px" }}>
                    <thead><tr>
                      <th style={{ textAlign: "left", padding: "7px 8px", borderBottom: "2px solid #1B2A4A", color: "#1B2A4A", fontWeight: 700 }}>Pattern</th>
                      {IDEAS.map((i: Idea) => <th key={i.id} style={{ textAlign: "center", padding: "7px 3px", borderBottom: "2px solid #1B2A4A", color: "#4A5568", fontWeight: 600, fontSize: "9.5px" }}>{i.laborImpact === "adjacent" ? "⚠️" : ""}#{i.num}</th>)}
                    </tr></thead>
                    <tbody>
                      {(USED_PATTERNS as string[]).map((code: string, ri: number) => {
                        const m = PATTERN_META[code];
                        return (
                          <tr key={code} style={{ background: ri % 2 === 0 ? "#F7FAFC" : "#fff" }}>
                            <td style={{ padding: "5px 8px", fontWeight: 600, color: m.color, whiteSpace: "nowrap" }}>{code}: {m.short}</td>
                            {IDEAS.map((idea: Idea) => {
                              const match = idea.patterns.find((p: PatternAssignment) => p.code === code);
                              return <td key={idea.id} style={{ textAlign: "center", padding: "5px 3px" }}>
                                {match ? <span style={{ display: "inline-block", width: "16px", height: "16px", borderRadius: "3px", background: match.role === "primary" ? m.color : `${m.color}40`, color: match.role === "primary" ? "#fff" : m.color, fontSize: "8px", lineHeight: "16px", fontWeight: 800 }}>{match.role === "primary" ? "●" : match.role === "secondary" ? "◐" : "○"}</span> : <span style={{ color: "#E2E8F0" }}>·</span>}
                              </td>;
                            })}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                  <div style={{ display: "flex", gap: "12px", marginTop: "6px", fontSize: "9.5px", color: "#94A3B8" }}>
                    <span>● Primary</span><span>◐ Secondary</span><span>○ Tertiary</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
