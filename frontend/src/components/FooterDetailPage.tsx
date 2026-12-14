import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Cpu,
  Layers,
  Moon,
  ShieldCheck,
  Sparkles,
  Sun,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { COMPANY_SECTIONS, INDUSTRIES, SERVICES } from '../data/platformData';
import { useTheme } from '../lib/theme';
import type { AppRoute } from '../lib/router';

interface FooterDetailPageProps {
  route: AppRoute;
  onNavigate: (route: AppRoute) => void;
  onOpenInquiry: (interest?: string) => void;
  onBookAppointment: () => void;
}

export function FooterDetailPage({
  route,
  onNavigate,
  onOpenInquiry,
  onBookAppointment,
}: FooterDetailPageProps) {
  const { theme, toggleTheme } = useTheme();

  const [, category, slug] = route.split('/');

  const service = category === 'services' ? SERVICES.find((s) => s.id === slug) : undefined;
  const industry = category === 'industries' ? INDUSTRIES.find((i) => i.id === slug) : undefined;
  const isContact = category === 'company' && slug === 'contact';
  const companyKey =
    (category === 'company' || category === 'legal') && slug && slug in COMPANY_SECTIONS
      ? (slug as keyof typeof COMPANY_SECTIONS)
      : undefined;
  const companyInfo = companyKey ? COMPANY_SECTIONS[companyKey] : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F6F0] dark:bg-[#07090F] text-[#0B0F17] dark:text-[#F8FAFC] transition-colors">
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 w-full border-b border-[#E2DDD2] dark:border-slate-800/80 bg-white/90 dark:bg-[#07090F]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2DDD2] dark:border-slate-700 bg-[#FAF9F5] dark:bg-[#0E1422] px-3 py-1.5 text-xs font-semibold text-[#0B0F17] dark:text-slate-200 hover:border-[#6D28D9]/50 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to AEVYOM
            </button>
            <div className="hidden sm:block h-5 w-px bg-[#E2DDD2] dark:bg-slate-800" />
            <div className="hidden sm:block">
              <BrandLogo compact />
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2DDD2] dark:border-slate-700 bg-[#FAF9F5] dark:bg-[#0E1422] px-2.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              {theme === 'dark' ? (
                <Sun className="h-3.5 w-3.5 text-amber-400" />
              ) : (
                <Moon className="h-3.5 w-3.5 text-[#6D28D9]" />
              )}
            </button>
            <button
              type="button"
              onClick={onBookAppointment}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#6D28D9] px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#5B21B6] transition-colors"
            >
              <Calendar className="h-3.5 w-3.5" />
              Book Appointment
            </button>
          </div>
        </div>
      </header>

      {/* Main Explained View */}
      <main className="flex-1 bg-architectural-grid py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {service && (
            <div className="space-y-8">
              <div className="rounded-3xl border border-[#E2DDD2] dark:border-slate-800 bg-white dark:bg-[#0E1422] p-8 sm:p-10 shadow-elevated">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#6D28D9]/10 px-3 py-1 font-mono text-[11px] font-bold text-[#6D28D9] dark:text-[#A78BFA]">
                  SERVICE PRACTICE • {service.telemetryLabel}
                </div>
                <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B0F17] dark:text-white">
                  {service.title}
                </h1>
                <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
                  {service.tagline}
                </p>
                <div className="mt-6 inline-flex items-center gap-2 rounded-xl border border-[#E2DDD2] dark:border-slate-700 bg-[#FAF9F5] dark:bg-slate-900 px-4 py-2 font-mono text-xs font-bold text-[#0B0F17] dark:text-white">
                  BENCHMARK: <span className="text-[#6D28D9] dark:text-[#A78BFA]">{service.telemetryValue}</span>
                </div>
              </div>

              <div className="rounded-2xl border border-[#E2DDD2] dark:border-slate-800 bg-white dark:bg-[#0E1422] p-6 sm:p-8 shadow-architectural">
                <h2 className="font-mono text-xs font-bold tracking-wider text-[#6D28D9] dark:text-[#A78BFA] uppercase">
                  END-TO-END DELIVERY WORKFLOW
                </h2>
                <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
                  {service.workflowSteps.map((w) => (
                    <div
                      key={w.step}
                      className="rounded-xl border border-[#E2DDD2] dark:border-slate-800 bg-[#FAF9F5] dark:bg-[#07090F] p-5"
                    >
                      <div className="font-mono text-xs font-bold text-[#6D28D9] dark:text-[#A78BFA]">
                        STAGE {w.step}
                      </div>
                      <div className="mt-1.5 text-base font-bold text-[#0B0F17] dark:text-white">
                        {w.label}
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {w.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-[#E2DDD2] dark:border-slate-800 bg-white dark:bg-[#0E1422] p-6 sm:p-8 shadow-architectural">
                  <h2 className="font-mono text-xs font-bold tracking-wider text-[#6D28D9] dark:text-[#A78BFA] uppercase">
                    KEY DELIVERABLES
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {service.deliverables.map((d) => (
                      <li
                        key={d}
                        className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#6D28D9] dark:text-[#A78BFA] mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#E2DDD2] dark:border-slate-800 bg-white dark:bg-[#0E1422] p-6 sm:p-8 shadow-architectural flex flex-col justify-between">
                  <div>
                    <h2 className="font-mono text-xs font-bold tracking-wider text-[#6D28D9] dark:text-[#A78BFA] uppercase">
                      CORE TECHNOLOGY STACK
                    </h2>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {service.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-[#E2DDD2] dark:border-slate-700 bg-[#FAF9F5] dark:bg-slate-900 px-3 py-1.5 font-mono text-xs font-semibold text-[#0B0F17] dark:text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-8 pt-4 border-t border-[#E2DDD2]/70 dark:border-slate-800 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenInquiry(service.title)}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#6D28D9] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#5B21B6]"
                    >
                      Inquire About {service.title}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {industry && (
            <div className="space-y-8">
              <div className="rounded-3xl border border-[#E2DDD2] dark:border-slate-800 bg-white dark:bg-[#0E1422] p-8 sm:p-10 shadow-elevated">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#0EA5E9]/10 px-3 py-1 font-mono text-[11px] font-bold text-[#0284C7] dark:text-[#38BDF8]">
                  INDUSTRY SOLUTIONS • {industry.name.toUpperCase()}
                </div>
                <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B0F17] dark:text-white">
                  {industry.blueprintTitle}
                </h1>
                <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
                  {industry.shortDesc}
                </p>
                <div className="mt-6 inline-flex items-center gap-2 rounded-xl border border-[#E2DDD2] dark:border-slate-700 bg-[#FAF9F5] dark:bg-slate-900 px-4 py-2 font-mono text-xs font-bold text-[#0B0F17] dark:text-white">
                  MEASURED IMPACT: <span className="text-[#10B981]">{industry.kpi}</span>
                </div>
              </div>

              <div className="rounded-2xl border border-[#E2DDD2] dark:border-slate-800 bg-white dark:bg-[#0E1422] p-6 sm:p-8 shadow-architectural">
                <h2 className="font-mono text-xs font-bold tracking-wider text-[#6D28D9] dark:text-[#A78BFA] uppercase">
                  4-NODE OPERATIONAL ARCHITECTURE
                </h2>
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {industry.pipeline.map((node, idx) => (
                    <div
                      key={node.node}
                      className="rounded-xl border border-[#E2DDD2] dark:border-slate-800 bg-[#FAF9F5] dark:bg-[#07090F] p-5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold text-[#6D28D9] dark:text-[#A78BFA]">
                          NODE 0{idx + 1}
                        </span>
                        <span className="font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-2 py-0.5 rounded-full">
                          {node.latency}
                        </span>
                      </div>
                      <div className="mt-3 text-base font-bold text-[#0B0F17] dark:text-white">
                        {node.node}
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {node.role}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenInquiry(`${industry.name} Solutions`)}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#6D28D9] px-5 py-3 text-sm font-semibold text-white hover:bg-[#5B21B6]"
                  >
                    Discuss {industry.name} Architecture
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={onBookAppointment}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#E2DDD2] dark:border-slate-700 px-5 py-3 text-sm font-semibold text-[#0B0F17] dark:text-white"
                  >
                    <Calendar className="h-4 w-4 text-[#6D28D9]" />
                    Schedule Briefing
                  </button>
                </div>
              </div>
            </div>
          )}

          {companyInfo && (
            <div className="space-y-8">
              <div className="rounded-3xl border border-[#E2DDD2] dark:border-slate-800 bg-white dark:bg-[#0E1422] p-8 sm:p-10 shadow-elevated">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#6D28D9]/10 px-3 py-1 font-mono text-[11px] font-bold text-[#6D28D9] dark:text-[#A78BFA]">
                  {companyInfo.eyebrow}
                </div>
                <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B0F17] dark:text-white">
                  {companyInfo.title}
                </h1>
                <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
                  {companyInfo.lead}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5">
                {companyInfo.points.map((pt) => (
                  <div
                    key={pt.title}
                    className="rounded-2xl border border-[#E2DDD2] dark:border-slate-800 bg-white dark:bg-[#0E1422] p-6 sm:p-7 shadow-architectural"
                  >
                    <div className="flex items-center gap-2.5 text-lg font-bold text-[#0B0F17] dark:text-white">
                      {category === 'legal' ? (
                        <ShieldCheck className="h-5 w-5 text-[#6D28D9] dark:text-[#A78BFA]" />
                      ) : slug === 'careers' ? (
                        <Cpu className="h-5 w-5 text-[#6D28D9] dark:text-[#A78BFA]" />
                      ) : (
                        <Layers className="h-5 w-5 text-[#6D28D9] dark:text-[#A78BFA]" />
                      )}
                      {pt.title}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {pt.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {isContact && (
            <div className="rounded-3xl border border-[#E2DDD2] dark:border-slate-800 bg-white dark:bg-[#0E1422] p-8 sm:p-10 shadow-elevated">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#6D28D9]/10 px-3 py-1 font-mono text-[11px] font-bold text-[#6D28D9] dark:text-[#A78BFA]">
                <Sparkles className="h-3.5 w-3.5" />
                CONTACT AEVYOM® TECHNOLOGIES
              </div>
              <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B0F17] dark:text-white">
                Let&apos;s architect your next platform or AI deployment.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                Choose how you&apos;d like to connect with our engineering and product teams:
              </p>

              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#E2DDD2] dark:border-slate-800 bg-[#FAF9F5] dark:bg-[#07090F] p-6">
                  <h2 className="text-lg font-bold text-[#0B0F17] dark:text-white">
                    Submit Project Inquiry
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    Share your scope, architecture goals, and timeline. A solutions architect will
                    respond within 1 business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenInquiry()}
                    className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#6D28D9] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#5B21B6]"
                  >
                    Open Inquiry Form
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="rounded-2xl border border-[#E2DDD2] dark:border-slate-800 bg-[#FAF9F5] dark:bg-[#07090F] p-6">
                  <h2 className="text-lg font-bold text-[#0B0F17] dark:text-white">
                    Book Amazex / Sahajo Appointment
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    Pick a live IST slot for a dedicated 45-minute walkthrough of Amazex Services or
                    Sahajo Product.
                  </p>
                  <button
                    type="button"
                    onClick={onBookAppointment}
                    className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[#6D28D9] px-5 py-2.5 text-sm font-semibold text-[#6D28D9] dark:text-[#A78BFA] hover:bg-[#6D28D9]/10"
                  >
                    <Calendar className="h-4 w-4" />
                    Schedule Appointment
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
