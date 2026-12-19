import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Calendar,
  Cpu,
  Globe2,
  Layers,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react';

interface CaseStudyBannerProps {
  onReadCaseStudy: (slug: string) => void;
  onExploreWhoWeAre: () => void;
  onBookStrategyCall: () => void;
  onNavigate?: (route: import('../lib/router').AppRoute) => void;
}

type ShowcaseView = 'who-we-are' | 'what-we-provide' | 'proven-impact';

const PILLARS: { id: ShowcaseView; label: string; tag: string }[] = [
  { id: 'who-we-are', label: 'Who We Are', tag: '01' },
  { id: 'what-we-provide', label: 'What We Provide', tag: '02' },
  { id: 'proven-impact', label: 'Proven Impact', tag: '03' },
];

export function CaseStudyBanner({
  onReadCaseStudy,
  onExploreWhoWeAre,
  onBookStrategyCall,
  onNavigate,
}: CaseStudyBannerProps) {
  const [activeView, setActiveView] = useState<ShowcaseView>('who-we-are');
  const [userInteracted, setUserInteracted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (userInteracted || isHovered) return;
    const timer = setInterval(() => {
      setActiveView((prev) => {
        if (prev === 'who-we-are') return 'what-we-provide';
        if (prev === 'what-we-provide') return 'proven-impact';
        return 'who-we-are';
      });
    }, 4500);
    return () => clearInterval(timer);
  }, [userInteracted, isHovered]);

  const handleSelectPillar = (view: ShowcaseView) => {
    setUserInteracted(true);
    setActiveView(view);
  };

  return (
    <section
      className="border-b border-[#E2DDD2] dark:border-slate-800/80 bg-[#FAF9F5] dark:bg-[#0B0F19] py-16 sm:py-20 transition-colors"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[#E2DDD2] dark:border-slate-800 bg-white dark:bg-[#0E1422] shadow-elevated transition-colors">
          {/* Subtle top-right & bottom-left brand washes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#6D28D9]/10 dark:bg-[#7C3AED]/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-[#0EA5E9]/10 dark:bg-[#0EA5E9]/10 blur-3xl"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Column: Clear Brand Identity & Value Proposition */}
            <div className="p-5 sm:p-10 lg:col-span-6 lg:p-12 flex flex-col justify-between">
              <div>
                <div className="font-mono text-xs font-semibold tracking-[0.2em] text-[#6D28D9] dark:text-[#A78BFA] uppercase">
                  — WHO WE ARE &amp; WHAT WE BUILD
                </div>

                <h2 className="mt-4 text-2xl font-extrabold tracking-[-0.03em] text-[#0B0F17] dark:text-white sm:text-3xl lg:text-[34px] lg:leading-[1.16]">
                  Engineering intelligent software &amp; flagship platforms that power modern
                  enterprises.
                </h2>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  AEVYOM Technologies combines deep custom engineering with ready-to-deploy
                  platforms—<strong className="text-[#0EA5E9]">Amazex®</strong> for enterprise AI
                  and <strong className="text-[#F97316]">Sahajo®</strong> for unified business
                  operations.
                </p>

                {/* Interactive Pillar Pills */}
                <div className="mt-7 flex flex-wrap gap-2">
                  {PILLARS.map((pillar) => {
                    const isSelected = activeView === pillar.id;
                    return (
                      <button
                        key={pillar.id}
                        type="button"
                        onClick={() => handleSelectPillar(pillar.id)}
                        className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition-all ${
                          isSelected
                            ? 'border-[#6D28D9] bg-[#6D28D9] text-white shadow-sm'
                            : 'border-[#E2DDD2] dark:border-slate-700 bg-[#FAF9F5] dark:bg-slate-900/70 text-slate-700 dark:text-slate-300 hover:border-[#6D28D9]/40'
                        }`}
                      >
                        <span
                          className={`font-mono text-[10px] ${
                            isSelected ? 'text-white/80' : 'text-slate-400'
                          }`}
                        >
                          {pillar.tag}
                        </span>
                        {pillar.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Primary & Secondary CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3 pt-6 border-t border-[#E2DDD2]/70 dark:border-slate-800">
                <button
                  type="button"
                  onClick={onExploreWhoWeAre}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0B0F17] dark:bg-white px-5 py-3 text-sm font-bold text-white dark:text-[#0B0F17] shadow-sm hover:opacity-90 transition-opacity"
                >
                  Explore Who We Are
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={onBookStrategyCall}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#E2DDD2] dark:border-slate-700 bg-[#FAF9F5] dark:bg-slate-900 px-5 py-3 text-sm font-bold text-[#0B0F17] dark:text-white hover:border-[#6D28D9]/50 transition-colors"
                >
                  <Calendar className="h-4 w-4 text-[#6D28D9] dark:text-[#A78BFA]" />
                  Book Strategy Call
                </button>
              </div>
            </div>

            {/* Right Column: Interactive Live Ecosystem Panel */}
            <div className="lg:col-span-6 border-t lg:border-t-0 lg:border-l border-[#E2DDD2] dark:border-slate-800 bg-[#F3F0E8]/60 dark:bg-[#07090F]/70 p-4 sm:p-8 lg:p-10 flex flex-col justify-center">
              <div className="min-h-[280px] sm:min-h-[340px] flex flex-col justify-between rounded-2xl border border-[#E2DDD2] dark:border-slate-800 bg-white/95 dark:bg-[#0B1120]/95 p-4 sm:p-6 shadow-architectural">
                <div className="flex items-center justify-between border-b border-[#E2DDD2]/70 dark:border-slate-800 pb-3 mb-4">
                  <span className="font-mono text-[10px] font-semibold tracking-wider text-[#6D28D9] dark:text-[#A78BFA] uppercase">
                    {activeView === 'who-we-are' && '01 • COMPANY DNA & STUDIO'}
                    {activeView === 'what-we-provide' && '02 • UNIFIED ECOSYSTEM STACK'}
                    {activeView === 'proven-impact' && '03 • PROVEN ENTERPRISE IMPACT'}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    LIVE PANEL
                  </span>
                </div>

                <div className="flex-1 flex flex-col justify-center">
                  <AnimatePresence mode="wait">
                    {activeView === 'who-we-are' && (
                      <motion.div
                        key="who-we-are"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.22 }}
                        className="space-y-3"
                      >
                        <div className="rounded-xl border border-[#E2DDD2] dark:border-slate-800 bg-[#FAF9F5] dark:bg-[#0E1422] p-4 flex items-start gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0EA5E9]/15 text-[#0EA5E9]">
                            <Sparkles className="h-4 w-4" />
                          </div>
                          <div>
                            <div className="text-sm font-bold text-[#0B0F17] dark:text-white">
                              Product Innovation Lab
                            </div>
                            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                              Flagship enterprise operating systems: <strong>Amazex®</strong> (AI
                              Agents) &amp; <strong>Sahajo®</strong> (Unified ERP, POS &amp;
                              Commerce).
                            </p>
                          </div>
                        </div>

                        <div className="rounded-xl border border-[#E2DDD2] dark:border-slate-800 bg-[#FAF9F5] dark:bg-[#0E1422] p-4 flex items-start gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#6D28D9]/15 text-[#6D28D9] dark:text-[#A78BFA]">
                            <Cpu className="h-4 w-4" />
                          </div>
                          <div>
                            <div className="text-sm font-bold text-[#0B0F17] dark:text-white">
                              Enterprise Engineering Studio
                            </div>
                            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                              Custom AI pipelines, cloud-native platforms, real-time data ledgers,
                              and full-stack digital modernization.
                            </p>
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-2 pt-1">
                          {[
                            { icon: Globe2, label: '100+ Engineers' },
                            { icon: ShieldCheck, label: 'Enterprise Security' },
                            { icon: Layers, label: 'E2E Ownership' },
                          ].map((badge) => (
                            <div
                              key={badge.label}
                              className="rounded-lg border border-[#E2DDD2] dark:border-slate-800 bg-white dark:bg-slate-900 p-2.5 text-center"
                            >
                              <badge.icon className="mx-auto h-4 w-4 text-[#6D28D9] dark:text-[#A78BFA]" />
                              <div className="mt-1 font-mono text-[10px] font-semibold text-[#0B0F17] dark:text-slate-200">
                                {badge.label}
                              </div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {activeView === 'what-we-provide' && (
                      <motion.div
                        key="what-we-provide"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.22 }}
                        className="space-y-3"
                      >
                        {/* Top Source Node */}
                        <div className="rounded-xl border border-[#E2DDD2] dark:border-slate-700 bg-[#FAF9F5] dark:bg-slate-900 px-4 py-2.5 text-center">
                          <span className="font-mono text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                            INPUT LAYER
                          </span>
                          <div className="text-xs font-bold text-[#0B0F17] dark:text-white">
                            Client Operations, Legacy ERPs &amp; Multi-Location Data
                          </div>
                        </div>

                        {/* Animated SVG Connector Pulses */}
                        <svg viewBox="0 0 400 32" className="w-full h-7 overflow-visible">
                          <path
                            d="M 200 0 L 200 14 M 70 14 L 330 14 M 70 14 L 70 32 M 200 14 L 200 32 M 330 14 L 330 32"
                            fill="none"
                            stroke="#6D28D9"
                            strokeOpacity="0.4"
                            strokeWidth="1.5"
                            strokeDasharray="4 3"
                          />
                          {[
                            'M 200 0 L 200 14 L 70 14 L 70 32',
                            'M 200 0 L 200 32',
                            'M 200 0 L 200 14 L 330 14 L 330 32',
                          ].map((pathD, i) => (
                            <motion.circle
                              key={pathD}
                              r="3"
                              fill={i === 0 ? '#0EA5E9' : i === 1 ? '#F97316' : '#6D28D9'}
                              animate={{ offsetDistance: ['0%', '100%'] }}
                              transition={{
                                duration: 1.8,
                                delay: i * 0.25,
                                repeat: Infinity,
                                ease: 'linear',
                              }}
                              style={{ offsetPath: `path("${pathD}")` }}
                            />
                          ))}
                        </svg>

                        {/* 3 Ecosystem Core Nodes */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          <button
                            type="button"
                            onClick={() => onNavigate?.('/products/amazex')}
                            className="rounded-xl border border-[#0EA5E9]/40 bg-[#0EA5E9]/[0.06] dark:bg-[#0EA5E9]/15 p-3 text-left hover:border-[#0EA5E9] transition-colors"
                          >
                            <div className="font-mono text-[10px] font-bold text-[#0EA5E9]">
                              AMAZEX® →
                            </div>
                            <div className="mt-1 text-xs font-bold text-[#0B0F17] dark:text-white">
                              AI Agents &amp; Automation
                            </div>
                          </button>
                          <button
                            type="button"
                            onClick={() => onNavigate?.('/products/sahajo')}
                            className="rounded-xl border border-[#F97316]/40 bg-[#F97316]/[0.06] dark:bg-[#F97316]/15 p-3 text-left hover:border-[#F97316] transition-colors"
                          >
                            <div className="font-mono text-[10px] font-bold text-[#F97316]">
                              SAHAJO® →
                            </div>
                            <div className="mt-1 text-xs font-bold text-[#0B0F17] dark:text-white">
                              ERP, POS &amp; Inventory
                            </div>
                          </button>
                          <div className="rounded-xl border border-[#6D28D9]/40 bg-[#6D28D9]/[0.06] dark:bg-[#7C3AED]/15 p-3">
                            <div className="font-mono text-[10px] font-bold text-[#6D28D9] dark:text-[#A78BFA]">
                              ENGINEERING
                            </div>
                            <div className="mt-1 text-xs font-bold text-[#0B0F17] dark:text-white">
                              Cloud &amp; Data Platforms
                            </div>
                          </div>
                        </div>

                        {/* Output Growth Bar */}
                        <div className="rounded-xl border border-emerald-200 dark:border-emerald-800/60 bg-emerald-50/70 dark:bg-emerald-950/30 px-4 py-2.5 text-center">
                          <span className="font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-400">
                            OUTCOME → UNIFIED REAL-TIME ENTERPRISE GROWTH
                          </span>
                        </div>
                      </motion.div>
                    )}

                    {activeView === 'proven-impact' && (
                      <motion.div
                        key="proven-impact"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.22 }}
                        className="space-y-4"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="font-mono text-[10px] font-bold text-[#F97316] uppercase">
                              FEATURED CASE STUDY
                            </div>
                            <h4 className="mt-1 text-base font-extrabold text-[#0B0F17] dark:text-white leading-snug">
                              Multi-location retail brand unified operations &amp; grew 3× faster
                            </h4>
                          </div>
                          <div className="shrink-0 rounded-xl bg-[#6D28D9]/10 dark:bg-[#7C3AED]/20 px-3 py-1.5 text-right">
                            <div className="text-lg font-extrabold text-[#6D28D9] dark:text-[#A78BFA]">
                              3.1×
                            </div>
                            <div className="font-mono text-[9px] text-slate-500 dark:text-slate-400">
                              VELOCITY
                            </div>
                          </div>
                        </div>

                        {/* Live Metric Bars */}
                        <div className="space-y-2.5">
                          {[
                            { label: '120+ Locations Unified', pct: '96%', color: '#0EA5E9' },
                            { label: '99.9% Sync Accuracy', pct: '99%', color: '#10B981' },
                            { label: '3× Faster Operations', pct: '88%', color: '#F97316' },
                          ].map((bar) => (
                            <div key={bar.label}>
                              <div className="flex justify-between text-xs font-semibold text-[#0B0F17] dark:text-slate-200 mb-1">
                                <span>{bar.label}</span>
                                <span className="font-mono text-[11px]" style={{ color: bar.color }}>
                                  {bar.pct}
                                </span>
                              </div>
                              <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={{ width: bar.pct }}
                                  transition={{ duration: 0.6, ease: 'easeOut' }}
                                  className="h-full rounded-full"
                                  style={{ backgroundColor: bar.color }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="pt-1 flex justify-end">
                          <button
                            type="button"
                            onClick={() => onReadCaseStudy('multi-location-retail-unification')}
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6D28D9] dark:text-[#A78BFA] hover:underline"
                          >
                            <TrendingUp className="h-3.5 w-3.5" />
                            Read Full Case Study
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
