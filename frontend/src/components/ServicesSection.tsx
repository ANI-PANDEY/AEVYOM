import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Cloud,
  Compass,
  Database,
  Layers,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import { ENGINEERING_WORKFLOW_STAGES, SERVICES } from '../data/platformData';
import type { ServiceItem } from '../types';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

const SERVICE_ICONS: Record<string, typeof Sparkles> = {
  'ai-automation': Sparkles,
  'product-engineering': Layers,
  'cloud-devops': Cloud,
  'data-analytics': Database,
  'digital-transformation': RefreshCw,
  'technology-consulting': Compass,
};

const SERVICE_COLORS: Record<string, string> = {
  'ai-automation': '#7C3AED',
  'product-engineering': '#2563EB',
  'cloud-devops': '#0EA5E9',
  'data-analytics': '#10B981',
  'digital-transformation': '#F97316',
  'technology-consulting': '#EC4899',
};

const STAGE_ACCORDION_DETAILS: Record<
  'discover' | 'engineer' | 'scale',
  {
    artifacts: string[];
    outcome: string;
    notes: string;
  }
> = {
  discover: {
    artifacts: [
      'C4 System Topology & Bounded Context Map',
      'Data Lineage & AI Readiness Audit',
      'Security Threat Model & Cost Forecast',
    ],
    outcome: '14-Day Blueprint Sign-Off',
    notes:
      'We align business KPIs with explicit API contracts, database schemas, and deterministic AI guardrails before writing production code.',
  },
  engineer: {
    artifacts: [
      'Type-Safe Services & Modular UI Systems',
      'Amazex® Agentic Workflows & Tool Connectors',
      'Automated Integration & Regression Suites',
    ],
    outcome: '3.2× Faster Release Cadence',
    notes:
      'Cross-functional pods ship weekly production increments behind feature flags with full OpenTelemetry tracing and CI/CD gates.',
  },
  scale: {
    artifacts: [
      'Multi-Region Kubernetes & Terraform IaC',
      'FinOps Rightsizing & Semantic Caching',
      '24/7 SLO Dashboards & Zero-Downtime Failover',
    ],
    outcome: '99.99% Multi-AZ Uptime',
    notes:
      'Continuous performance profiling, automated autoscaling, and executive telemetry keep platforms resilient as transaction volume grows.',
  },
};

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeStage, setActiveStage] = useState<'all' | 'discover' | 'engineer' | 'scale'>('all');
  const [expandedStage, setExpandedStage] = useState<'discover' | 'engineer' | 'scale' | null>(null);

  const handleStageClick = (stageId: 'discover' | 'engineer' | 'scale') => {
    setExpandedStage((prev) => (prev === stageId ? null : stageId));
    setActiveStage((prev) => (prev === stageId ? 'all' : stageId));
  };

  return (
    <section
      id="services"
      className="border-b border-[#E2DDD2] dark:border-slate-800/80 bg-[#F8F6F0] dark:bg-[#07090F] bg-architectural-grid py-20 sm:py-24 transition-colors"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="font-mono text-xs font-semibold tracking-[0.2em] text-[#6D28D9] dark:text-[#A78BFA] uppercase">
              WHAT WE DO
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.03em] text-[#0B0F17] dark:text-[#F8FAFC] sm:text-4xl lg:text-[44px]">
              Build. Modernize. Scale.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
              From AI and automation to cloud and platform engineering, we turn business goals into
              lasting technology solutions.
            </p>
          </div>
        </div>

        {/* Interactive Expandable Engineering Process Accordion */}
        <div className="mt-10 rounded-2xl border border-[#E2DDD2] dark:border-slate-800 bg-white dark:bg-[#0E1422] p-4 sm:p-6 shadow-architectural">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-semibold tracking-wider text-slate-500 dark:text-slate-400">
              ENGINEERING PROCESS ACCORDION — EXPAND A STAGE TO INSPECT DELIVERABLES
            </span>
            {activeStage !== 'all' && (
              <button
                type="button"
                onClick={() => setActiveStage('all')}
                className="font-mono text-[11px] font-semibold text-[#6D28D9] dark:text-[#A78BFA] hover:underline"
              >
                SHOW ALL 6 SERVICES
              </button>
            )}
          </div>

          <div className="space-y-2.5">
            {ENGINEERING_WORKFLOW_STAGES.map((stage) => {
              const isExpanded = expandedStage === stage.id;
              const isFiltering = activeStage === stage.id;
              const details = STAGE_ACCORDION_DETAILS[stage.id];
              return (
                <div
                  key={stage.id}
                  className={`rounded-xl border transition-colors ${
                    isExpanded
                      ? 'border-[#6D28D9]/50 dark:border-[#7C3AED]/60 bg-[#FAF9F5] dark:bg-[#0B0F19]'
                      : 'border-[#E2DDD2] dark:border-slate-800 bg-white dark:bg-[#0E1422]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleStageClick(stage.id)}
                    aria-expanded={isExpanded}
                    className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-mono text-xs font-bold px-2 py-0.5 rounded-md ${
                          isExpanded
                            ? 'bg-[#6D28D9] text-white'
                            : 'bg-[#F3F0E8] dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {stage.step}
                      </span>
                      <div>
                        <div className="text-sm font-bold text-[#0B0F17] dark:text-white">
                          {stage.title}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {stage.subtitle}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="hidden sm:inline font-mono text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                        {stage.latency}
                      </span>
                      {isFiltering && (
                        <span className="hidden md:inline rounded-full bg-[#6D28D9]/10 dark:bg-[#7C3AED]/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#6D28D9] dark:text-[#A78BFA]">
                          FILTERED
                        </span>
                      )}
                      <ChevronDown
                        className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180 text-[#6D28D9] dark:text-[#A78BFA]' : ''
                        }`}
                      />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: 'easeOut' }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[#E2DDD2]/80 dark:border-slate-800 px-4 py-4 grid grid-cols-1 gap-4 md:grid-cols-12">
                          <div className="md:col-span-6 space-y-2">
                            <div className="font-mono text-[10px] font-semibold tracking-wider text-slate-500 dark:text-slate-400 uppercase">
                              ENGINEERING ARTIFACTS
                            </div>
                            {details.artifacts.map((art) => (
                              <div
                                key={art}
                                className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300"
                              >
                                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#6D28D9] dark:text-[#A78BFA]" />
                                <span>{art}</span>
                              </div>
                            ))}
                          </div>
                          <div className="md:col-span-6 flex flex-col justify-between rounded-xl border border-[#E2DDD2] dark:border-slate-800 bg-white dark:bg-[#0E1422] p-3.5">
                            <div>
                              <div className="font-mono text-[10px] font-semibold text-[#0EA5E9] uppercase">
                                STAGE OUTCOME • {details.outcome}
                              </div>
                              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                                {details.notes}
                              </p>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* 2x3 Service Cards Grid with Bold Directional Badges (↗) */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[service.id] ?? Sparkles;
            const accent = SERVICE_COLORS[service.id] ?? '#6D28D9';
            const dimmed = activeStage !== 'all' && service.stage !== activeStage;
            return (
              <motion.button
                key={service.id}
                type="button"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                onClick={() => onSelectService(service)}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border bg-white dark:bg-[#0E1422] p-6 text-left transition-all duration-200 ${
                  dimmed
                    ? 'border-[#E2DDD2]/70 dark:border-slate-800/50 opacity-45'
                    : 'border-[#E2DDD2] dark:border-slate-800 shadow-architectural hover:-translate-y-0.5 hover:shadow-elevated'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] opacity-85 transition-opacity group-hover:opacity-100"
                  style={{ backgroundColor: accent }}
                />

                <div>
                  <div className="flex items-center justify-between pt-1">
                    <div
                      className="flex h-11 w-11 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-105"
                      style={{
                        borderColor: `${accent}35`,
                        backgroundColor: `${accent}14`,
                        color: accent,
                      }}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2DDD2] dark:border-slate-700 bg-[#FAF9F5] dark:bg-slate-900 text-slate-600 dark:text-slate-300 group-hover:border-transparent group-hover:text-white transition-colors"
                      style={{ ['--hover-bg' as string]: accent }}
                    >
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>

                  <div className="mt-4 font-mono text-[10px] font-semibold tracking-wider" style={{ color: accent }}>
                    {service.telemetryLabel}
                  </div>
                  <h3 className="mt-1 text-xl font-bold tracking-tight text-[#0B0F17] dark:text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {service.tagline}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#E2DDD2]/70 dark:border-slate-800 pt-4">
                  <span className="font-mono text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {service.telemetryValue}
                  </span>
                  <span
                    className="inline-flex items-center gap-1 text-xs font-bold"
                    style={{ color: accent }}
                  >
                    Architecture
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
