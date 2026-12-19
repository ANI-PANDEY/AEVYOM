import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Building,
  Factory,
  HeartPulse,
  Landmark,
  PackageCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { INDUSTRIES } from '../data/platformData';

const INDUSTRY_ICONS: Record<string, typeof ShoppingBag> = {
  'retail-commerce': ShoppingBag,
  manufacturing: Factory,
  'logistics-supply-chain': Truck,
  healthcare: HeartPulse,
  'financial-services': Landmark,
  'distribution-wholesale': PackageCheck,
};

const INDUSTRY_COLORS: Record<string, string> = {
  'retail-commerce': '#F97316',
  manufacturing: '#6D28D9',
  'logistics-supply-chain': '#0EA5E9',
  healthcare: '#10B981',
  'financial-services': '#2563EB',
  'distribution-wholesale': '#EC4899',
};

interface IndustriesSectionProps {
  onConsultIndustry: (industryName: string) => void;
}

export function IndustriesSection({ onConsultIndustry }: IndustriesSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(INDUSTRIES[0].id);
  const activeIndustry = INDUSTRIES.find((i) => i.id === selectedId) ?? INDUSTRIES[0];
  const activeColor = INDUSTRY_COLORS[activeIndustry.id] ?? '#6D28D9';

  return (
    <section
      id="industries"
      className="border-b border-[#E2DDD2] dark:border-slate-800/80 bg-[#F8F6F0] dark:bg-[#07090F] bg-architectural-grid py-20 sm:py-24 transition-colors"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="font-mono text-xs font-semibold tracking-[0.2em] text-[#6D28D9] dark:text-[#A78BFA] uppercase">
              INDUSTRIES
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.03em] text-[#0F172A] dark:text-white sm:text-4xl">
              Solutions for key industries.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onConsultIndustry(activeIndustry.name)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6D28D9] dark:text-[#A78BFA] hover:opacity-80"
          >
            View All Industries
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* 6 Interactive Industry Modules Strip */}
        <div className="mt-8 sm:mt-10 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-6">
          {INDUSTRIES.map((industry) => {
            const Icon = INDUSTRY_ICONS[industry.id] ?? Building;
            const color = INDUSTRY_COLORS[industry.id] ?? '#6D28D9';
            const isSelected = industry.id === selectedId;
            return (
              <button
                key={industry.id}
                type="button"
                onClick={() => setSelectedId(industry.id)}
                className={`group flex flex-col justify-between rounded-xl border p-4 text-left transition-all ${
                  isSelected
                    ? 'bg-white dark:bg-[#0B1120] shadow-architectural'
                    : 'border-slate-200 dark:border-slate-800 bg-white/75 dark:bg-[#0B1120]/60 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-white dark:hover:bg-[#0B1120]'
                }`}
                style={
                  isSelected
                    ? {
                        borderColor: color,
                        boxShadow: `0 6px 20px -6px ${color}30`,
                      }
                    : undefined
                }
              >
                <div className="flex items-center justify-between">
                  <div
                    className="flex h-9 w-9 items-center justify-center rounded-lg border transition-colors"
                    style={
                      isSelected
                        ? {
                            borderColor: `${color}40`,
                            backgroundColor: color,
                            color: '#FFFFFF',
                          }
                        : {
                            borderColor: `${color}28`,
                            backgroundColor: `${color}12`,
                            color,
                          }
                    }
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: isSelected ? color : '#CBD5E1' }}
                  />
                </div>
                <div className="mt-4">
                  <div className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                    {industry.name}
                  </div>
                  <div className="mt-1 font-mono text-[10px] font-medium text-slate-500 dark:text-slate-400">
                    {industry.kpi}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Industry Workflow Blueprint */}
        <div className="mt-6 rounded-2xl border border-[#E2DDD2] dark:border-slate-800 bg-white dark:bg-[#0E1422] p-6 sm:p-8 shadow-architectural">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndustry.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
            >
              <div className="flex flex-col gap-3 border-b border-slate-100 dark:border-slate-800 pb-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div
                    className="font-mono text-[11px] font-semibold tracking-wider uppercase"
                    style={{ color: activeColor }}
                  >
                    LIVE INDUSTRY WORKFLOW BLUEPRINT • {activeIndustry.name}
                  </div>
                  <h3 className="mt-1 text-xl font-bold text-[#0F172A] dark:text-white">
                    {activeIndustry.blueprintTitle}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    {activeIndustry.shortDesc}
                  </p>
                </div>
                <div className="shrink-0 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-4 py-2.5">
                  <div className="font-mono text-[10px] text-slate-400">MEASURED IMPACT</div>
                  <div className="font-mono text-sm font-bold" style={{ color: activeColor }}>
                    {activeIndustry.kpi}
                  </div>
                </div>
              </div>

              {/* 4-Node Operational Pipeline */}
              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-4">
                {activeIndustry.pipeline.map((step, index) => (
                  <div
                    key={step.node}
                    className="relative rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/70 p-4"
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="font-mono text-[11px] font-bold"
                        style={{ color: activeColor }}
                      >
                        NODE 0{index + 1}
                      </span>
                      <span className="font-mono text-[10px] font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-2 py-0.5 rounded-full">
                        {step.latency}
                      </span>
                    </div>
                    <div className="mt-2.5 text-sm font-bold text-slate-900 dark:text-white">
                      {step.node}
                    </div>
                    <div className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                      {step.role}
                    </div>

                    {index < activeIndustry.pipeline.length - 1 && (
                      <div
                        aria-hidden="true"
                        className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 h-6 w-6 items-center justify-center rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-400"
                      >
                        <ArrowRight className="h-3 w-3" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
