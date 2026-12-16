import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Building2,
  ChevronDown,
  Cloud,
  Cpu,
  Database,
  Layers,
  Menu,
  Moon,
  Newspaper,
  Search,
  Sparkles,
  Sun,
  Users,
  Briefcase,
  Calendar,
  X,
  Compass,
  RefreshCw,
} from 'lucide-react';
import { AmazexMark, BrandLogo, SahajoMark } from './BrandLogo';
import { useTheme } from '../lib/theme';
import type { AppRoute } from '../lib/router';
import { INDUSTRIES, PRODUCTS, SERVICES, SOLUTIONS } from '../data/platformData';
import type { ActiveModal } from '../types';

interface NavbarProps {
  onOpenModal: (modal: ActiveModal) => void;
  onNavigate: (route: AppRoute) => void;
}

type DropdownKey = 'services' | 'products' | 'solutions' | 'industries' | 'company' | null;

const SERVICE_ICONS: Record<string, typeof Cpu> = {
  'ai-automation': Sparkles,
  'product-engineering': Layers,
  'cloud-devops': Cloud,
  'data-analytics': Database,
  'digital-transformation': RefreshCw,
  'technology-consulting': Compass,
};

export function Navbar({ onOpenModal, onNavigate }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const [openMenu, setOpenMenu] = useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenModal({ type: 'search' });
      }
      if (e.key === 'Escape') {
        setOpenMenu(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onOpenModal]);

  const scrollTo = (id: string) => {
    setOpenMenu(null);
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className="sticky top-0 z-40 w-full border-b border-slate-200/80 dark:border-slate-800/80 bg-white/85 dark:bg-[#0B1120]/85 backdrop-blur-xl transition-colors"
      onMouseLeave={() => setOpenMenu(null)}
    >
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between pl-2 pr-4 sm:pl-4 sm:pr-6 lg:pl-5 lg:pr-8">
        <BrandLogo />

        {/* Desktop Mega-Menu Navigation */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
          {/* Services */}
          <div className="relative" onMouseEnter={() => setOpenMenu('services')}>
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'services' ? null : 'services')}
              className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100/80 dark:hover:bg-slate-800/70 hover:text-slate-950 dark:hover:text-white transition-colors"
            >
              Services <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
            </button>
            {openMenu === 'services' && (
              <div className="absolute left-0 top-full pt-2 w-[580px]">
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] p-4 shadow-elevated grid grid-cols-2 gap-2">
                  {SERVICES.map((service) => {
                    const Icon = SERVICE_ICONS[service.id] ?? Cpu;
                    return (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => {
                          setOpenMenu(null);
                          onOpenModal({ type: 'service', service });
                        }}
                        className="flex items-start gap-3 rounded-xl p-3 text-left hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-colors group"
                      >
                        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-[#6D28D9] dark:text-[#A78BFA] group-hover:border-[#6D28D9]/40 group-hover:bg-[#6D28D9]/10">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-slate-900 dark:text-white">{service.title}</div>
                          <div className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mt-0.5">{service.tagline}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Products */}
          <div className="relative" onMouseEnter={() => setOpenMenu('products')}>
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'products' ? null : 'products')}
              className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100/80 dark:hover:bg-slate-800/70 hover:text-slate-950 dark:hover:text-white transition-colors"
            >
              Products <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
            </button>
            {openMenu === 'products' && (
              <div className="absolute left-0 top-full pt-2 w-[420px]">
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] p-3 shadow-elevated space-y-2">
                  {PRODUCTS.map((product) => (
                      <button
                        key={product.id}
                        type="button"
                        onClick={() => {
                          setOpenMenu(null);
                          onNavigate(
                            product.id === 'amazex' ? '/products/amazex' : '/products/sahajo'
                          );
                        }}
                      className="w-full rounded-xl border border-slate-100 dark:border-slate-800 p-3.5 text-left hover:border-slate-200 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-all"
                    >
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
                          {product.id === 'amazex' ? (
                            <AmazexMark size={20} />
                          ) : (
                            <SahajoMark size={20} />
                          )}
                          <span>
                            {product.name}
                            <sup className="text-[10px]">{product.trademark}</sup>
                          </span>
                        </span>
                        <span
                          className="font-mono text-[10px] font-semibold px-2 py-0.5 rounded-full"
                          style={{
                            backgroundColor: `${product.accentHex}18`,
                            color: product.accentHex,
                          }}
                        >
                          {product.badge}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-slate-700 dark:text-slate-300 mt-1">{product.subtitle}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{product.description}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Solutions */}
          <div className="relative" onMouseEnter={() => setOpenMenu('solutions')}>
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'solutions' ? null : 'solutions')}
              className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100/80 dark:hover:bg-slate-800/70 hover:text-slate-950 dark:hover:text-white transition-colors"
            >
              Solutions <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
            </button>
            {openMenu === 'solutions' && (
              <div className="absolute left-0 top-full pt-2 w-[360px]">
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] p-3 shadow-elevated space-y-1.5">
                  {SOLUTIONS.map((sol) => (
                    <button
                      key={sol.id}
                      type="button"
                      onClick={() => {
                        const svc = SERVICES.find((s) => s.id === sol.targetServiceId);
                        setOpenMenu(null);
                        if (svc) onOpenModal({ type: 'service', service: svc });
                      }}
                      className="w-full rounded-xl p-3 text-left hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-colors"
                    >
                      <div className="text-sm font-semibold text-slate-900 dark:text-white">{sol.title}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{sol.description}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Industries */}
          <div className="relative" onMouseEnter={() => setOpenMenu('industries')}>
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'industries' ? null : 'industries')}
              className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100/80 dark:hover:bg-slate-800/70 hover:text-slate-950 dark:hover:text-white transition-colors"
            >
              Industries <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
            </button>
            {openMenu === 'industries' && (
              <div className="absolute left-0 top-full pt-2 w-[480px]">
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] p-3 shadow-elevated grid grid-cols-2 gap-1.5">
                  {INDUSTRIES.map((ind) => (
                    <button
                      key={ind.id}
                      type="button"
                      onClick={() => scrollTo('industries')}
                      className="rounded-xl p-2.5 text-left hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-colors"
                    >
                      <div className="text-sm font-semibold text-slate-900 dark:text-white">{ind.name}</div>
                      <div className="text-[11px] font-mono text-[#6D28D9] dark:text-[#A78BFA] mt-0.5">{ind.kpi}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Insights */}
          <button
            type="button"
            onClick={() => scrollTo('insights')}
            className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100/80 dark:hover:bg-slate-800/70 hover:text-slate-950 dark:hover:text-white transition-colors"
          >
            Insights
          </button>

          {/* Company */}
          <div className="relative" onMouseEnter={() => setOpenMenu('company')}>
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'company' ? null : 'company')}
              className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100/80 dark:hover:bg-slate-800/70 hover:text-slate-950 dark:hover:text-white transition-colors"
            >
              Company <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
            </button>
            {openMenu === 'company' && (
              <div className="absolute right-0 top-full pt-2 w-[260px]">
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] p-2 shadow-elevated space-y-0.5">
                  {[
                    { label: 'About Us', section: 'about' as const, icon: Building2 },
                    { label: 'Leadership', section: 'leadership' as const, icon: Users },
                    { label: 'Careers', section: 'careers' as const, icon: Briefcase },
                    { label: 'News & Media', section: 'news' as const, icon: Newspaper },
                  ].map((item) => (
                    <button
                      key={item.section}
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        onOpenModal({ type: 'company', section: item.section });
                      }}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/70 hover:text-slate-950 dark:hover:text-white"
                    >
                      <item.icon className="h-4 w-4 text-slate-400" />
                      {item.label}
                    </button>
                  ))}
                  <div className="my-1 border-t border-slate-100 dark:border-slate-800" />
                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      onOpenModal({ type: 'inquiry' });
                    }}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-[#6D28D9] dark:text-[#A78BFA] hover:bg-[#6D28D9]/5"
                  >
                    Contact Us
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-100/80 dark:bg-[#0F1624] px-2.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-white dark:hover:bg-slate-800 transition-colors"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5 text-amber-400" />
                <span>Light</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-[#6D28D9]" />
                <span>Dark</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onOpenModal({ type: 'search' })}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/80 px-3 py-2 text-xs font-medium text-slate-500 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-white dark:hover:bg-slate-800 hover:text-slate-800 transition-colors"
            title="Search AEVYOM (Cmd+K)"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="font-mono text-[11px] text-slate-400">⌘K</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenModal({ type: 'appointment' })}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-sm font-semibold text-slate-800 dark:text-slate-200 hover:border-[#6D28D9]/50 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            <Calendar className="h-3.5 w-3.5 text-[#6D28D9] dark:text-[#A78BFA]" />
            Book Appointment
          </button>

          <button
            type="button"
            onClick={() => onOpenModal({ type: 'inquiry' })}
            className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#6D28D9] to-[#7C3AED] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:from-[#5B21B6] hover:to-[#6D28D9] transition-all"
          >
            Let&apos;s Talk
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="rounded-lg border border-slate-200 dark:border-slate-700 p-2 text-slate-600 dark:text-amber-400 hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => onOpenModal({ type: 'search' })}
            className="rounded-lg border border-slate-200 dark:border-slate-700 p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
            aria-label="Search"
          >
            <Search className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-lg border border-slate-200 dark:border-slate-700 p-2 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] px-4 py-4 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {['services', 'products', 'industries', 'insights'].map((sec) => (
              <button
                key={sec}
                type="button"
                onClick={() => scrollTo(sec)}
                className="rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-left text-sm font-semibold capitalize text-slate-800 dark:text-slate-200"
              >
                {sec}
              </button>
            ))}
          </div>
          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenModal({ type: 'appointment' });
              }}
              className="flex-1 rounded-lg border border-slate-300 dark:border-slate-700 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-200"
            >
              Book Appointment
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenModal({ type: 'inquiry' });
              }}
              className="flex-1 rounded-lg bg-[#6D28D9] py-2.5 text-sm font-semibold text-white"
            >
              Let&apos;s Talk ↗
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
