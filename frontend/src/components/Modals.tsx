import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Cpu,
  Layers,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { api } from '../lib/api';
import { AppointmentModal } from './AppointmentModal';
import { COMPANY_SECTIONS, PRODUCTS, SERVICES } from '../data/platformData';
import type { AppRoute } from '../lib/router';
import type {
  ActiveModal,
  CaseStudy,
  InsightArticle,
  SearchResultItem,
} from '../types';

interface ModalsProps {
  modal: ActiveModal;
  insights: InsightArticle[];
  onClose: () => void;
  onOpenModal: (modal: ActiveModal) => void;
  onNavigate?: (route: AppRoute) => void;
}

const inputClass =
  'w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-[#6D28D9] dark:focus:border-[#A78BFA] focus:outline-none';

function ModalShell({
  title,
  eyebrow,
  onClose,
  maxWidth = 'max-w-2xl',
  children,
}: {
  title: string;
  eyebrow?: string;
  onClose: () => void;
  maxWidth?: string;
  children: ReactNode;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`relative w-full ${maxWidth} max-h-[88vh] overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] shadow-elevated`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0B1120]/95 px-6 py-4 backdrop-blur-md">
          <div>
            {eyebrow && (
              <div className="font-mono text-[10px] font-semibold tracking-[0.2em] text-[#6D28D9] dark:text-[#A78BFA] uppercase">
                {eyebrow}
              </div>
            )}
            <h3 className="mt-0.5 text-lg font-extrabold text-[#0F172A] dark:text-white">
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg border border-slate-200 dark:border-slate-700 p-1.5 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

function SearchModal({
  onClose,
  onOpenModal,
  onNavigate,
}: {
  onClose: () => void;
  onOpenModal: (m: ActiveModal) => void;
  onNavigate?: (route: AppRoute) => void;
}) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResultItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await api.search(query);
        if (active) setResults(res.results);
      } catch {
        if (active) setResults([]);
      } finally {
        if (active) setLoading(false);
      }
    }, 150);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [query]);

  const handleSelect = (item: SearchResultItem) => {
    if (item.category === 'Service') {
      const svc = SERVICES.find((s) => s.id === item.id);
      if (svc) return onOpenModal({ type: 'service', service: svc });
    }
    if (item.category === 'Product') {
      if (onNavigate && (item.id === 'amazex' || item.id === 'sahajo')) {
        onClose();
        onNavigate(item.id === 'amazex' ? '/products/amazex' : '/products/sahajo');
        return;
      }
      const prod = PRODUCTS.find((p) => p.id === item.id);
      if (prod) return onOpenModal({ type: 'product', product: prod });
    }
    if (item.category === 'Insight' && item.slug) {
      return onOpenModal({ type: 'insight', slug: item.slug });
    }
    onClose();
    const target = document.getElementById(item.href.replace('#', ''));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/70 p-4 pt-20 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] shadow-elevated"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 dark:border-slate-800 px-4 py-3.5">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search services, Amazex, Sahajo, industries, insights..."
            className="w-full bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded border border-slate-200 dark:border-slate-700 px-2 py-0.5 font-mono text-[10px] text-slate-500 dark:text-slate-400"
          >
            ESC
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-2">
          {loading && (
            <div className="px-4 py-6 text-center font-mono text-xs text-slate-400">
              SEARCHING AEVYOM INDEX...
            </div>
          )}
          {!loading && results.length === 0 && (
            <div className="px-4 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
              No matching services, products, or insights found.
            </div>
          )}
          {!loading &&
            results.map((item) => (
              <button
                key={`${item.category}-${item.id}`}
                type="button"
                onClick={() => handleSelect(item)}
                className="flex w-full items-start justify-between gap-3 rounded-xl px-3.5 py-3 text-left hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-colors"
              >
                <div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    {item.title}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                    {item.description}
                  </div>
                </div>
                <span className="shrink-0 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#6D28D9] dark:text-[#A78BFA]">
                  {item.category}
                </span>
              </button>
            ))}
        </div>
      </div>
    </div>
  );
}

function InquiryModal({
  preselectedInterest,
  onClose,
}: {
  preselectedInterest?: string;
  onClose: () => void;
}) {
  const [name, setName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [company, setCompany] = useState('');
  const [interest, setInterest] = useState(preselectedInterest || 'AI & Automation');
  const [projectDetails, setProjectDetails] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const res = await api.submitInquiry({
        name,
        workEmail,
        company,
        interest,
        projectDetails,
      });
      setSuccessMsg(res.message);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit inquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ModalShell eyebrow="LET'S BUILD TOGETHER" title="Start a Conversation with AEVYOM" onClose={onClose}>
      {successMsg ? (
        <div className="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 p-6 text-center">
          <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600 dark:text-emerald-400" />
          <h4 className="mt-3 text-base font-bold text-slate-900 dark:text-white">Inquiry Received</h4>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{successMsg}</p>
          <button
            type="button"
            onClick={onClose}
            className="mt-5 rounded-xl bg-[#6D28D9] px-5 py-2.5 text-sm font-semibold text-white"
          >
            Done
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Rivera"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Work Email *
              </label>
              <input
                type="email"
                required
                value={workEmail}
                onChange={(e) => setWorkEmail(e.target.value)}
                placeholder="alex@enterprise.com"
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Company *
              </label>
              <input
                type="text"
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Acme Global Corp"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Service / Product Interest *
              </label>
              <select
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
                className={inputClass}
              >
                <option value="AI & Automation">AI &amp; Automation</option>
                <option value="Product Engineering">Product Engineering</option>
                <option value="Cloud & DevOps">Cloud &amp; DevOps</option>
                <option value="Data & Analytics">Data &amp; Analytics</option>
                <option value="Digital Transformation">Digital Transformation</option>
                <option value="Technology Consulting">Technology Consulting</option>
                <option value="Amazex® Enterprise Intelligence OS">
                  Amazex® — Enterprise Intelligence OS
                </option>
                <option value="Sahajo® Business Operations OS">
                  Sahajo® — Business Operations OS
                </option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Project Scope &amp; Goals *
            </label>
            <textarea
              required
              rows={4}
              value={projectDetails}
              onChange={(e) => setProjectDetails(e.target.value)}
              placeholder="Tell us about your current architecture, timeline, and business objectives..."
              className={inputClass}
            />
          </div>

          {error && <p className="text-xs font-medium text-rose-500">{error}</p>}

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-xl bg-[#6D28D9] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#5B21B6] disabled:opacity-60"
            >
              {submitting ? 'Submitting...' : 'Submit Inquiry'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </form>
      )}
    </ModalShell>
  );
}

function ConsultationModal({
  preselectedTopic,
  onClose,
}: {
  preselectedTopic?: string;
  onClose: () => void;
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [preferredDate, setPreferredDate] = useState('2026-12-15');
  const [timeSlot, setTimeSlot] = useState('10:00 AM – 10:45 AM EST');
  const [topic, setTopic] = useState(preselectedTopic || 'Enterprise AI & Architecture Review');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const res = await api.scheduleConsultation({
        name,
        email,
        preferredDate,
        timeSlot,
        topic,
      });
      setSuccessMsg(res.message);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to book consultation.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ModalShell eyebrow="EXECUTIVE & ARCHITECTURE BRIEFING" title="Schedule a Call" onClose={onClose}>
      {successMsg ? (
        <div className="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 p-6 text-center">
          <Calendar className="mx-auto h-10 w-10 text-emerald-600 dark:text-emerald-400" />
          <h4 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
            Consultation Booked
          </h4>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{successMsg}</p>
          <button
            type="button"
            onClick={onClose}
            className="mt-5 rounded-xl bg-[#6D28D9] px-5 py-2.5 text-sm font-semibold text-white"
          >
            Close
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Your Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jordan Blake"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Work Email *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jordan@company.com"
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Preferred Date *
              </label>
              <input
                type="date"
                required
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Time Slot *
              </label>
              <select
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                className={inputClass}
              >
                <option value="10:00 AM – 10:45 AM EST">10:00 AM – 10:45 AM EST</option>
                <option value="01:30 PM – 02:15 PM EST">01:30 PM – 02:15 PM EST</option>
                <option value="04:00 PM – 04:45 PM EST">04:00 PM – 04:45 PM EST</option>
                <option value="11:00 AM – 11:45 AM IST">11:00 AM – 11:45 AM IST</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Discussion Topic *
            </label>
            <input
              type="text"
              required
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className={inputClass}
            />
          </div>

          {error && <p className="text-xs font-medium text-rose-500">{error}</p>}

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-xl bg-[#6D28D9] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#5B21B6] disabled:opacity-60"
            >
              {submitting ? 'Confirming...' : 'Confirm Call'}
              <Calendar className="h-4 w-4" />
            </button>
          </div>
        </form>
      )}
    </ModalShell>
  );
}

function CaseStudyModal({
  slug,
  onClose,
  onOpenModal,
}: {
  slug: string;
  onClose: () => void;
  onOpenModal: (m: ActiveModal) => void;
}) {
  const [caseStudy, setCaseStudy] = useState<CaseStudy | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    api
      .getCaseStudyBySlug(slug)
      .then((res) => {
        if (active) setCaseStudy(res.caseStudy);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  return (
    <ModalShell
      eyebrow="CASE STUDY • ARCHITECTURE & OUTCOME"
      title={caseStudy?.headline ?? 'Enterprise Retail Transformation'}
      maxWidth="max-w-3xl"
      onClose={onClose}
    >
      {loading ? (
        <div className="py-12 text-center font-mono text-xs text-slate-400">
          LOADING CASE STUDY TELEMETRY...
        </div>
      ) : !caseStudy ? (
        <div className="py-8 text-center text-sm text-slate-600 dark:text-slate-300">
          Case study details are currently unavailable. Please ensure the backend server is running.
        </div>
      ) : (
        <div className="space-y-6">
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {caseStudy.summary}
          </p>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {caseStudy.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-3.5"
              >
                <div className="text-xl font-extrabold text-[#6D28D9] dark:text-[#A78BFA]">
                  {m.value}
                </div>
                <div className="text-xs font-bold text-slate-900 dark:text-white mt-0.5">
                  {m.label}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {m.detail}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-rose-200/80 dark:border-rose-900/60 bg-rose-50/40 dark:bg-rose-950/20 p-4">
              <div className="font-mono text-[10px] font-bold tracking-wider text-rose-700 dark:text-rose-400 uppercase">
                BEFORE AEVYOM
              </div>
              <div className="mt-3 space-y-2.5">
                {caseStudy.beforeWorkflow.map((w) => (
                  <div
                    key={w.step}
                    className="rounded-lg bg-white dark:bg-slate-900 p-2.5 border border-rose-100 dark:border-rose-900/40"
                  >
                    <div className="text-xs font-bold text-slate-900 dark:text-white">
                      {w.step}. {w.title}
                    </div>
                    <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
                      {w.detail}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/40 dark:bg-emerald-950/20 p-4">
              <div className="font-mono text-[10px] font-bold tracking-wider text-emerald-700 dark:text-emerald-400 uppercase">
                AFTER AEVYOM (SAHAJO® + AMAZEX®)
              </div>
              <div className="mt-3 space-y-2.5">
                {caseStudy.afterWorkflow.map((w) => (
                  <div
                    key={w.step}
                    className="rounded-lg bg-white dark:bg-slate-900 p-2.5 border border-emerald-100 dark:border-emerald-900/40"
                  >
                    <div className="text-xs font-bold text-slate-900 dark:text-white">
                      {w.step}. {w.title}
                    </div>
                    <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
                      {w.detail}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <div className="font-mono text-[10px] font-semibold tracking-wider text-slate-500 dark:text-slate-400 uppercase">
              PRODUCTION STACK
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {caseStudy.architectureStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-1 font-mono text-xs text-slate-700 dark:text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex justify-end border-t border-slate-100 dark:border-slate-800 pt-4">
            <button
              type="button"
              onClick={() =>
                onOpenModal({ type: 'inquiry', preselectedInterest: 'Sahajo® Business Operations OS' })
              }
              className="inline-flex items-center gap-2 rounded-xl bg-[#6D28D9] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#5B21B6]"
            >
              Discuss a Similar Architecture
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </ModalShell>
  );
}

function InsightModal({ slug, onClose }: { slug: string; onClose: () => void }) {
  const [article, setArticle] = useState<InsightArticle | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    api
      .getInsightBySlug(slug)
      .then((res) => {
        if (active) setArticle(res.insight);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  return (
    <ModalShell
      eyebrow={article ? `${article.category} • ${article.publishedAt}` : 'INSIGHTS'}
      title={article?.title ?? 'Engineering Perspective'}
      maxWidth="max-w-2xl"
      onClose={onClose}
    >
      {loading ? (
        <div className="py-10 text-center font-mono text-xs text-slate-400">
          LOADING ARTICLE...
        </div>
      ) : !article ? (
        <div className="py-8 text-center text-sm text-slate-600 dark:text-slate-300">
          Article could not be loaded. Please ensure the backend server is running.
        </div>
      ) : (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-4 text-xs text-slate-500 dark:text-slate-400">
            <div>
              <span className="font-semibold text-slate-900 dark:text-white">
                {article.author.name}
              </span>{' '}
              — {article.author.role}
            </div>
            <span className="inline-flex items-center gap-1 font-mono">
              <Clock className="h-3.5 w-3.5" />
              {article.readTime}
            </span>
          </div>

          <div className="space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {(article.content ?? article.summary).split('\n\n').map((block, idx) => {
              if (block.startsWith('## ')) {
                return (
                  <h4 key={idx} className="pt-2 text-base font-extrabold text-slate-900 dark:text-white">
                    {block.replace('## ', '')}
                  </h4>
                );
              }
              if (block.startsWith('### ')) {
                return (
                  <h5 key={idx} className="pt-1 text-sm font-bold text-[#6D28D9] dark:text-[#A78BFA]">
                    {block.replace('### ', '')}
                  </h5>
                );
              }
              if (block.includes('\n- ')) {
                const lines = block.split('\n');
                return (
                  <div key={idx} className="space-y-1.5">
                    {lines.map((line, lIdx) =>
                      line.startsWith('- ') ? (
                        <div key={lIdx} className="flex items-start gap-2 pl-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6D28D9] dark:bg-[#A78BFA]" />
                          <span>{line.replace('- ', '').replace(/\*\*/g, '')}</span>
                        </div>
                      ) : (
                        <p key={lIdx}>{line.replace(/\*\*/g, '')}</p>
                      )
                    )}
                  </div>
                );
              }
              return <p key={idx}>{block.replace(/\*\*/g, '')}</p>;
            })}
          </div>
        </div>
      )}
    </ModalShell>
  );
}

export function Modals({ modal, insights, onClose, onOpenModal, onNavigate }: ModalsProps) {
  if (modal.type === 'none') return null;

  if (modal.type === 'search') {
    return <SearchModal onClose={onClose} onOpenModal={onOpenModal} onNavigate={onNavigate} />;
  }

  if (modal.type === 'inquiry') {
    return <InquiryModal preselectedInterest={modal.preselectedInterest} onClose={onClose} />;
  }

  if (modal.type === 'consultation') {
    return <ConsultationModal preselectedTopic={modal.preselectedTopic} onClose={onClose} />;
  }

  if (modal.type === 'appointment') {
    return <AppointmentModal preselectedFocus={modal.preselectedFocus} onClose={onClose} />;
  }

  if (modal.type === 'case-study') {
    return <CaseStudyModal slug={modal.slug} onClose={onClose} onOpenModal={onOpenModal} />;
  }

  if (modal.type === 'insight') {
    return <InsightModal slug={modal.slug} onClose={onClose} />;
  }

  if (modal.type === 'all-insights') {
    return (
      <ModalShell
        eyebrow="AEVYOM EDITORIAL"
        title="All Engineering Perspectives"
        maxWidth="max-w-3xl"
        onClose={onClose}
      >
        <div className="space-y-3">
          {insights.map((item) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => onOpenModal({ type: 'insight', slug: item.slug })}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-800 p-4 text-left hover:border-[#6D28D9]/40 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all"
            >
              <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
                <span className="text-[#6D28D9] dark:text-[#A78BFA] font-semibold">
                  {item.category}
                </span>
                <span>
                  {item.publishedAt} • {item.readTime}
                </span>
              </div>
              <div className="mt-1.5 text-base font-bold text-slate-900 dark:text-white">
                {item.title}
              </div>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{item.summary}</p>
            </button>
          ))}
        </div>
      </ModalShell>
    );
  }

  if (modal.type === 'service') {
    const { service } = modal;
    return (
      <ModalShell
        eyebrow={`SERVICE ARCHITECTURE • ${service.telemetryLabel}`}
        title={service.title}
        maxWidth="max-w-2xl"
        onClose={onClose}
      >
        <div className="space-y-6">
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {service.tagline}
          </p>

          <div>
            <div className="font-mono text-[10px] font-semibold tracking-wider text-slate-500 dark:text-slate-400 uppercase">
              DELIVERY WORKFLOW
            </div>
            <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {service.workflowSteps.map((w) => (
                <div
                  key={w.step}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-3.5"
                >
                  <div className="font-mono text-xs font-bold text-[#6D28D9] dark:text-[#A78BFA]">
                    {w.step}
                  </div>
                  <div className="mt-1 text-xs font-bold text-slate-900 dark:text-white">
                    {w.label}
                  </div>
                  <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
                    {w.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="font-mono text-[10px] font-semibold tracking-wider text-slate-500 dark:text-slate-400 uppercase">
              KEY DELIVERABLES
            </div>
            <ul className="mt-2.5 space-y-2">
              {service.deliverables.map((d) => (
                <li
                  key={d}
                  className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300"
                >
                  <Sparkles className="h-4 w-4 shrink-0 text-[#6D28D9] dark:text-[#A78BFA]" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="font-mono text-[10px] font-semibold tracking-wider text-slate-500 dark:text-slate-400 uppercase">
              CORE TECHNOLOGIES
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {service.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-2.5 py-1 font-mono text-xs text-slate-700 dark:text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-3 border-t border-slate-100 dark:border-slate-800 pt-4">
            <button
              type="button"
              onClick={() => onOpenModal({ type: 'inquiry', preselectedInterest: service.title })}
              className="inline-flex items-center gap-2 rounded-xl bg-[#6D28D9] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#5B21B6]"
            >
              Inquire About {service.title}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </ModalShell>
    );
  }

  if (modal.type === 'product') {
    const { product } = modal;
    return (
      <ModalShell
        eyebrow={product.badge}
        title={`${product.name}${product.trademark} — ${product.subtitle}`}
        maxWidth="max-w-2xl"
        onClose={onClose}
      >
        <div className="space-y-6">
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {product.description}
          </p>

          <div className="space-y-3">
            <div className="font-mono text-[10px] font-semibold tracking-wider text-slate-500 dark:text-slate-400 uppercase">
              END-TO-END PLATFORM WORKFLOW
            </div>
            {product.workflowPipeline.map((step) => (
              <div
                key={step.id}
                className="flex items-start justify-between gap-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-4"
              >
                <div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    {step.title}
                  </div>
                  <div className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                    {step.detail}
                  </div>
                </div>
                <span
                  className="shrink-0 rounded-full px-2.5 py-1 font-mono text-[10px] font-bold"
                  style={{
                    backgroundColor: `${product.accentHex}18`,
                    color: product.accentHex,
                  }}
                >
                  {step.metric}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap justify-end gap-3 border-t border-slate-100 dark:border-slate-800 pt-4">
            <button
              type="button"
              onClick={() =>
                onOpenModal({
                  type: 'appointment',
                  preselectedFocus: product.id,
                })
              }
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              <Calendar className="h-4 w-4" />
              {product.id === 'amazex'
                ? 'Book Amazex Services Appointment'
                : 'Book Sahajo Product Appointment'}
            </button>
            <button
              type="button"
              onClick={() =>
                onOpenModal({
                  type: 'inquiry',
                  preselectedInterest: `${product.name}${product.trademark} ${product.subtitle}`,
                })
              }
              className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white"
              style={{ backgroundColor: product.accentHex }}
            >
              Request Deployment
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </ModalShell>
    );
  }

  if (modal.type === 'company') {
    const info = COMPANY_SECTIONS[modal.section];
    return (
      <ModalShell eyebrow={info.eyebrow} title={info.title} onClose={onClose}>
        <div className="space-y-5">
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{info.lead}</p>
          <div className="space-y-3">
            {info.points.map((pt) => (
              <div
                key={pt.title}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-4"
              >
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                  {modal.section === 'careers' ? (
                    <Cpu className="h-4 w-4 text-[#6D28D9] dark:text-[#A78BFA]" />
                  ) : (
                    <Layers className="h-4 w-4 text-[#6D28D9] dark:text-[#A78BFA]" />
                  )}
                  {pt.title}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {pt.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </ModalShell>
    );
  }

  return null;
}
