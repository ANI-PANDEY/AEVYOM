import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Github, Linkedin, Youtube } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { INDUSTRIES, PRODUCTS, SERVICES } from '../data/platformData';
import { api } from '../lib/api';
import { useTheme } from '../lib/theme';
import type { AppRoute } from '../lib/router';
import type { ActiveModal } from '../types';

interface FooterProps {
  onOpenModal: (modal: ActiveModal) => void;
  onNavigate: (route: AppRoute) => void;
}

export function Footer({ onOpenModal, onNavigate }: FooterProps) {
  const { theme } = useTheme();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubscribe = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus('submitting');
    setFeedback('');
    try {
      const res = await api.subscribeNewsletter(email.trim());
      setStatus('success');
      setFeedback(res.message);
      if (!res.alreadySubscribed) setEmail('');
    } catch (err) {
      setStatus('error');
      setFeedback(err instanceof Error ? err.message : 'Unable to subscribe right now.');
    }
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#07090F] text-slate-600 dark:text-slate-300 transition-colors">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand */}
          <div className="lg:col-span-3">
            <BrandLogo darkText={theme === 'light'} />
            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Engineering intelligent software, building scalable platforms, and creating products
              that drive real business impact.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="AEVYOM on LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0F1624] text-slate-500 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="AEVYOM on YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0F1624] text-slate-500 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                <Youtube className="h-4 w-4" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                aria-label="AEVYOM on GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0F1624] text-slate-500 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="AEVYOM on X"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0F1624] font-mono text-xs font-bold text-slate-500 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                𝕏
              </a>
            </div>
          </div>

          {/* Column 2: Services */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-[#0F172A] dark:text-white uppercase">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((svc) => (
                <li key={svc.id}>
                  <button
                    type="button"
                    onClick={() => onOpenModal({ type: 'service', service: svc })}
                    className="text-left text-slate-600 dark:text-slate-400 hover:text-[#6D28D9] dark:hover:text-white transition-colors"
                  >
                    {svc.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Products */}
          <div className="lg:col-span-1">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-[#0F172A] dark:text-white uppercase">
              Products
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PRODUCTS.map((product) => (
                <li key={product.id}>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate(product.id === 'amazex' ? '/products/amazex' : '/products/sahajo')
                    }
                    className="capitalize text-slate-600 dark:text-slate-400 hover:text-[#6D28D9] dark:hover:text-white transition-colors"
                  >
                    {product.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Industries */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-[#0F172A] dark:text-white uppercase">
              Industries
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {INDUSTRIES.map((ind) => (
                <li key={ind.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo('industries')}
                    className="text-left text-slate-600 dark:text-slate-400 hover:text-[#6D28D9] dark:hover:text-white transition-colors"
                  >
                    {ind.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Company */}
          <div className="lg:col-span-1">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-[#0F172A] dark:text-white uppercase">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal({ type: 'company', section: 'about' })}
                  className="text-slate-600 dark:text-slate-400 hover:text-[#6D28D9] dark:hover:text-white transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal({ type: 'company', section: 'leadership' })}
                  className="text-slate-600 dark:text-slate-400 hover:text-[#6D28D9] dark:hover:text-white transition-colors"
                >
                  Leadership
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal({ type: 'company', section: 'careers' })}
                  className="text-slate-600 dark:text-slate-400 hover:text-[#6D28D9] dark:hover:text-white transition-colors"
                >
                  Careers
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal({ type: 'company', section: 'news' })}
                  className="text-slate-600 dark:text-slate-400 hover:text-[#6D28D9] dark:hover:text-white transition-colors"
                >
                  News &amp; Media
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal({ type: 'inquiry' })}
                  className="text-slate-600 dark:text-slate-400 hover:text-[#6D28D9] dark:hover:text-white transition-colors"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Column 6: Stay Updated */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-[#0F172A] dark:text-white uppercase">
              Stay Updated
            </h3>
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
              Get the latest insights, product updates and company news.
            </p>
            <form onSubmit={handleSubscribe} className="mt-4 flex items-center gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Work email address"
                aria-label="Email address for newsletter"
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0F1624] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-[#6D28D9] dark:focus:border-[#7C3AED] focus:outline-none"
              />
              <button
                type="submit"
                disabled={status === 'submitting'}
                aria-label="Subscribe to newsletter"
                className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-xl bg-[#6D28D9] text-white hover:bg-[#5B21B6] disabled:opacity-60 transition-colors"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
            {feedback && (
              <p
                className={`mt-2.5 flex items-center gap-1.5 text-xs ${
                  status === 'error'
                    ? 'text-rose-600 dark:text-rose-400'
                    : 'text-emerald-600 dark:text-emerald-400'
                }`}
              >
                {status === 'success' && <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />}
                <span>{feedback}</span>
              </p>
            )}
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-slate-200 dark:border-slate-800/80 pt-8 text-xs text-slate-500 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <div>© 2026 AEVYOM Technologies. All rights reserved.</div>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenModal({ type: 'company', section: 'privacy' })}
              className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenModal({ type: 'company', section: 'terms' })}
              className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors"
            >
              Terms of Use
            </button>
            <button
              type="button"
              onClick={() => onOpenModal({ type: 'company', section: 'cookies' })}
              className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors"
            >
              Cookie Policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
