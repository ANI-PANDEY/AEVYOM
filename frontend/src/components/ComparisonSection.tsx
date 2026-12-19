import { Check, X, Sparkles, ArrowUpRight } from 'lucide-react';

interface ComparisonSectionProps {
  onBookArchitectureReview: () => void;
}

const COMPARISON_ROWS = [
  {
    dimension: 'Deployment Speed',
    legacy: '6–12 months of brittle custom glue code & manual QA',
    aevyom: 'Weeks to production using Amazex® & Sahajo® modular cores',
  },
  {
    dimension: 'System Integration',
    legacy: 'Siloed ERP, POS, CRM & spreadsheets with nightly CSV syncs',
    aevyom: 'Unified event-driven mesh & real-time API/CDC orchestration',
  },
  {
    dimension: 'Real-Time Visibility',
    legacy: 'Stale 24-hour batch reports & reactive incident firefighting',
    aevyom: 'Sub-120ms live telemetry, ATP ledgers & anomaly alerts',
  },
  {
    dimension: 'Scalability',
    legacy: 'Monolithic bottlenecks requiring costly vertical over-provisioning',
    aevyom: 'Multi-region cloud-native autoscaling with 99.99% uptime SLA',
  },
  {
    dimension: 'Maintenance & AI Governance',
    legacy: 'Unbounded scripts, zero audit trails & fragile vendor lock-in',
    aevyom: 'Policy-gated AI agents, FinOps telemetry & SOC2-ready audits',
  },
];

export function ComparisonSection({ onBookArchitectureReview }: ComparisonSectionProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#E2DDD2] dark:border-slate-800/80 bg-[#FAF9F5] dark:bg-[#07090F] py-20 sm:py-24 transition-colors">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="font-mono text-xs font-semibold tracking-[0.2em] text-[#6D28D9] dark:text-[#A78BFA] uppercase">
              ARCHITECTURAL BENCHMARK
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.03em] text-[#0B0F17] dark:text-[#F8FAFC] sm:text-4xl">
              Why AEVYOM vs. Traditional Approach
            </h2>
          </div>

          <button
            type="button"
            onClick={onBookArchitectureReview}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2DDD2] dark:border-slate-700 bg-white dark:bg-[#0E1422] px-4 py-2.5 text-xs font-bold text-[#0B0F17] dark:text-white shadow-sm hover:border-[#6D28D9]/40 transition-colors"
          >
            Request Architecture Audit
            <ArrowUpRight className="h-3.5 w-3.5 text-[#6D28D9] dark:text-[#A78BFA]" />
          </button>
        </div>

        {/* Mobile Stacked Comparison Cards */}
        <div className="mt-8 space-y-3.5 md:hidden">
          {COMPARISON_ROWS.map((row) => (
            <div
              key={row.dimension}
              className="rounded-2xl border border-[#E2DDD2] dark:border-slate-800 bg-white dark:bg-[#0E1422] p-4 shadow-architectural space-y-3"
            >
              <div className="font-mono text-xs font-bold tracking-wider text-[#0B0F17] dark:text-white uppercase border-b border-[#E2DDD2]/70 dark:border-slate-800 pb-2">
                {row.dimension}
              </div>
              <div className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-400">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400">
                  <X className="h-3 w-3" />
                </span>
                <div>
                  <div className="font-mono text-[10px] font-semibold text-slate-400 uppercase mb-0.5">
                    Legacy Approach
                  </div>
                  <span>{row.legacy}</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5 rounded-xl bg-[#6D28D9]/[0.04] dark:bg-[#7C3AED]/[0.08] p-2.5 text-xs font-medium text-[#0B0F17] dark:text-slate-100">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-400">
                  <Check className="h-3 w-3" />
                </span>
                <div>
                  <div className="font-mono text-[10px] font-semibold text-[#6D28D9] dark:text-[#A78BFA] uppercase mb-0.5">
                    AEVYOM Platform
                  </div>
                  <span>{row.aevyom}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Comparison Matrix */}
        <div className="relative mt-10 hidden md:block overflow-hidden rounded-2xl border border-[#E2DDD2] dark:border-slate-800 bg-white dark:bg-[#0E1422] shadow-architectural">

          <div className="relative z-10 overflow-x-auto">
            <table className="w-full min-w-[680px] text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E2DDD2] dark:border-slate-800 bg-[#F3F0E8]/70 dark:bg-[#0B0F19]">
                  <th className="py-4 px-6 font-mono text-[11px] font-semibold tracking-wider text-slate-500 dark:text-slate-400 uppercase w-[22%]">
                    Dimension
                  </th>
                  <th className="py-4 px-6 font-mono text-[11px] font-semibold tracking-wider text-slate-500 dark:text-slate-400 uppercase w-[36%]">
                    Legacy / Fragmented Setup
                  </th>
                  <th className="py-4 px-6 font-mono text-[11px] font-semibold tracking-wider text-[#6D28D9] dark:text-[#A78BFA] uppercase w-[42%]">
                    <span className="inline-flex items-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5" />
                      AEVYOM Engineering &amp; Platforms (Amazex® / Sahajo®)
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2DDD2]/70 dark:divide-slate-800/80">
                {COMPARISON_ROWS.map((row) => (
                  <tr
                    key={row.dimension}
                    className="transition-colors hover:bg-[#FAF9F5]/80 dark:hover:bg-slate-900/40"
                  >
                    <td className="py-4 px-6 text-sm font-bold text-[#0B0F17] dark:text-white">
                      {row.dimension}
                    </td>
                    <td className="py-4 px-6 text-sm text-slate-600 dark:text-slate-400">
                      <div className="flex items-start gap-2.5">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400">
                          <X className="h-3 w-3" />
                        </span>
                        <span>{row.legacy}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-sm font-medium text-[#0B0F17] dark:text-slate-100 bg-[#6D28D9]/[0.025] dark:bg-[#7C3AED]/[0.06]">
                      <div className="flex items-start gap-2.5">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-400">
                          <Check className="h-3 w-3" />
                        </span>
                        <span>{row.aevyom}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
