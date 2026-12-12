import { ArrowLeft, ArrowLeftRight, Calendar, ExternalLink, Moon, Sun } from 'lucide-react';
import { AmazexMark, SahajoMark } from './BrandLogo';
import { useTheme } from '../lib/theme';
import type { AppRoute } from '../lib/router';
import type { AppointmentFocus } from '../types';

interface ProductTopBarProps {
  product: 'amazex' | 'sahajo';
  onNavigate: (route: AppRoute) => void;
  onBookAppointment: (focus: AppointmentFocus) => void;
}

export function ProductTopBar({
  product,
  onNavigate,
  onBookAppointment,
}: ProductTopBarProps) {
  const { theme, toggleTheme } = useTheme();
  const isAmazex = product === 'amazex';
  const accent = isAmazex ? '#0EA5E9' : '#F97316';
  const otherProductRoute: AppRoute = isAmazex ? '/products/sahajo' : '/products/amazex';
  const otherProductLabel = isAmazex ? 'Switch to Sahajo' : 'Switch to Amazex';

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E2DDD2] dark:border-slate-800/80 bg-white/90 dark:bg-[#07090F]/90 backdrop-blur-xl transition-colors">
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Back to AEVYOM + Product Mark */}
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2DDD2] dark:border-slate-700 bg-[#FAF9F5] dark:bg-[#0E1422] px-3 py-1.5 text-xs font-semibold text-[#0B0F17] dark:text-slate-200 hover:border-[#6D28D9]/50 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Back to AEVYOM</span>
            <span className="sm:hidden">AEVYOM</span>
          </button>

          <div className="h-5 w-px bg-[#E2DDD2] dark:bg-slate-800" />

          <div className="flex items-center gap-2.5">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-xl border"
              style={{
                borderColor: `${accent}40`,
                backgroundColor: `${accent}15`,
              }}
            >
              {isAmazex ? (
                <AmazexMark size={24} />
              ) : (
                <SahajoMark size={24} />
              )}
            </div>
            <div className="leading-none">
              <div className="text-base font-extrabold tracking-tight text-[#0B0F17] dark:text-white">
                {isAmazex ? 'amazex' : 'sahajo'}
                <sup className="text-[10px]">®</sup>
              </div>
              <div
                className="font-mono text-[9px] font-semibold tracking-wider uppercase mt-0.5"
                style={{ color: accent }}
              >
                {isAmazex ? 'ENTERPRISE INTELLIGENCE OS' : 'BUSINESS OPERATIONS OS'}
              </div>
            </div>
          </div>
        </div>

        {/* Center: Section Jump Links */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Product Sections">
          {[
            { label: 'Overview', id: 'product-overview' },
            { label: 'Workflow', id: 'product-workflow' },
            { label: 'Capabilities', id: 'product-capabilities' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => jumpTo(item.id)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70 hover:text-[#0B0F17] dark:hover:text-white transition-colors"
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => onBookAppointment(product)}
            className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70 hover:text-[#0B0F17] dark:hover:text-white transition-colors"
          >
            Book Appointment
          </button>
        </nav>

        {/* Right: Official Site, Switcher, Theme Toggle, Book CTA */}
        <div className="flex items-center gap-2">
          <a
            href={isAmazex ? 'https://amazex.tech/index.html' : 'https://stackpulse-phi.vercel.app/'}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-1.5 rounded-lg border border-[#E2DDD2] dark:border-slate-700 bg-[#FAF9F5] dark:bg-[#0E1422] px-3 py-2 text-xs font-semibold text-[#0B0F17] dark:text-slate-200 hover:border-slate-400 transition-colors"
          >
            Official Site
            <ExternalLink className="h-3 w-3" style={{ color: accent }} />
          </a>

          <button
            type="button"
            onClick={() => onNavigate(otherProductRoute)}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-[#E2DDD2] dark:border-slate-700 bg-[#FAF9F5] dark:bg-[#0E1422] px-3 py-2 text-xs font-semibold text-[#0B0F17] dark:text-slate-200 hover:border-slate-400 transition-colors"
          >
            <ArrowLeftRight className="h-3.5 w-3.5 text-slate-400" />
            {otherProductLabel}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2DDD2] dark:border-slate-700 bg-[#FAF9F5] dark:bg-[#0E1422] px-2.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-800 transition-colors"
          >
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5 text-amber-400" />
            ) : (
              <Moon className="h-3.5 w-3.5 text-[#6D28D9]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => onBookAppointment(product)}
            className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold text-white shadow-sm hover:brightness-110 transition-all"
            style={{ backgroundColor: accent }}
          >
            <Calendar className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">
              {isAmazex ? 'Book Amazex' : 'Book Sahajo'}
            </span>
            <span className="sm:hidden">Book</span>
          </button>
        </div>
      </div>
    </header>
  );
}
