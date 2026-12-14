import { useState, type FormEvent } from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2, Github, Linkedin, Youtube } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { INDUSTRIES, PRODUCTS, SERVICES } from '../data/platformData';
import { api } from '../lib/api';
import { useTheme } from '../lib/theme';
import type { AppRoute } from '../lib/router';
import type { ActiveModal } from '../types';

interface FooterProps {
  onOpenModal?: (modal: ActiveModal) => void;
  onNavigate?: (route: AppRoute) => void;
}

const linkClass =
  'group inline-flex items-center gap-1 text-left text-slate-600 dark:text-slate-400 hover:text-[#6D28D9] dark:hover:text-white transition-colors';

export function Footer(_props: FooterProps) {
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

  return (
    <footer className="border-t border-[#E2DDD2] dark:border-slate-800/80 bg-white dark:bg-[#07090F] text-slate-600 dark:text-slate-300 transition-colors">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.55fr_1.05fr_0.8fr_1.2fr_0.9fr_1.45fr]">
          {/* Column 1: Brand */}
          <div>
            <BrandLogo darkText={theme === 'light'} />
            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Engineering intelligent software, building scalable platforms, and creating products
              that drive real business impact.
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="AEVYOM on LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2DDD2] dark:border-slate-800 bg-[#FAF9F5] dark:bg-[#0F1624] text-slate-500 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="AEVYOM on YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2DDD2] dark:border-slate-800 bg-[#FAF9F5] dark:bg-[#0F1624] text-slate-500 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                <Youtube className="h-4 w-4" />
              </a>
              <a
                href="https://github.com/ANI-PANDEY/AEVYOM"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="AEVYOM on GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2DDD2] dark:border-slate-800 bg-[#FAF9F5] dark:bg-[#0F1624] text-slate-500 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="AEVYOM on X"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2DDD2] dark:border-slate-800 bg-[#FAF9F5] dark:bg-[#0F1624] font-mono text-xs font-bold text-slate-500 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                𝕏
              </a>
            </div>
          </div>

          {/* Column 2: Services (Opens explained page in new window) */}
          <div>
            <h3 className="font-mono text-xs font-semibold tracking-wider text-[#0B0F17] dark:text-white uppercase">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((svc) => (
                <li key={svc.id}>
                  <a
                    href={`/services/${svc.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    <span>{svc.title}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Products (Opens dedicated product site in new window) */}
          <div>
            <h3 className="font-mono text-xs font-semibold tracking-wider text-[#0B0F17] dark:text-white uppercase">
              Products
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PRODUCTS.map((product) => (
                <li key={product.id}>
                  <a
                    href={product.id === 'amazex' ? '/products/amazex' : '/products/sahajo'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${linkClass} capitalize`}
                  >
                    <span>{product.name}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Industries (Opens explained industry blueprint in new window) */}
          <div>
            <h3 className="font-mono text-xs font-semibold tracking-wider text-[#0B0F17] dark:text-white uppercase">
              Industries
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {INDUSTRIES.map((ind) => (
                <li key={ind.id}>
                  <a
                    href={`/industries/${ind.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    <span>{ind.name}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Company (Opens explained company page in new window) */}
          <div>
            <h3 className="font-mono text-xs font-semibold tracking-wider text-[#0B0F17] dark:text-white uppercase">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: 'About Us', href: '/company/about' },
                { label: 'Leadership', href: '/company/leadership' },
                { label: 'Careers', href: '/company/careers' },
                { label: 'News & Media', href: '/company/news' },
                { label: 'Contact Us', href: '/company/contact' },
              ].map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 6: Stay Updated */}
          <div>
            <h3 className="font-mono text-xs font-semibold tracking-wider text-[#0B0F17] dark:text-white uppercase">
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
                className="w-full rounded-xl border border-[#E2DDD2] dark:border-slate-700 bg-[#FAF9F5] dark:bg-[#0F1624] px-3.5 py-2.5 text-sm text-[#0B0F17] dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-[#6D28D9] dark:focus:border-[#7C3AED] focus:outline-none"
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

        {/* Bottom Legal Bar (Opens explained legal pages in new window) */}
        <div className="mt-14 flex flex-col gap-4 border-t border-[#E2DDD2] dark:border-slate-800/80 pt-8 text-xs text-slate-500 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <div>© 2026 AEVYOM Technologies. All rights reserved.</div>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="/legal/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0B0F17] dark:hover:text-slate-200 transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="/legal/terms"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0B0F17] dark:hover:text-slate-200 transition-colors"
            >
              Terms of Use
            </a>
            <a
              href="/legal/cookies"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0B0F17] dark:hover:text-slate-200 transition-colors"
            >
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
