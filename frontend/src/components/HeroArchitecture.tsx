import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Play,
  Pause,
  Cloud,
  BarChart3,
  Code2,
  Database,
  CheckCircle2,
} from 'lucide-react';

interface HeroArchitectureProps {
  onExploreServices: () => void;
  onExploreProducts: () => void;
}

interface ArchNode {
  id: string;
  label: string;
  shortTag: string;
  metric: string;
  detail: string;
  color: string;
  icon: typeof Cloud;
  positionClass: string;
  pathD: string;
}

const ARCH_NODES: ArchNode[] = [
  {
    id: 'cloud',
    label: 'Cloud Infrastructure',
    shortTag: 'MULTI-AZ MESH',
    metric: '99.99% Uptime',
    detail: 'Zero-trust Kubernetes & Terraform multi-region fabric with automated FinOps.',
    color: '#0EA5E9',
    icon: Cloud,
    positionClass: 'top-3 left-3 sm:top-4 sm:left-4',
    pathD: 'M 135 66 L 205 66 L 245 142',
  },
  {
    id: 'analytics',
    label: 'Analytics & Telemetry',
    shortTag: 'STREAMING CDC',
    metric: '< 120ms Latency',
    detail: 'Real-time event ingestion, anomaly detection & executive KPI cockpits.',
    color: '#7C3AED',
    icon: BarChart3,
    positionClass: 'top-3 right-3 sm:top-4 sm:right-4',
    pathD: 'M 405 66 L 335 66 L 295 142',
  },
  {
    id: 'code',
    label: 'Product Engineering',
    shortTag: 'MODULAR APIS',
    metric: '3.2× Release Speed',
    detail: 'Type-safe SaaS platforms, edge POS systems & composable microservices.',
    color: '#2563EB',
    icon: Code2,
    positionClass: 'bottom-3 left-3 sm:bottom-4 sm:left-4',
    pathD: 'M 135 284 L 205 284 L 245 208',
  },
  {
    id: 'data',
    label: 'Enterprise Data Layers',
    shortTag: 'LEDGER + VECTOR',
    metric: '99.98% Accuracy',
    detail: 'Row-isolated relational ledgers paired with governed organizational knowledge graphs.',
    color: '#F97316',
    icon: Database,
    positionClass: 'bottom-3 right-3 sm:bottom-4 sm:right-4',
    pathD: 'M 405 284 L 335 284 L 295 208',
  },
];

export function HeroArchitecture({
  onExploreServices,
  onExploreProducts,
}: HeroArchitectureProps) {
  const [selectedId, setSelectedId] = useState<string>('cloud');
  const [autoCycle, setAutoCycle] = useState<boolean>(false);

  useEffect(() => {
    if (!autoCycle) return;
    const timer = setInterval(() => {
      setSelectedId((prev) => {
        const idx = ARCH_NODES.findIndex((n) => n.id === prev);
        return ARCH_NODES[(idx + 1) % ARCH_NODES.length].id;
      });
    }, 2600);
    return () => clearInterval(timer);
  }, [autoCycle]);

  const active = ARCH_NODES.find((n) => n.id === selectedId) ?? ARCH_NODES[0];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#E2DDD2] dark:border-slate-800/80 bg-[#F8F6F0] dark:bg-[#07090F] bg-architectural-grid transition-colors"
    >
      {/* Subtle architectural gradient washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-[480px] w-[480px] rounded-full bg-gradient-to-br from-[#6D28D9]/15 via-[#0EA5E9]/12 to-transparent blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-[360px] w-[360px] rounded-full bg-gradient-to-tr from-[#F97316]/12 via-[#6D28D9]/8 to-transparent blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Editorial Headline & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/90 px-3.5 py-1.5 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[#6D28D9] to-[#0EA5E9]" />
              <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-slate-600 dark:text-slate-300 uppercase">
                — A Global Technology Company
              </span>
            </div>

            <h1 className="mt-7 text-4xl font-extrabold tracking-[-0.035em] text-[#0F172A] dark:text-white sm:text-5xl lg:text-[62px] lg:leading-[1.04]">
              <span className="block">Technology.</span>
              <span className="block">Intelligence.</span>
              <span className="block text-gradient-innovation">Innovation.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              We engineer intelligent software, build scalable digital platforms and create
              products that help businesses operate, grow and stay ahead.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#6D28D9] via-[#7C3AED] to-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white shadow-md hover:shadow-lg hover:brightness-110 transition-all active:scale-[0.99]"
              >
                Explore Our Services
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onExploreProducts}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-6 py-3.5 text-sm font-semibold text-slate-800 dark:text-slate-100 shadow-sm hover:border-slate-400 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all active:scale-[0.99]"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-r from-[#0EA5E9] to-[#F97316] text-white">
                  <Play className="h-2.5 w-2.5 fill-current ml-0.5" />
                </span>
                Our Products
              </button>
            </div>

            {/* Live System Telemetry Strip */}
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-200/90 dark:border-slate-800 pt-5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5 text-slate-700 dark:text-emerald-400 font-medium">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                SYSTEMS OPERATIONAL
              </span>
              <span>CORE: AMAZEX® + SAHAJO®</span>
              <span>SLA: 99.99%</span>
            </div>
          </motion.div>

          {/* Right Column: Smooth Click-Driven Isometric Tech Stack & Live Data-Flow */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-2xl border border-[#E2DDD2] dark:border-slate-800 bg-white/95 dark:bg-[#0E1422]/95 p-4 sm:p-5 shadow-elevated backdrop-blur-sm">
              {/* Top Architectural Header Bar */}
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full transition-colors"
                    style={{ backgroundColor: active.color }}
                  />
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-slate-700 dark:text-slate-200">
                    AEVYOM_CORE_TOPOLOGY
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setAutoCycle((prev) => !prev)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold transition-colors ${
                      autoCycle
                        ? 'border-[#6D28D9]/40 bg-[#6D28D9]/10 text-[#6D28D9] dark:text-[#A78BFA]'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {autoCycle ? (
                      <>
                        <Pause className="h-2.5 w-2.5" />
                        AUTO TRACE ON
                      </>
                    ) : (
                      <>
                        <Play className="h-2.5 w-2.5" />
                        AUTO TRACE
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Mobile-First Topology Grid (Zero Overlap on < 640px) */}
              <div className="sm:hidden rounded-xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#060A14]/85 p-3.5 space-y-3">
                {/* Centered AI Core OS Hub */}
                <div className="flex items-center justify-between rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 px-3.5 py-2.5">
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-10 w-10 shrink-0 flex-col items-center justify-center rounded-xl border bg-gradient-to-br from-[#0F172A] via-[#1E1B4B] to-[#0F172A] text-white shadow-sm transition-all duration-300"
                      style={{
                        boxShadow: `0 8px 20px -6px ${active.color}60`,
                        borderColor: active.color,
                      }}
                    >
                      <span className="text-xs font-extrabold leading-none">AI</span>
                      <span
                        className="mt-0.5 font-mono text-[6.5px] font-semibold tracking-wider"
                        style={{ color: active.color }}
                      >
                        CORE
                      </span>
                    </div>
                    <div>
                      <div className="font-mono text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                        ACTIVE TOPOLOGY NODE
                      </div>
                      <div className="text-xs font-bold text-[#0F172A] dark:text-white">
                        {active.label}
                      </div>
                    </div>
                  </div>
                  <span
                    className="h-2.5 w-2.5 rounded-full animate-pulse"
                    style={{ backgroundColor: active.color }}
                  />
                </div>

                {/* 2x2 Responsive Node Cards */}
                <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-2.5">
                  {ARCH_NODES.map((node) => {
                    const Icon = node.icon;
                    const isSelected = selectedId === node.id;
                    return (
                      <motion.button
                        key={node.id}
                        type="button"
                        onClick={() => {
                          setAutoCycle(false);
                          setSelectedId(node.id);
                        }}
                        whileTap={{ scale: 0.98 }}
                        className={`rounded-xl border bg-white dark:bg-slate-900 p-3 text-left transition-all ${
                          isSelected
                            ? 'shadow-md'
                            : 'border-slate-200/90 dark:border-slate-800 shadow-sm'
                        }`}
                        style={
                          isSelected
                            ? {
                                borderColor: node.color,
                                boxShadow: `0 8px 20px -6px ${node.color}38`,
                              }
                            : undefined
                        }
                      >
                        <div className="flex items-center justify-between gap-1.5">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <span
                              className="h-2 w-2 shrink-0 rounded-full"
                              style={{ backgroundColor: node.color }}
                            />
                            <span className="font-mono text-[9px] font-semibold tracking-wider text-slate-500 dark:text-slate-400 truncate">
                              {node.shortTag}
                            </span>
                          </div>
                          <Icon
                            className="h-3.5 w-3.5 shrink-0"
                            style={{ color: isSelected ? node.color : '#94A3B8' }}
                          />
                        </div>
                        <div className="mt-1.5 text-xs font-bold text-[#0F172A] dark:text-white leading-snug">
                          {node.label}
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Desktop / Tablet Hybrid SVG Circuit + Crisp Interactive Glass Node Cards */}
              <div className="hidden sm:block relative h-[350px] w-full rounded-xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#060A14]/85 overflow-hidden">
                {/* Underlying SVG Circuit & Isometric Stack */}
                <svg
                  viewBox="0 0 540 350"
                  className="absolute inset-0 h-full w-full pointer-events-none select-none"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <pattern id="hero-iso-grid" width="28" height="28" patternUnits="userSpaceOnUse">
                      <path
                        d="M 28 0 L 0 0 0 28"
                        fill="none"
                        stroke="#94A3B8"
                        strokeOpacity="0.22"
                        strokeWidth="1"
                      />
                      <circle cx="0" cy="0" r="1.1" fill="#64748B" fillOpacity="0.35" />
                    </pattern>
                  </defs>

                  <rect width="540" height="350" fill="url(#hero-iso-grid)" />

                  {/* Isometric Base Plates behind Central Core */}
                  <g transform="translate(270, 175)">
                    <polygon
                      points="0,-58 106,-10 0,38 -106,-10"
                      fill={active.color}
                      fillOpacity="0.08"
                      stroke={active.color}
                      strokeOpacity="0.28"
                      strokeWidth="1"
                    />
                    <polygon
                      points="0,-42 82,-5 0,32 -82,-5"
                      fill={active.color}
                      fillOpacity="0.12"
                      stroke={active.color}
                      strokeOpacity="0.45"
                      strokeWidth="1.2"
                    />
                  </g>

                  {/* Smooth Circuit Traces & Traveling Data Packets */}
                  {ARCH_NODES.map((node, idx) => {
                    const isSelected = selectedId === node.id;
                    return (
                      <g key={node.id}>
                        <path
                          d={node.pathD}
                          fill="none"
                          stroke="#64748B"
                          strokeOpacity="0.28"
                          strokeWidth="1.5"
                          strokeDasharray="4 4"
                        />
                        <motion.path
                          d={node.pathD}
                          fill="none"
                          stroke={node.color}
                          strokeLinecap="round"
                          initial={false}
                          animate={{
                            strokeWidth: isSelected ? 2.8 : 1.3,
                            strokeOpacity: isSelected ? 0.95 : 0.25,
                          }}
                          transition={{ duration: 0.35, ease: 'easeInOut' }}
                        />
                        <motion.circle
                          r={isSelected ? 4.4 : 2.6}
                          fill={node.color}
                          initial={{ offsetDistance: '0%' }}
                          animate={{
                            offsetDistance: ['0%', '100%'],
                            opacity: isSelected ? [0.45, 1, 0.45] : 0.35,
                          }}
                          transition={{
                            offsetDistance: {
                              duration: isSelected ? 2.0 : 3.4 + idx * 0.3,
                              repeat: Infinity,
                              ease: 'linear',
                            },
                            opacity: {
                              duration: 2.0,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            },
                          }}
                          style={{
                            offsetPath: `path("${node.pathD}")`,
                          }}
                        />
                      </g>
                    );
                  })}
                </svg>

                {/* Central AI Core Processor Chip */}
                <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                  <div className="relative flex h-[88px] w-[88px] items-center justify-center">
                    <motion.div
                      animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.1, 0.4] }}
                      transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute inset-0 rounded-2xl border-2"
                      style={{ borderColor: active.color }}
                    />
                    <div
                      className="relative flex h-[76px] w-[76px] flex-col items-center justify-center rounded-2xl border bg-gradient-to-br from-[#0F172A] via-[#1E1B4B] to-[#0F172A] text-white shadow-elevated transition-all duration-300"
                      style={{
                        boxShadow: `0 14px 32px -6px ${active.color}55`,
                        borderColor: active.color,
                      }}
                    >
                      <span className="text-xl font-extrabold tracking-tight leading-none">
                        AI
                      </span>
                      <span
                        className="mt-1 font-mono text-[8.5px] font-semibold tracking-[0.16em]"
                        style={{ color: active.color }}
                      >
                        CORE OS
                      </span>
                    </div>
                  </div>
                </div>

                {/* 4 Clickable Architectural Node Cards */}
                {ARCH_NODES.map((node) => {
                  const Icon = node.icon;
                  const isSelected = selectedId === node.id;
                  return (
                    <motion.button
                      key={node.id}
                      type="button"
                      onClick={() => {
                        setAutoCycle(false);
                        setSelectedId(node.id);
                      }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className={`absolute ${node.positionClass} z-20 w-[165px] sm:w-[202px] rounded-xl border bg-white/95 dark:bg-slate-900/95 p-3 text-left backdrop-blur-sm transition-colors duration-200 ${
                        isSelected
                          ? 'shadow-md'
                          : 'border-slate-200/90 dark:border-slate-800 shadow-sm hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                      style={
                        isSelected
                          ? {
                              borderColor: node.color,
                              boxShadow: `0 8px 22px -6px ${node.color}38`,
                            }
                          : undefined
                      }
                    >
                      <div className="flex items-center justify-between gap-1.5">
                        <div className="flex items-center gap-1.5">
                          <span
                            className="h-2 w-2 rounded-full transition-transform duration-200"
                            style={{
                              backgroundColor: node.color,
                              transform: isSelected ? 'scale(1.25)' : 'scale(1)',
                            }}
                          />
                          <span className="font-mono text-[9px] font-semibold tracking-wider text-slate-500 dark:text-slate-400">
                            {node.shortTag}
                          </span>
                        </div>
                        <Icon
                          className="h-3.5 w-3.5 shrink-0 transition-colors"
                          style={{ color: isSelected ? node.color : '#94A3B8' }}
                        />
                      </div>
                      <div className="mt-1.5 text-xs sm:text-[13px] font-bold text-[#0F172A] dark:text-white truncate">
                        {node.label}
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* Fixed-Height Telemetry Footer (Zero Layout Shift!) */}
              <div className="mt-3 min-h-[72px] rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-900/80 px-4 py-3 flex items-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    className="flex w-full flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                  >
                    <div className="flex items-start sm:items-center gap-2.5">
                      <div
                        className="mt-0.5 sm:mt-0 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                        style={{ color: active.color }}
                      >
                        <active.icon className="h-3.5 w-3.5" />
                      </div>
                      <div className="text-xs leading-snug text-slate-600 dark:text-slate-300">
                        <span className="font-bold text-slate-900 dark:text-white">
                          {active.label}:{' '}
                        </span>
                        <span>{active.detail}</span>
                      </div>
                    </div>
                    <span
                      className="inline-flex items-center gap-1 self-start sm:self-center shrink-0 font-mono text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                      style={{ color: active.color }}
                    >
                      <CheckCircle2 className="h-3 w-3" />
                      {active.metric}
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
