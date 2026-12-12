import { db } from '../db/database.js';

export const SEARCHABLE_CATALOG = {
  services: [
    {
      id: 'ai-automation',
      title: 'AI & Automation',
      description: 'Apply AI, intelligent agents and automation to drive real outcomes.',
      category: 'Service',
      href: '#services',
    },
    {
      id: 'product-engineering',
      title: 'Product Engineering',
      description: 'Design, build and scale modern, high-performance products.',
      category: 'Service',
      href: '#services',
    },
    {
      id: 'cloud-devops',
      title: 'Cloud & DevOps',
      description: 'Build secure, resilient and cost-efficient cloud platforms.',
      category: 'Service',
      href: '#services',
    },
    {
      id: 'data-analytics',
      title: 'Data & Analytics',
      description: 'Turn data into insight, action and business value.',
      category: 'Service',
      href: '#services',
    },
    {
      id: 'digital-transformation',
      title: 'Digital Transformation',
      description: 'Reimagine processes and unlock new growth opportunities.',
      category: 'Service',
      href: '#services',
    },
    {
      id: 'technology-consulting',
      title: 'Technology Consulting',
      description: 'Strategic guidance to solve complex business and technology challenges.',
      category: 'Service',
      href: '#services',
    },
  ],
  products: [
    {
      id: 'amazex',
      title: 'Amazex® — Enterprise Intelligence OS',
      description: 'AI agents, organizational knowledge and intelligent business automation.',
      category: 'Product',
      href: '#products',
    },
    {
      id: 'sahajo',
      title: 'Sahajo® — Business Operations OS',
      description: 'Unified ERP, POS, inventory and commerce for growing businesses.',
      category: 'Product',
      href: '#products',
    },
  ],
  industries: [
    {
      id: 'retail-commerce',
      title: 'Retail & Commerce',
      description: 'Omnichannel POS, real-time inventory orchestration, and unified customer intelligence.',
      category: 'Industry',
      href: '#industries',
    },
    {
      id: 'manufacturing',
      title: 'Manufacturing',
      description: 'Connected shop-floor telemetry, predictive maintenance, and automated QA pipelines.',
      category: 'Industry',
      href: '#industries',
    },
    {
      id: 'logistics-supply-chain',
      title: 'Logistics & Supply Chain',
      description: 'Route optimization, fleet telemetry, and real-time warehouse dispatch automation.',
      category: 'Industry',
      href: '#industries',
    },
    {
      id: 'healthcare',
      title: 'Healthcare',
      description: 'Interoperable clinical workflows, compliant data lakes, and AI-assisted triage.',
      category: 'Industry',
      href: '#industries',
    },
    {
      id: 'financial-services',
      title: 'Financial Services',
      description: 'Low-latency ledger pipelines, automated risk scoring, and regulatory audit trails.',
      category: 'Industry',
      href: '#industries',
    },
    {
      id: 'distribution-wholesale',
      title: 'Distribution & Wholesale',
      description: 'B2B order portals, multi-warehouse allocation, and automated credit & invoicing.',
      category: 'Industry',
      href: '#industries',
    },
  ],
};

const SEED_INSIGHTS = [
  {
    slug: 'the-rise-of-ai-agents-in-enterprise-operations',
    title: 'The Rise of AI Agents in Enterprise Operations',
    category: 'AI Architecture',
    published_at: 'Nov 28, 2026',
    read_time: '6 min read',
    author_name: 'Arjun Mehta',
    author_role: 'Principal AI Systems Architect',
    summary:
      'How deterministic tool-use, organizational memory graphs, and human-in-the-loop guardrails are transforming autonomous enterprise workflows.',
    tags: ['AI Agents', 'Enterprise OS', 'Orchestration'],
    featured: 1,
    content: `## Beyond Single-Turn Prompts

Enterprise AI has moved past isolated chat interfaces. Modern organizations require **stateful, tool-using agents** that operate across ERP, CRM, ticketing, and internal knowledge bases with verifiable audit trails.

### 1. Deterministic Orchestration Layers
At AEVYOM, our **Amazex®** architecture separates probabilistic reasoning from deterministic execution. Every agent action passes through a policy engine that validates permissions, schema contracts, and rate budgets before mutating production state.

### 2. Organizational Knowledge Graphs
Raw vector similarity is rarely enough for high-stakes operations. Combining hybrid semantic retrieval with structured entity graphs ensures agents understand *who owns what*, *which SLA applies*, and *what downstream systems are affected*.

### 3. Measurable Operational ROI
Enterprises deploying bounded agentic workflows see:
- **68% faster** incident triage and cross-system reconciliation
- **Zero unverified mutations** via cryptographic approval gates
- **Full observability** with step-by-step trace replay in production`,
  },
  {
    slug: 'modernizing-inventory-and-warehouse-operations-with-ai',
    title: 'Modernizing Inventory and Warehouse Operations with AI',
    category: 'Supply Chain & Ops',
    published_at: 'Nov 20, 2026',
    read_time: '5 min read',
    author_name: 'Priya Nair',
    author_role: 'VP of Platform Engineering',
    summary:
      'Replacing batch nightly syncs with event-driven inventory ledgers, demand forecasting models, and sub-50ms edge POS reconciliation.',
    tags: ['Inventory AI', 'Event-Driven', 'Sahajo'],
    featured: 1,
    content: `## The Cost of Stale Inventory State

Multi-location retailers and distributors lose up to 4.5% of annual revenue to phantom stockouts and delayed warehouse reconciliation. Batch overnight ETL jobs simply cannot keep pace with omnichannel commerce.

### Event-Driven Stock Ledgers
Instead of overwriting mutable quantity columns, modern operational platforms model every sale, transfer, return, and shrinkage event as an **append-only ledger**. Real-time materialized views compute available-to-promise (ATP) stock in milliseconds.

### Predictive Replenishment
By streaming POS velocity, supplier lead-time variance, and seasonal signals into lightweight forecasting pipelines, **Sahajo®** automatically generates purchase order drafts before shelves run dry.

### Key Architectural Takeaways
- Decouple store edge nodes from central ERP using idempotent event queues
- Maintain sub-second sync across physical POS, B2B portals, and 3PL warehouses
- Surface anomaly alerts when physical counts diverge from expected ledger state`,
  },
  {
    slug: 'building-scalable-and-secure-saas-platforms-in-the-ai-era',
    title: 'Building Scalable and Secure SaaS Platforms in the AI Era',
    category: 'Cloud & Security',
    published_at: 'Nov 12, 2026',
    read_time: '7 min read',
    author_name: 'Vikram Rao',
    author_role: 'Head of Cloud & Security',
    summary:
      'Designing multi-tenant isolation, zero-trust API gateways, and cost-predictable AI inference pipelines for enterprise SaaS.',
    tags: ['Cloud Native', 'Zero Trust', 'SaaS'],
    featured: 1,
    content: `## Multi-Tenancy Meets AI Workloads

Adding generative AI and real-time analytics to a multi-tenant SaaS platform introduces new blast-radius, latency, and unit-economics challenges.

### 1. Tenant-Isolated Data & Embeddings
Never mix tenant context in shared caches or unpartitioned vector indices. Enforce row-level security (RLS) at the database layer and cryptographic tenant scoping on every retrieval call.

### 2. Zero-Trust Service Mesh
Every internal microservice call—especially those invoking model endpoints or external webhooks—must carry short-lived mTLS identities and scoped capability tokens.

### 3. FinOps & Latency Budgets
Route routine classification and extraction tasks to distilled, low-latency models while reserving frontier reasoning models for complex synthesis. Combined with semantic caching, teams routinely cut inference spend by **45–60%** without sacrificing accuracy.`,
  },
];

const SEED_CASE_STUDIES = [
  {
    slug: 'multi-location-retail-unification',
    client_sector: 'Enterprise Retail & Omnichannel Commerce',
    headline:
      'How we helped a multi-location retail brand unify operations and grow 3× faster',
    summary:
      'Replaced 14 fragmented legacy POS, warehouse, and accounting tools with a unified, event-driven Sahajo® + Amazex® operations backbone across 120+ retail locations.',
    tags: ['Modern platform', 'Real-time visibility', 'Higher efficiency'],
    metrics: [
      { label: 'Growth Velocity', value: '3.1×', detail: 'Faster expansion to new store locations' },
      { label: 'Inventory Accuracy', value: '99.98%', detail: 'Real-time cross-warehouse ledger sync' },
      { label: 'Edge POS Sync', value: '42ms', detail: 'P95 global state propagation latency' },
      { label: 'Stockout Reduction', value: '-64%', detail: 'AI-driven automated replenishment' },
    ],
    before_workflow: [
      { step: '01', title: 'Siloed Store POS', detail: 'Offline-first registers with manual end-of-day CSV exports' },
      { step: '02', title: 'Overnight Batch ERP', detail: '18-hour lag between store sales and warehouse stock' },
      { step: '03', title: 'Spreadsheet Forecasting', detail: 'Manual purchase orders causing frequent overstock & stockouts' },
    ],
    after_workflow: [
      { step: '01', title: 'Unified Cloud POS Edge', detail: 'Sub-50ms event streaming with automatic offline resilience' },
      { step: '02', title: 'Real-Time Sahajo® Ledger', detail: 'Instantaneous ATP inventory across 120+ stores & 6 hubs' },
      { step: '03', title: 'Amazex® Demand Agents', detail: 'Autonomous replenishment & margin optimization alerts' },
    ],
    architecture_stack: [
      'TypeScript & React Edge POS',
      'Event-Driven Kafka / Ledger',
      'PostgreSQL Row-Level Multi-Tenancy',
      'Amazex® Forecasting Agents',
      'Kubernetes Multi-Region',
    ],
    content: `### The Challenge
A fast-growing multi-location retail group operating 120+ stores and 6 regional distribution centers was bottlenecked by disconnected point-of-sale systems, delayed overnight ERP batch jobs, and manual spreadsheet-based procurement.

### The AEVYOM Architecture
Our engineering team deployed **Sahajo®** as the unified operational core alongside **Amazex®** intelligence agents:
1. **Event-Sourced Inventory Ledger:** Every checkout, return, and inter-store transfer emits a cryptographically ordered event, eliminating race conditions and phantom inventory.
2. **Zero-Downtime Edge POS:** Store terminals operate seamlessly during network blips and reconcile automatically within 42ms upon reconnection.
3. **Autonomous Replenishment:** Amazex® agents analyze SKU velocity, regional seasonality, and vendor lead times to draft balanced purchase orders daily.

### Business Outcome
Within two quarters of rollout, the brand reduced stockouts by 64%, cut store onboarding time from 3 weeks to 48 hours, and scaled revenue 3.1× faster across new territories.`,
  },
];

export function seedDatabase(): void {
  const insertInsight = db.prepare(`
    INSERT OR IGNORE INTO insights (
      slug, title, category, published_at, read_time,
      author_name, author_role, summary, content, tags_json, featured
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  for (const item of SEED_INSIGHTS) {
    insertInsight.run(
      item.slug,
      item.title,
      item.category,
      item.published_at,
      item.read_time,
      item.author_name,
      item.author_role,
      item.summary,
      item.content,
      JSON.stringify(item.tags),
      item.featured
    );
  }

  const insertCaseStudy = db.prepare(`
    INSERT OR IGNORE INTO case_studies (
      slug, client_sector, headline, summary, tags_json,
      metrics_json, before_workflow_json, after_workflow_json,
      architecture_stack_json, content
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  for (const cs of SEED_CASE_STUDIES) {
    insertCaseStudy.run(
      cs.slug,
      cs.client_sector,
      cs.headline,
      cs.summary,
      JSON.stringify(cs.tags),
      JSON.stringify(cs.metrics),
      JSON.stringify(cs.before_workflow),
      JSON.stringify(cs.after_workflow),
      JSON.stringify(cs.architecture_stack),
      cs.content
    );
  }
}
