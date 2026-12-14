import type { IndustryItem, ProductItem, ServiceItem } from '../types';

export const TRUST_METRICS = [
  {
    value: 100,
    suffix: '+',
    isNumeric: true,
    label: 'Engineers & Experts',
    monoTag: 'GLOBAL TALENT',
  },
  {
    value: 10,
    suffix: '+',
    isNumeric: true,
    label: 'Products & Platforms',
    monoTag: 'PRODUCTION SYSTEMS',
  },
  {
    value: 'Global',
    suffix: '',
    isNumeric: false,
    label: 'Client Footprint',
    monoTag: 'MULTI-REGION',
  },
  {
    value: 'Enterprise-Grade',
    suffix: '',
    isNumeric: false,
    label: 'Security & Compliance',
    monoTag: 'SOC2 / ISO READY',
  },
];

export const ENGINEERING_WORKFLOW_STAGES = [
  {
    id: 'discover' as const,
    step: '01',
    title: 'Discover & Architect',
    subtitle: 'System topology, data contracts & AI readiness',
    latency: 'WEEK 1–2',
  },
  {
    id: 'engineer' as const,
    step: '02',
    title: 'Engineer & Automate',
    subtitle: 'Full-stack platforms, agentic loops & CI/CD',
    latency: 'WEEK 3–8',
  },
  {
    id: 'scale' as const,
    step: '03',
    title: 'Deploy & Scale',
    subtitle: 'Multi-region resilience, FinOps & live telemetry',
    latency: 'CONTINUOUS',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'ai-automation',
    title: 'AI & Automation',
    tagline: 'Apply AI, intelligent agents and automation to drive real outcomes.',
    telemetryLabel: 'AGENT ORCHESTRATION',
    telemetryValue: '99.4% accuracy',
    stage: 'engineer',
    deliverables: [
      'Deterministic multi-agent orchestration pipelines',
      'Enterprise RAG & organizational knowledge graphs',
      'Human-in-the-loop approval & audit guardrails',
      'Automated document & ERP workflow execution',
    ],
    stack: ['Python', 'TypeScript', 'LangGraph', 'pgvector', 'OpenTelemetry'],
    workflowSteps: [
      { step: '01', label: 'Ingest & Index', detail: 'Connects ERP, docs, and APIs into a scoped knowledge graph' },
      { step: '02', label: 'Policy-Gated Reasoning', detail: 'Agents plan actions within role-based schema boundaries' },
      { step: '03', label: 'Verified Execution', detail: 'Writes state to production systems with full trace logs' },
    ],
  },
  {
    id: 'product-engineering',
    title: 'Product Engineering',
    tagline: 'Design, build and scale modern, high-performance products.',
    telemetryLabel: 'RELEASE VELOCITY',
    telemetryValue: '3.2× faster',
    stage: 'engineer',
    deliverables: [
      'Multi-tenant SaaS architecture & design systems',
      'Sub-50ms edge APIs and real-time collaborative UIs',
      'Mobile & web cross-platform engineering',
      'Automated E2E verification and zero-downtime releases',
    ],
    stack: ['React', 'Next.js', 'Node.js', 'PostgreSQL', 'GraphQL'],
    workflowSteps: [
      { step: '01', label: 'Domain Modeling', detail: 'API-first contracts and resilient relational schemas' },
      { step: '02', label: 'Modular UI & Core', detail: 'Accessible design systems paired with typed services' },
      { step: '03', label: 'Continuous Delivery', detail: 'Canary rollouts with automated synthetic checks' },
    ],
  },
  {
    id: 'cloud-devops',
    title: 'Cloud & DevOps',
    tagline: 'Build secure, resilient and cost-efficient cloud platforms.',
    telemetryLabel: 'UPTIME SLA',
    telemetryValue: '99.99% multi-AZ',
    stage: 'scale',
    deliverables: [
      'Infrastructure-as-Code with Terraform & Kubernetes',
      'Zero-trust service mesh & secrets governance',
      'Automated FinOps rightsizing & GPU scheduling',
      'Disaster recovery & multi-region active-active failover',
    ],
    stack: ['Kubernetes', 'Terraform', 'AWS / GCP', 'Docker', 'Prometheus'],
    workflowSteps: [
      { step: '01', label: 'Declarative IaC', detail: 'Version-controlled VPCs, IAM, and cluster blueprints' },
      { step: '02', label: 'Zero-Trust Mesh', detail: 'mTLS workload identity and automated policy checks' },
      { step: '03', label: 'Autonomous Scaling', detail: 'Predictive HPA and real-time FinOps cost telemetry' },
    ],
  },
  {
    id: 'data-analytics',
    title: 'Data & Analytics',
    tagline: 'Turn data into insight, action and business value.',
    telemetryLabel: 'PIPELINE LATENCY',
    telemetryValue: '< 120ms stream',
    stage: 'discover',
    deliverables: [
      'Real-time CDC & event-driven streaming pipelines',
      'Lakehouse modeling & governed semantic layers',
      'Executive KPI cockpits & anomaly detection',
      'Predictive demand, churn, and margin forecasting',
    ],
    stack: ['Kafka', 'dbt', 'BigQuery / Snowflake', 'ClickHouse', 'Spark'],
    workflowSteps: [
      { step: '01', label: 'Event Capture', detail: 'Streaming CDC from transactional DBs and POS edges' },
      { step: '02', label: 'Semantic Modeling', detail: 'Tested dbt transformations with lineage guarantees' },
      { step: '03', label: 'Actionable Signals', detail: 'Live dashboards and automated webhook triggers' },
    ],
  },
  {
    id: 'digital-transformation',
    title: 'Digital Transformation',
    tagline: 'Reimagine processes and unlock new growth opportunities.',
    telemetryLabel: 'OPEX REDUCTION',
    telemetryValue: '-41% manual ops',
    stage: 'scale',
    deliverables: [
      'Legacy monolith strangler-fig modernization',
      'Unified omnichannel commerce & ERP consolidation',
      'Paperless automated approvals & compliance trails',
      'Change management & enterprise team enablement',
    ],
    stack: ['Event Sourcing', 'REST / gRPC', 'Sahajo® Core', 'Amazex® AI'],
    workflowSteps: [
      { step: '01', label: 'Bottleneck Audit', detail: 'Map manual handoffs and fragmented legacy data silos' },
      { step: '02', label: 'Parallel Migration', detail: 'Incremental API facade replacing legacy modules safely' },
      { step: '03', label: 'Unified Operations', detail: 'Single source of truth across teams and regions' },
    ],
  },
  {
    id: 'technology-consulting',
    title: 'Technology Consulting',
    tagline: 'Strategic guidance to solve complex business and technology challenges.',
    telemetryLabel: 'ARCHITECTURE AUDIT',
    telemetryValue: '14-day blueprint',
    stage: 'discover',
    deliverables: [
      'CTO-level architecture & AI roadmap advisory',
      'Build vs. buy evaluation & vendor due diligence',
      'Security posture, SOC2 & compliance readiness',
      'Engineering org scaling & platform team topology',
    ],
    stack: ['TOGAF', 'C4 Modeling', 'Threat Modeling', 'FinOps', 'DORA Metrics'],
    workflowSteps: [
      { step: '01', label: 'System Diagnostics', detail: 'Deep dive into codebases, SLAs, and cloud spend' },
      { step: '02', label: 'Target Blueprint', detail: 'Phased technical roadmap tied to business KPIs' },
      { step: '03', label: 'Execution Governance', detail: 'Hands-on architecture reviews through launch' },
    ],
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'amazex',
    name: 'amazex',
    trademark: '®',
    subtitle: 'Enterprise Intelligence OS',
    description: 'AI agents, organizational knowledge and intelligent business automation.',
    accentHex: '#0EA5E9',
    badge: 'AGENTIC AI PLATFORM',
    ctaLabel: 'Explore Amazex →',
    capabilities: [
      'Multi-source organizational knowledge graph (Docs, ERP, Slack, SQL)',
      'Autonomous task-routing agents with human-in-the-loop checkpoints',
      'Role-based access control & full cryptographic audit logs',
    ],
    workflowPipeline: [
      {
        id: 'ingest',
        title: '01. Knowledge Ingestion',
        metric: '1.2M+ docs indexed',
        detail: 'Connects Confluence, SharePoint, ERP tables, and PDFs into a live semantic graph.',
      },
      {
        id: 'orchestrate',
        title: '02. Agent Orchestration',
        metric: '140ms routing',
        detail: 'Specialized agents decompose complex requests and invoke verified enterprise tools.',
      },
      {
        id: 'automate',
        title: '03. Closed-Loop Action',
        metric: '68% faster ops',
        detail: 'Executes approvals, reconciliations, and alerts with deterministic policy guardrails.',
      },
    ],
  },
  {
    id: 'sahajo',
    name: 'sahajo',
    trademark: '®',
    subtitle: 'Business Operations OS',
    description: 'Unified ERP, POS, inventory and commerce for growing businesses.',
    accentHex: '#F97316',
    badge: 'UNIFIED ERP & COMMERCE',
    ctaLabel: 'Explore Sahajo →',
    capabilities: [
      'Offline-resilient cloud POS with sub-50ms multi-store inventory sync',
      'Unified B2B wholesale, retail billing, GST/tax & ledger accounting',
      'Automated supplier POs & real-time warehouse transfer tracking',
    ],
    workflowPipeline: [
      {
        id: 'pos',
        title: '01. Edge POS Billing',
        metric: '42ms checkout',
        detail: 'Fast counter billing, barcode scanning, and omnichannel order capture.',
      },
      {
        id: 'ledger',
        title: '02. Real-Time Inventory',
        metric: '99.98% accuracy',
        detail: 'Append-only stock ledger synchronizes warehouses, stores, and online storefronts.',
      },
      {
        id: 'erp',
        title: '03. ERP & Margin Analytics',
        metric: '3.1× scale speed',
        detail: 'Automated invoicing, supplier reconciliation, and SKU-level profitability.',
      },
    ],
  },
];

export const SOLUTIONS = [
  {
    id: 'enterprise-ai',
    title: 'Enterprise AI',
    description: 'Deploy production AI agents grounded in your proprietary data with zero data leakage.',
    targetServiceId: 'ai-automation',
  },
  {
    id: 'cloud-modernization',
    title: 'Cloud Modernization',
    description: 'Migrate brittle monoliths to resilient, cost-optimized multi-region cloud platforms.',
    targetServiceId: 'cloud-devops',
  },
  {
    id: 'unified-commerce',
    title: 'Unified Commerce & ERP',
    description: 'Consolidate POS, inventory, B2B wholesale, and financial ledgers into one real-time OS.',
    targetServiceId: 'digital-transformation',
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'retail-commerce',
    name: 'Retail & Commerce',
    shortDesc: 'Omnichannel POS, real-time stock ledgers & unified loyalty.',
    kpi: '3.1× Store Expansion Velocity',
    blueprintTitle: 'Omnichannel Retail & Inventory Blueprint',
    pipeline: [
      { node: 'Cloud POS Edge', role: 'Instant checkout & offline queue', latency: '42ms' },
      { node: 'Unified Stock Ledger', role: 'Cross-store ATP allocation', latency: '18ms' },
      { node: 'Amazex® Demand AI', role: 'Automated SKU replenishment', latency: 'Real-time' },
      { node: 'ERP & Finance Sync', role: 'Automated tax & margin close', latency: 'Instant' },
    ],
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    shortDesc: 'Connected shop-floor telemetry, QA vision & predictive maintenance.',
    kpi: '-38% Unplanned Downtime',
    blueprintTitle: 'Connected Factory & Production Pipeline',
    pipeline: [
      { node: 'Raw Material & BOM', role: 'Lot tracking & supplier QA', latency: 'Batch/Live' },
      { node: 'Production Floor IoT', role: 'Telemetry & OEE monitoring', latency: '25ms' },
      { node: 'Quality & Inventory', role: 'Automated defect & yield logs', latency: '60ms' },
      { node: 'Dispatch & Logistics', role: 'ASN generation & carrier sync', latency: 'Real-time' },
    ],
  },
  {
    id: 'logistics-supply-chain',
    name: 'Logistics & Supply Chain',
    shortDesc: 'Fleet routing, warehouse automation & live SLA visibility.',
    kpi: '24% Lower Freight Cost',
    blueprintTitle: 'Autonomous Supply Chain & Dispatch Flow',
    pipeline: [
      { node: 'Order Ingestion', role: 'Multi-channel fulfillment routing', latency: '30ms' },
      { node: 'Warehouse WMS', role: 'Pick-pack-ship wave optimization', latency: '50ms' },
      { node: 'Dynamic Fleet AI', role: 'Route & load consolidation', latency: '110ms' },
      { node: 'Proof of Delivery', role: 'Live customer & ERP settlement', latency: 'Instant' },
    ],
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    shortDesc: 'Interoperable clinical data, compliant workflows & AI triage.',
    kpi: '100% Audit Traceability',
    blueprintTitle: 'Compliant Clinical & Operational Data Pipeline',
    pipeline: [
      { node: 'FHIR / HL7 Gateway', role: 'Encrypted EHR ingestion', latency: '35ms' },
      { node: 'Zero-Trust Vault', role: 'PHI tokenization & RBAC', latency: '12ms' },
      { node: 'Amazex® Clinical AI', role: 'Prior-auth & chart synthesis', latency: '180ms' },
      { node: 'Care Coordination', role: 'Automated scheduling & billing', latency: 'Real-time' },
    ],
  },
  {
    id: 'financial-services',
    name: 'Financial Services',
    shortDesc: 'Low-latency ledger pipelines, risk scoring & regulatory compliance.',
    kpi: '99.999% Ledger Integrity',
    blueprintTitle: 'High-Throughput FinTech & Risk Architecture',
    pipeline: [
      { node: 'Payment & Core API', role: 'Idempotent transaction capture', latency: '15ms' },
      { node: 'Double-Entry Ledger', role: 'Immutable settlement state', latency: '22ms' },
      { node: 'Real-Time Risk AI', role: 'Fraud & AML anomaly scoring', latency: '38ms' },
      { node: 'Regulatory Reporting', role: 'Automated audit snapshots', latency: 'Scheduled' },
    ],
  },
  {
    id: 'distribution-wholesale',
    name: 'Distribution & Wholesale',
    shortDesc: 'B2B order portals, multi-hub allocation & automated credit.',
    kpi: '2.4× B2B Order Throughput',
    blueprintTitle: 'Multi-Hub Wholesale & B2B Commerce Flow',
    pipeline: [
      { node: 'B2B Dealer Portal', role: 'Tiered pricing & bulk ordering', latency: '45ms' },
      { node: 'Credit & Risk Gate', role: 'Automated limit & aging check', latency: '20ms' },
      { node: 'Hub Allocation', role: 'Nearest-warehouse split ship', latency: '40ms' },
      { node: 'Sahajo® Invoicing', role: 'E-way bill & GST reconciliation', latency: 'Instant' },
    ],
  },
];

export const COMPANY_SECTIONS = {
  about: {
    eyebrow: 'ABOUT AEVYOM',
    title: 'Engineering intelligence into the core of modern enterprises.',
    lead: 'AEVYOM® Technologies is a global technology company building enterprise AI systems, scalable cloud platforms, and industry-ready operational software.',
    points: [
      {
        title: 'Architecture-First Culture',
        detail: 'Every engagement starts with clear domain boundaries, measurable SLAs, and maintainable codebases—never throwaway prototypes.',
      },
      {
        title: 'Products + Bespoke Engineering',
        detail: 'Our flagship platforms—Amazex® and Sahajo®—codify years of production lessons into deployable enterprise operating systems.',
      },
      {
        title: 'Global Delivery, Local Precision',
        detail: '100+ engineers, architects, and AI researchers partnering with high-growth brands and Fortune-grade enterprises worldwide.',
      },
    ],
  },
  leadership: {
    eyebrow: 'LEADERSHIP & GOVERNANCE',
    title: 'Founder-led engineering & architecture-first governance.',
    lead: 'AEVYOM® Technologies is led directly by its founding product and systems builders—focused on clean engineering, measurable reliability, and long-term client partnerships.',
    points: [
      {
        title: 'Architecture-First Leadership',
        detail:
          'Every system—from Amazex® AI agents to Sahajo® ERP ledgers—is designed for clarity, security, and maintainability from day one.',
      },
      {
        title: 'Direct Builder Accountability',
        detail:
          'Clients work directly with core product builders and solutions architects rather than layers of account management.',
      },
      {
        title: 'Zero-Trust Security & Delivery Rigor',
        detail:
          'SOC2/ISO-aligned engineering practices, automated verification, and transparent SLA telemetry across every release.',
      },
    ],
  },
  careers: {
    eyebrow: 'CAREERS AT AEVYOM',
    title: 'Build systems that matter at global scale.',
    lead: 'We hire curious engineers, product designers, and applied AI researchers who care deeply about craft and clarity.',
    points: [
      { title: 'Staff / Principal Full-Stack Engineer (TypeScript, React, Node)', detail: 'Remote / Hybrid • Core Platform & Sahajo®' },
      { title: 'Applied AI Systems Engineer (Agents, RAG, Evaluation)', detail: 'Remote / Hybrid • Amazex® Intelligence OS' },
      { title: 'Senior Cloud & DevOps Architect (Kubernetes, Terraform)', detail: 'Remote / Hybrid • Enterprise Infrastructure' },
    ],
  },
  news: {
    eyebrow: 'NEWS & MEDIA',
    title: 'Latest announcements from AEVYOM® Technologies.',
    lead: 'Milestones, product releases, and industry partnerships.',
    points: [
      { title: 'AEVYOM Launches Amazex® 2.0 Enterprise Agentic OS', detail: 'Nov 2026 • Introducing policy-gated tool execution and organizational knowledge graphs.' },
      { title: 'Sahajo® Crosses 1,000+ Connected Retail & Warehouse Nodes', detail: 'Oct 2026 • Powering sub-50ms omnichannel inventory and ERP synchronization.' },
      { title: 'AEVYOM Expands Global Cloud & AI Engineering Center', detail: 'Sep 2026 • Scaling to 100+ engineers across product, data, and AI practices.' },
    ],
  },
  privacy: {
    eyebrow: 'LEGAL & COMPLIANCE',
    title: 'Privacy Policy',
    lead: 'AEVYOM® Technologies is committed to protecting enterprise and personal data with strict zero-trust controls.',
    points: [
      { title: 'Data Minimization', detail: 'We collect only the contact and project details you explicitly submit via inquiry, consultation, or newsletter forms.' },
      { title: 'No Third-Party Selling', detail: 'AEVYOM never sells, rents, or trades client or prospect information.' },
      { title: 'Enterprise Data Isolation', detail: 'Customer workloads on Amazex® and Sahajo® are strictly tenant-isolated and encrypted at rest and in transit.' },
    ],
  },
  terms: {
    eyebrow: 'LEGAL & COMPLIANCE',
    title: 'Terms of Use',
    lead: 'Terms governing access to AEVYOM® Technologies websites, documentation, and evaluation portals.',
    points: [
      { title: 'Intellectual Property', detail: 'AEVYOM®, Amazex®, and Sahajo® marks, architectures, and software remain the exclusive property of AEVYOM Technologies.' },
      { title: 'Enterprise Agreements', detail: 'Production software deployments are governed by executed Master Services Agreements (MSA) and SLAs.' },
    ],
  },
  cookies: {
    eyebrow: 'LEGAL & COMPLIANCE',
    title: 'Cookie Policy',
    lead: 'How AEVYOM® uses essential technical storage for performance and security.',
    points: [
      { title: 'Essential Session State', detail: 'We use minimal local storage solely to preserve UI preferences and API rate-limit integrity.' },
      { title: 'Zero Invasive Ad Trackers', detail: 'This platform operates without third-party behavioral advertising cookies.' },
    ],
  },
};
