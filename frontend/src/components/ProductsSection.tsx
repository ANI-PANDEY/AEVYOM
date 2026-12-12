import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Calendar, CheckCircle2, ExternalLink } from 'lucide-react';
import { AmazexMark, SahajoMark } from './BrandLogo';
import { PRODUCTS } from '../data/platformData';
import type { AppointmentFocus } from '../types';

interface ProductsSectionProps {
  onExploreProduct: (productId: 'amazex' | 'sahajo') => void;
  onBookAppointment: (focus: AppointmentFocus) => void;
}

export function ProductsSection({ onExploreProduct, onBookAppointment }: ProductsSectionProps) {
  const [activeStepMap, setActiveStepMap] = useState<Record<string, number>>({
    amazex: 0,
    sahajo: 0,
  });

  return (
    <section
      id="products"
      className="border-b border-[#E2DDD2] dark:border-slate-800/80 bg-[#FAF9F5] dark:bg-[#0B0F19] py-20 sm:py-24 transition-colors"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="font-mono text-xs font-semibold tracking-[0.2em] text-[#6D28D9] dark:text-[#A78BFA] uppercase">
              OUR PRODUCTS
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.03em] text-[#0F172A] dark:text-white sm:text-4xl">
              Software that powers real business impact.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Agentic, intelligent and industry-ready platforms built by AEVYOM.
            </p>
            <div className="mt-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 p-4 font-mono text-xs text-slate-600 dark:text-slate-300">
              <div className="font-semibold text-slate-900 dark:text-white">DEPLOYMENT MODES</div>
              <div className="mt-1">Cloud SaaS • Dedicated VPC • Hybrid Edge</div>
            </div>
          </div>

          {/* Right Column: 2 Flagship Product Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {PRODUCTS.map((product) => {
              const activeStepIdx = activeStepMap[product.id] ?? 0;
              const currentStep = product.workflowPipeline[activeStepIdx];
              const isAmazex = product.id === 'amazex';

              return (
                <div
                  key={product.id}
                  className="group relative overflow-hidden rounded-2xl border border-[#E2DDD2] dark:border-slate-800 bg-white dark:bg-[#0E1422] p-6 sm:p-7 shadow-architectural flex flex-col justify-between transition-all hover:-translate-y-0.5 hover:shadow-elevated"
                >
                  {/* Top colored glow accent */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full blur-3xl opacity-20"
                    style={{ backgroundColor: product.accentHex }}
                  />

                  {/* Custom Brand Wave Geometry SVG */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 240 120"
                    className="pointer-events-none absolute -right-6 -top-6 h-36 w-56 opacity-25"
                    fill="none"
                  >
                    <path
                      d="M10 90 C 60 20, 120 110, 230 15"
                      stroke={product.accentHex}
                      strokeWidth="12"
                      strokeLinecap="round"
                    />
                    <path
                      d="M30 110 C 90 45, 145 120, 240 40"
                      stroke={product.accentHex}
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeOpacity="0.6"
                    />
                  </svg>

                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className="flex h-11 w-11 items-center justify-center rounded-xl border"
                        style={{
                          borderColor: `${product.accentHex}40`,
                          backgroundColor: `${product.accentHex}16`,
                        }}
                      >
                        {isAmazex ? (
                          <AmazexMark size={28} />
                        ) : (
                          <SahajoMark size={28} />
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className="font-mono text-[10px] font-semibold tracking-wider px-2.5 py-1 rounded-full"
                          style={{
                            backgroundColor: `${product.accentHex}18`,
                            color: product.accentHex,
                          }}
                        >
                          {product.badge}
                        </span>
                        <button
                          type="button"
                          onClick={() => onExploreProduct(product.id)}
                          aria-label={`Explore ${product.name}`}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#E2DDD2] dark:border-slate-700 bg-[#FAF9F5] dark:bg-slate-900 text-slate-600 dark:text-slate-300 group-hover:border-transparent group-hover:text-white transition-colors"
                          style={{ backgroundColor: undefined }}
                        >
                          <ArrowUpRight className="h-3.5 w-3.5" style={{ color: product.accentHex }} />
                        </button>
                      </div>
                    </div>

                    <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-[#0F172A] dark:text-white">
                      {product.name}
                      <sup className="text-xs font-semibold ml-0.5">{product.trademark}</sup>
                    </h3>
                    <div className="text-sm font-semibold text-slate-700 dark:text-slate-200 mt-0.5">
                      {product.subtitle}
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {product.description}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {product.capabilities.map((cap) => (
                        <li
                          key={cap}
                          className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300"
                        >
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 mt-0.5"
                            style={{ color: product.accentHex }}
                          />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Interactive Live Workflow Preview Tabs */}
                    <div className="mt-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/75 p-3.5">
                      <div className="flex items-center gap-1.5 mb-2.5">
                        {product.workflowPipeline.map((step, idx) => {
                          const isTabActive = activeStepIdx === idx;
                          return (
                            <button
                              key={step.id}
                              type="button"
                              onClick={() =>
                                setActiveStepMap((prev) => ({ ...prev, [product.id]: idx }))
                              }
                              className={`flex-1 rounded-lg px-2 py-1.5 font-mono text-[10px] font-semibold transition-all ${
                                isTabActive
                                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm border border-slate-200 dark:border-slate-700'
                                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                              }`}
                              style={
                                isTabActive
                                  ? { borderBottom: `2px solid ${product.accentHex}` }
                                  : undefined
                              }
                            >
                              STEP 0{idx + 1}
                            </button>
                          );
                        })}
                      </div>

                      <div className="min-h-[68px]">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={currentStep.id}
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.18 }}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold text-slate-900 dark:text-white">
                                {currentStep.title}
                              </span>
                              <span
                                className="font-mono text-[10px] font-semibold"
                                style={{ color: product.accentHex }}
                              >
                                {currentStep.metric}
                              </span>
                            </div>
                            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                              {currentStep.detail}
                            </p>
                          </motion.div>
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 space-y-3 pt-3 border-t border-[#E2DDD2]/60 dark:border-slate-800">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onExploreProduct(product.id)}
                        className="inline-flex items-center gap-2 text-sm font-bold transition-opacity hover:opacity-80"
                        style={{ color: product.accentHex }}
                      >
                        {product.ctaLabel.replace(' →', '')}
                        <ArrowRight className="h-4 w-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onBookAppointment(product.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors hover:opacity-90"
                        style={{
                          borderColor: `${product.accentHex}45`,
                          backgroundColor: `${product.accentHex}12`,
                          color: product.accentHex,
                        }}
                      >
                        <Calendar className="h-3.5 w-3.5" />
                        {product.id === 'amazex'
                          ? 'Book Amazex Services'
                          : 'Book Sahajo Product'}
                      </button>
                    </div>

                    <a
                      href={
                        product.id === 'amazex'
                          ? 'https://amazex.tech/index.html'
                          : 'https://stackpulse-phi.vercel.app/'
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-between rounded-xl border border-[#E2DDD2] dark:border-slate-800 bg-[#FAF9F5] dark:bg-slate-900/70 px-3.5 py-2.5 text-xs font-semibold text-[#0B0F17] dark:text-slate-200 hover:border-slate-400 dark:hover:border-slate-600 transition-colors"
                    >
                      <span>
                        For more, click here —{' '}
                        <span style={{ color: product.accentHex }}>
                          Visit Official {product.id === 'amazex' ? 'Amazex' : 'Sahajo'} Website
                        </span>
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" style={{ color: product.accentHex }} />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
