import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Calendar,
  CheckCircle2,
  Cpu,
  Database,
  ExternalLink,
  FileSearch,
  Lock,
  Plug,
  ShieldCheck,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { ProductTopBar } from './ProductTopBar';
import type { AppRoute } from '../lib/router';
import type { AppointmentFocus } from '../types';

interface AmazexPageProps {
  onNavigate: (route: AppRoute) => void;
  onBookAppointment: (focus: AppointmentFocus) => void;
  onRequestDemo: (interest: string) => void;
}

const WORKFLOW_STEPS = [
  {
    id: 'ingest',
    step: '01',
    title: 'Ingest & Index Knowledge',
    metric: '1.2M+ Docs • Real-Time Sync',
    summary:
      'Connect Confluence, SharePoint, Notion, PDFs, SQL schemas, and ERP tables into a permission-aware organizational knowledge graph.',
    details: [
      'Incremental CDC connectors with zero manual re-indexing',
      'Row-level & document-level ACLs enforced at retrieval time',
      'Hybrid semantic + entity-graph ranking for high precision',
    ],
  },
  {
    id: 'reason',
    step: '02',
    title: 'Agentic Reasoning & Rules',
    metric: '140ms Policy Routing',
    summary:
      'Specialized AI agents decompose multi-step enterprise requests, verify schema contracts, and evaluate deterministic business guardrails.',
    details: [
      'Role-based capability boundaries prevent unauthorized mutations',
      'Configurable confidence thresholds for human-in-the-loop review',
      'Multi-model routing balances frontier reasoning & low-latency cost',
    ],
  },
  {
    id: 'execute',
    step: '03',
    title: 'Automated Execution & Audit',
    metric: '68% Faster Operations',
    summary:
      'Execute approved actions across ERP, CRM, ticketing, and internal webhooks with immutable trace replay and SLA monitoring.',
    details: [
      'Cryptographic audit log for every prompt, tool call, and output',
      'Idempotent retries and automatic rollback on downstream failure',
      'Live FinOps & accuracy telemetry dashboards per department',
    ],
  },
];

const CAPABILITIES = [
  {
    icon: Workflow,
    title: 'Autonomous Workflows',
    desc: 'Orchestrate multi-step reconciliations, procurement approvals, and incident triage across departments.',
    tag: 'ORCHESTRATION',
    color: '#0EA5E9',
  },
  {
    icon: FileSearch,
    title: 'Enterprise Search & Context',
    desc: 'Instant, citation-backed answers grounded in your internal SOPs, contracts, and live databases.',
    tag: 'KNOWLEDGE GRAPH',
    color: '#6D28D9',
  },
  {
    icon: ShieldCheck,
    title: 'Human-in-the-Loop Approvals',
    desc: 'Route high-impact decisions to Slack, Teams, or email with one-click cryptographic sign-off.',
    tag: 'GOVERNANCE',
    color: '#10B981',
  },
  {
    icon: Plug,
    title: 'API & System Connectors',
    desc: 'Pre-built connectors for SAP, Salesforce, Jira, Postgres, BigQuery, and custom REST/GraphQL APIs.',
    tag: 'INTEGRATIONS',
    color: '#2563EB',
  },
];

const SCENARIOS = [
  {
    sector: 'Operations & Procurement',
    title: 'Automated Vendor Invoice & PO Reconciliation',
    impact: '74% faster close',
    detail: 'Agents match incoming PDF invoices against POs and warehouse receipts, flagging anomalies automatically.',
  },
  {
    sector: 'Customer & IT Support',
    title: 'Tier-1 & Tier-2 Autonomous Incident Resolution',
    impact: '68% deflection rate',
    detail: 'Diagnoses root cause from telemetry logs and runbooks, proposing verified fixes with full audit trails.',
  },
  {
    sector: 'Executive Intelligence',
    title: 'Natural-Language Operational Briefings',
    impact: 'Real-time KPIs',
    detail: 'Synthesizes cross-system metrics across ERP, CRM, and cloud spend into daily verifiable summaries.',
  },
];

export function AmazexPage({
  onNavigate,
  onBookAppointment,
  onRequestDemo,
}: AmazexPageProps) {
  const [activeWorkflowIdx, setActiveWorkflowIdx] = useState(0);
  const currentStep = WORKFLOW_STEPS[activeWorkflowIdx];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F6F0] dark:bg-[#07090F] text-[#0B0F17] dark:text-[#F8FAFC] transition-colors">
      <ProductTopBar
        product="amazex"
        onNavigate={onNavigate}
        onBookAppointment={onBookAppointment}
      />

      <main className="flex-1">
        {/* Hero */}
        <section
          id="product-overview"
          className="relative overflow-hidden border-b border-[#E2DDD2] dark:border-slate-800/80 bg-architectural-grid py-16 sm:py-24"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 h-[440px] w-[440px] rounded-full bg-gradient-to-br from-[#0EA5E9]/15 via-[#6D28D9]/15 to-transparent blur-3xl"
          />

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#0EA5E9]/30 bg-[#0EA5E9]/10 px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-[#0284C7] dark:text-[#38BDF8]">
                  <Sparkles className="h-3.5 w-3.5" />
                  AMAZEX® — ENTERPRISE INTELLIGENCE OS
                </div>

                <h1 className="mt-6 text-4xl font-extrabold tracking-[-0.035em] text-[#0B0F17] dark:text-white sm:text-5xl lg:text-[56px] lg:leading-[1.06]">
                  AI Agents Grounded in{' '}
                  <span className="bg-gradient-to-r from-[#0EA5E9] via-[#2563EB] to-[#6D28D9] bg-clip-text text-transparent">
                    Enterprise Reality.
                  </span>
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
                  Deploy stateful AI agents, organizational knowledge graphs, and policy-gated
                  business automation across your existing systems—without data leakage.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onBookAppointment('amazex')}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0EA5E9] to-[#6D28D9] px-6 py-3.5 text-sm font-bold text-white shadow-md hover:brightness-110 transition-all"
                  >
                    <Calendar className="h-4 w-4" />
                    Book Amazex Appointment
                  </button>

                  <button
                    type="button"
                    onClick={() => onRequestDemo('Amazex® Enterprise Intelligence OS')}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#E2DDD2] dark:border-slate-700 bg-white dark:bg-[#0E1422] px-6 py-3.5 text-sm font-bold text-[#0B0F17] dark:text-white hover:border-[#0EA5E9]/50 transition-colors"
                  >
                    Request Live Demo
                    <ArrowRight className="h-4 w-4 text-[#0EA5E9]" />
                  </button>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-[#E2DDD2] dark:border-slate-800 pt-5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  <span>SOC2 &amp; RBAC READY</span>
                  <span>VPC / ON-PREM DEPLOYABLE</span>
                  <a
                    href="https://amazex.tech/index.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#0EA5E9] hover:underline"
                  >
                    For more, visit amazex.tech <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              {/* Right: Live AI Agent & Knowledge Visualizer */}
              <div className="lg:col-span-6">
                <div className="rounded-2xl border border-[#E2DDD2] dark:border-slate-800 bg-white dark:bg-[#0E1422] p-5 sm:p-6 shadow-elevated">
                  <div className="flex items-center justify-between border-b border-[#E2DDD2]/80 dark:border-slate-800 pb-3 mb-4">
                    <span className="font-mono text-[11px] font-semibold text-[#0EA5E9]">
                      AMAZEX_AGENT_RUNTIME.OS
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                      <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                      POLICY ENGINE ACTIVE
                    </span>
                  </div>

                  <div className="space-y-3">
                    {[
                      {
                        icon: Database,
                        title: 'Organizational Knowledge Graph',
                        meta: '1.2M+ indexed entities • Row-level ACL',
                        color: '#0EA5E9',
                      },
                      {
                        icon: Bot,
                        title: 'Deterministic Agent Orchestrator',
                        meta: 'Multi-step planning • Schema-validated tools',
                        color: '#6D28D9',
                      },
                      {
                        icon: Lock,
                        title: 'Guardrails & Cryptographic Audit',
                        meta: 'Human-in-the-loop gates • 100% trace replay',
                        color: '#10B981',
                      },
                    ].map((layer, idx) => (
                      <div
                        key={layer.title}
                        className="relative flex items-center justify-between gap-4 rounded-xl border border-[#E2DDD2] dark:border-slate-800 bg-[#FAF9F5] dark:bg-[#07090F] p-4"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                            style={{ backgroundColor: `${layer.color}18`, color: layer.color }}
                          >
                            <layer.icon className="h-5 w-5" />
                          </div>
                          <div>
                            <div className="text-sm font-bold text-[#0B0F17] dark:text-white">
                              {layer.title}
                            </div>
                            <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                              {layer.meta}
                            </div>
                          </div>
                        </div>
                        <span
                          className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-full"
                          style={{ backgroundColor: `${layer.color}15`, color: layer.color }}
                        >
                          L0{idx + 1}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Workflow Pipeline */}
        <section
          id="product-workflow"
          className="border-b border-[#E2DDD2] dark:border-slate-800/80 bg-[#FAF9F5] dark:bg-[#0B0F19] py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="font-mono text-xs font-semibold tracking-[0.2em] text-[#0EA5E9] uppercase">
              AGENTIC ARCHITECTURE
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B0F17] dark:text-white sm:text-4xl">
              From raw enterprise context to verified action.
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-3">
              {WORKFLOW_STEPS.map((step, idx) => {
                const isSelected = activeWorkflowIdx === idx;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setActiveWorkflowIdx(idx)}
                    className={`rounded-2xl border p-5 text-left transition-all ${
                      isSelected
                        ? 'border-[#0EA5E9] bg-white dark:bg-[#0E1422] shadow-architectural ring-1 ring-[#0EA5E9]/30'
                        : 'border-[#E2DDD2] dark:border-slate-800 bg-white/60 dark:bg-[#0E1422]/60 hover:bg-white dark:hover:bg-[#0E1422]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-[#0EA5E9]">
                        STEP {step.step}
                      </span>
                      <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                        {step.metric}
                      </span>
                    </div>
                    <div className="mt-2 text-base font-bold text-[#0B0F17] dark:text-white">
                      {step.title}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 rounded-2xl border border-[#E2DDD2] dark:border-slate-800 bg-white dark:bg-[#0E1422] p-6 sm:p-8 shadow-architectural">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-center"
                >
                  <div className="lg:col-span-6">
                    <div className="font-mono text-xs font-bold text-[#0EA5E9]">
                      {currentStep.step} • {currentStep.title.toUpperCase()}
                    </div>
                    <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                      {currentStep.summary}
                    </p>
                  </div>
                  <div className="lg:col-span-6 space-y-2.5">
                    {currentStep.details.map((d) => (
                      <div
                        key={d}
                        className="flex items-start gap-2.5 rounded-xl border border-[#E2DDD2] dark:border-slate-800 bg-[#FAF9F5] dark:bg-[#07090F] p-3.5 text-xs font-medium text-[#0B0F17] dark:text-slate-200"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0EA5E9] mt-0.5" />
                        <span>{d}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* Core Capabilities Grid */}
        <section
          id="product-capabilities"
          className="border-b border-[#E2DDD2] dark:border-slate-800/80 bg-[#F8F6F0] dark:bg-[#07090F] py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="font-mono text-xs font-semibold tracking-[0.2em] text-[#6D28D9] dark:text-[#A78BFA] uppercase">
              CORE CAPABILITIES
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B0F17] dark:text-white sm:text-4xl">
              Engineered for high-stakes enterprise teams.
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {CAPABILITIES.map((cap) => (
                <div
                  key={cap.title}
                  className="rounded-2xl border border-[#E2DDD2] dark:border-slate-800 bg-white dark:bg-[#0E1422] p-6 shadow-architectural"
                >
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-xl"
                    style={{ backgroundColor: `${cap.color}16`, color: cap.color }}
                  >
                    <cap.icon className="h-5 w-5" />
                  </div>
                  <div
                    className="mt-4 font-mono text-[10px] font-bold tracking-wider"
                    style={{ color: cap.color }}
                  >
                    {cap.tag}
                  </div>
                  <h3 className="mt-1 text-lg font-bold text-[#0B0F17] dark:text-white">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {cap.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Use-Case Scenarios */}
            <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
              {SCENARIOS.map((sc) => (
                <div
                  key={sc.title}
                  className="rounded-2xl border border-[#E2DDD2] dark:border-slate-800 bg-[#FAF9F5] dark:bg-[#0B0F19] p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase">
                      {sc.sector}
                    </span>
                    <span className="font-mono text-[11px] font-bold text-[#0EA5E9]">
                      {sc.impact}
                    </span>
                  </div>
                  <h4 className="mt-3 text-base font-bold text-[#0B0F17] dark:text-white">
                    {sc.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {sc.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="bg-white dark:bg-[#0B0F19] py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl bg-gradient-to-r from-[#0EA5E9] via-[#2563EB] to-[#6D28D9] p-8 sm:p-12 text-white shadow-elevated flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="font-mono text-xs font-semibold tracking-wider text-white/80 uppercase">
                  DEPLOY AMAZEX®
                </div>
                <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold">
                  Ready to bring autonomous intelligence to your enterprise?
                </h2>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => onBookAppointment('amazex')}
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#0B0F17] hover:bg-slate-100"
                >
                  <Calendar className="h-4 w-4 text-[#6D28D9]" />
                  Book Amazex Appointment
                </button>
                <a
                  href="https://amazex.tech/index.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/40 bg-white/10 px-5 py-3 text-sm font-bold text-white hover:bg-white/20"
                >
                  Official Website
                  <ExternalLink className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('/products/sahajo')}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/40 bg-white/10 px-5 py-3 text-sm font-bold text-white hover:bg-white/20"
                >
                  Explore Sahajo®
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Product Sub-Footer */}
      <footer className="border-t border-[#E2DDD2] dark:border-slate-800 bg-[#FAF9F5] dark:bg-[#07090F] py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-3">
            <Cpu className="h-4 w-4 text-[#0EA5E9]" />
            <span>
              <strong className="text-[#0B0F17] dark:text-white">amazex®</strong> — A Flagship
              Platform by AEVYOM® Technologies
            </span>
          </div>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="inline-flex items-center gap-1 font-semibold hover:text-[#0B0F17] dark:hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to AEVYOM
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/products/sahajo')}
              className="font-semibold text-[#F97316] hover:underline"
            >
              Switch to Sahajo®
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
