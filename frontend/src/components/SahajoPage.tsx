import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Layers,
  PackageCheck,
  Receipt,
  ShoppingBag,
  Store,
  Truck,
} from 'lucide-react';
import { ProductTopBar } from './ProductTopBar';
import { SahajoMark } from './BrandLogo';
import type { AppRoute } from '../lib/router';
import type { AppointmentFocus } from '../types';

interface SahajoPageProps {
  onNavigate: (route: AppRoute) => void;
  onBookAppointment: (focus: AppointmentFocus) => void;
  onRequestDemo: (interest: string) => void;
}

const WORKFLOW_STEPS = [
  {
    id: 'pos',
    step: 'STEP 01',
    title: '42ms Edge POS Billing',
    metric: 'Offline-Resilient',
    summary:
      'Fast counter checkout, barcode/QR scanning, split payments, and omnichannel order capture that keep working even if internet drops.',
    bullets: [
      'Keyboard-first billing & thermal receipt printing in < 1 second',
      'Automatic local queue with conflict-free sync upon reconnect',
      'Supports retail counters, B2B dealer desks & mobile sales reps',
    ],
  },
  {
    id: 'inventory',
    step: 'STEP 02',
    title: 'Sub-50ms Multi-Store Inventory Sync',
    metric: '99.98% Stock Accuracy',
    summary:
      'Every sale, return, and inter-warehouse transfer appends to a real-time stock ledger—eliminating phantom stockouts across branches.',
    bullets: [
      'Live Available-to-Promise (ATP) visibility across stores & hubs',
      'Batch, serial, expiry & variant matrix tracking out of the box',
      'One-click inter-branch stock transfer & dispatch reconciliation',
    ],
  },
  {
    id: 'erp',
    step: 'STEP 03',
    title: 'GST Ledger & Warehouse Transfers',
    metric: '3.1× Scale Velocity',
    summary:
      'Automated GST/tax invoicing, supplier purchase orders, credit-limit checks, and SKU-level margin analytics in one unified ERP.',
    bullets: [
      'Automated e-Invoice, e-Way bill & HSN/SAC tax compliance',
      'Low-stock reorder triggers that draft supplier POs automatically',
      'Real-time P&L, cashflow, and store-wise profitability dashboards',
    ],
  },
];

const MODULES = [
  {
    icon: Store,
    title: 'Edge POS & Barcode Billing',
    desc: 'High-speed counter checkout with offline resilience, custom price lists, and instant loyalty capture.',
    tag: 'RETAIL EDGE',
    color: '#F97316',
  },
  {
    icon: Boxes,
    title: 'Multi-Branch Inventory & Transfers',
    desc: 'Real-time stock ledger synchronizing warehouses, dark stores, and retail outlets in under 50ms.',
    tag: 'STOCK LEDGER',
    color: '#10B981',
  },
  {
    icon: Receipt,
    title: 'B2B Wholesale & GST Ledger',
    desc: 'Automated B2B invoicing, dealer credit-aging gates, GST filings, and double-entry accounting.',
    tag: 'FINANCE & TAX',
    color: '#EA580C',
  },
  {
    icon: Truck,
    title: 'Supplier POs & Low-Stock AI',
    desc: 'Predictive reorder alerts, vendor lead-time tracking, and automated purchase order generation.',
    tag: 'PROCUREMENT',
    color: '#0EA5E9',
  },
];

const INDUSTRY_FITS = [
  {
    icon: ShoppingBag,
    name: 'Multi-Location Retail',
    kpi: '3.1× Expansion Speed',
    desc: 'Onboard new stores in 48 hours with centralized catalogs, pricing, and live stock sync.',
  },
  {
    icon: PackageCheck,
    name: 'Distribution & Wholesale',
    kpi: '2.4× Order Throughput',
    desc: 'Manage dealer tiers, credit limits, split-warehouse fulfillment, and e-Way bills effortlessly.',
  },
  {
    icon: Layers,
    name: 'D2C & Omnichannel Brands',
    kpi: '-64% Stockouts',
    desc: 'Unify online storefronts, physical retail counters, and 3PL warehouses on one ledger.',
  },
];

export function SahajoPage({
  onNavigate,
  onBookAppointment,
  onRequestDemo,
}: SahajoPageProps) {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const currentStep = WORKFLOW_STEPS[activeStepIdx];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F6F0] dark:bg-[#07090F] text-[#0B0F17] dark:text-[#F8FAFC] transition-colors">
      <ProductTopBar
        product="sahajo"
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
            className="pointer-events-none absolute -top-24 right-0 h-[440px] w-[440px] rounded-full bg-gradient-to-br from-[#F97316]/15 via-[#10B981]/10 to-transparent blur-3xl"
          />

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#F97316]/30 bg-[#F97316]/10 px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-[#EA580C] dark:text-[#FB923C]">
                  <Layers className="h-3.5 w-3.5" />
                  SAHAJO® — UNIFIED BUSINESS OPERATIONS OS
                </div>

                <h1 className="mt-6 text-4xl font-extrabold tracking-[-0.035em] text-[#0B0F17] dark:text-white sm:text-5xl lg:text-[56px] lg:leading-[1.06]">
                  POS, Inventory &amp; ERP in{' '}
                  <span className="bg-gradient-to-r from-[#F97316] via-[#EA580C] to-[#10B981] bg-clip-text text-transparent">
                    Real-Time Sync.
                  </span>
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
                  Replace fragmented billing, warehouse spreadsheets, and accounting tools with an
                  offline-resilient cloud operations OS built for retail, wholesale, and
                  multi-location scale.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onBookAppointment('sahajo')}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#F97316] to-[#EA580C] px-6 py-3.5 text-sm font-bold text-white shadow-md hover:brightness-110 transition-all"
                  >
                    <Calendar className="h-4 w-4" />
                    Book Sahajo Appointment
                  </button>

                  <button
                    type="button"
                    onClick={() => onRequestDemo('Sahajo® Business Operations OS')}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#E2DDD2] dark:border-slate-700 bg-white dark:bg-[#0E1422] px-6 py-3.5 text-sm font-bold text-[#0B0F17] dark:text-white hover:border-[#F97316]/50 transition-colors"
                  >
                    Start Trial / Demo
                    <ArrowRight className="h-4 w-4 text-[#F97316]" />
                  </button>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-[#E2DDD2] dark:border-slate-800 pt-5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  <span>42MS EDGE POS</span>
                  <span>GST &amp; E-INVOICE READY</span>
                  <a
                    href="https://stackpulse-phi.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#F97316] hover:underline"
                  >
                    For more, visit Official Sahajo Site <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              {/* Right: Interactive Operational Flow */}
              <div className="lg:col-span-6">
                <div className="rounded-2xl border border-[#E2DDD2] dark:border-slate-800 bg-white dark:bg-[#0E1422] p-5 sm:p-6 shadow-elevated">
                  <div className="flex items-center justify-between border-b border-[#E2DDD2]/80 dark:border-slate-800 pb-3 mb-4">
                    <span className="font-mono text-[11px] font-semibold text-[#F97316]">
                      SAHAJO_OPERATIONS_LEDGER
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                      <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                      1,000+ NODES SYNCED
                    </span>
                  </div>

                  <div className="space-y-3">
                    {[
                      {
                        step: '01',
                        title: '42ms Edge POS Billing',
                        metric: 'Offline-Ready',
                        color: '#F97316',
                      },
                      {
                        step: '02',
                        title: 'Sub-50ms Multi-Store Inventory Sync',
                        metric: '99.98% Accuracy',
                        color: '#10B981',
                      },
                      {
                        step: '03',
                        title: 'GST Ledger & Warehouse Transfers',
                        metric: 'Auto-Reconciled',
                        color: '#0EA5E9',
                      },
                    ].map((node, idx) => (
                      <button
                        key={node.step}
                        type="button"
                        onClick={() => setActiveStepIdx(idx)}
                        className={`w-full flex items-center justify-between gap-4 rounded-xl border p-4 text-left transition-all ${
                          activeStepIdx === idx
                            ? 'border-[#F97316] bg-[#F97316]/[0.05] dark:bg-[#F97316]/15'
                            : 'border-[#E2DDD2] dark:border-slate-800 bg-[#FAF9F5] dark:bg-[#07090F] hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold text-white"
                            style={{ backgroundColor: node.color }}
                          >
                            {node.step}
                          </span>
                          <div className="text-sm font-bold text-[#0B0F17] dark:text-white">
                            {node.title}
                          </div>
                        </div>
                        <span
                          className="font-mono text-[10px] font-bold px-2.5 py-1 rounded-full"
                          style={{ backgroundColor: `${node.color}18`, color: node.color }}
                        >
                          {node.metric}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Step-by-Step Interactive Workflow Switcher */}
        <section
          id="product-workflow"
          className="border-b border-[#E2DDD2] dark:border-slate-800/80 bg-[#FAF9F5] dark:bg-[#0B0F19] py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="font-mono text-xs font-semibold tracking-[0.2em] text-[#F97316] uppercase">
              OPERATIONAL WORKFLOW
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B0F17] dark:text-white sm:text-4xl">
              Every counter, warehouse, and ledger in lockstep.
            </h2>

            <div className="mt-8 flex flex-wrap gap-2">
              {WORKFLOW_STEPS.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveStepIdx(idx)}
                  className={`rounded-xl border px-4 py-2.5 font-mono text-xs font-bold transition-all ${
                    activeStepIdx === idx
                      ? 'border-[#F97316] bg-[#F97316] text-white shadow-sm'
                      : 'border-[#E2DDD2] dark:border-slate-700 bg-white dark:bg-[#0E1422] text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {s.step} • {s.title}
                </button>
              ))}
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
                    <span className="font-mono text-xs font-bold text-[#F97316]">
                      {currentStep.step} • {currentStep.metric}
                    </span>
                    <h3 className="mt-2 text-2xl font-extrabold text-[#0B0F17] dark:text-white">
                      {currentStep.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                      {currentStep.summary}
                    </p>
                  </div>
                  <div className="lg:col-span-6 space-y-2.5">
                    {currentStep.bullets.map((b) => (
                      <div
                        key={b}
                        className="flex items-start gap-2.5 rounded-xl border border-[#E2DDD2] dark:border-slate-800 bg-[#FAF9F5] dark:bg-[#07090F] p-3.5 text-xs font-medium text-[#0B0F17] dark:text-slate-200"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10B981] mt-0.5" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* Core Modules Grid */}
        <section
          id="product-capabilities"
          className="border-b border-[#E2DDD2] dark:border-slate-800/80 bg-[#F8F6F0] dark:bg-[#07090F] py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="font-mono text-xs font-semibold tracking-[0.2em] text-[#F97316] uppercase">
              CORE MODULES
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B0F17] dark:text-white sm:text-4xl">
              Everything required to run modern commerce &amp; ERP.
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {MODULES.map((mod) => (
                <div
                  key={mod.title}
                  className="rounded-2xl border border-[#E2DDD2] dark:border-slate-800 bg-white dark:bg-[#0E1422] p-6 shadow-architectural"
                >
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-xl"
                    style={{ backgroundColor: `${mod.color}16`, color: mod.color }}
                  >
                    <mod.icon className="h-5 w-5" />
                  </div>
                  <div
                    className="mt-4 font-mono text-[10px] font-bold tracking-wider"
                    style={{ color: mod.color }}
                  >
                    {mod.tag}
                  </div>
                  <h3 className="mt-1 text-lg font-bold text-[#0B0F17] dark:text-white">
                    {mod.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {mod.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Industry Fit */}
            <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
              {INDUSTRY_FITS.map((fit) => (
                <div
                  key={fit.name}
                  className="rounded-2xl border border-[#E2DDD2] dark:border-slate-800 bg-[#FAF9F5] dark:bg-[#0B0F19] p-6"
                >
                  <div className="flex items-center justify-between">
                    <fit.icon className="h-5 w-5 text-[#F97316]" />
                    <span className="font-mono text-[11px] font-bold text-[#10B981]">
                      {fit.kpi}
                    </span>
                  </div>
                  <h4 className="mt-3 text-base font-bold text-[#0B0F17] dark:text-white">
                    {fit.name}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {fit.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="bg-white dark:bg-[#0B0F19] py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl bg-gradient-to-r from-[#F97316] via-[#EA580C] to-[#10B981] p-8 sm:p-12 text-white shadow-elevated flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="font-mono text-xs font-semibold tracking-wider text-white/85 uppercase">
                  DEPLOY SAHAJO®
                </div>
                <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold">
                  Unify your POS, inventory, and ERP operations today.
                </h2>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => onBookAppointment('sahajo')}
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#0B0F17] hover:bg-slate-100"
                >
                  <Calendar className="h-4 w-4 text-[#F97316]" />
                  Book Sahajo Appointment
                </button>
                <a
                  href="https://stackpulse-phi.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/40 bg-white/10 px-5 py-3 text-sm font-bold text-white hover:bg-white/20"
                >
                  Official Website
                  <ExternalLink className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('/products/amazex')}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/40 bg-white/10 px-5 py-3 text-sm font-bold text-white hover:bg-white/20"
                >
                  Explore Amazex®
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
            <SahajoMark size={20} />
            <span>
              <strong className="text-[#0B0F17] dark:text-white">sahajo®</strong> — A Flagship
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
              onClick={() => onNavigate('/products/amazex')}
              className="font-semibold text-[#0EA5E9] hover:underline"
            >
              Switch to Amazex®
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
