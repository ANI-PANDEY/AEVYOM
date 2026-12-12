import { ArrowRight, BookOpen, Clock } from 'lucide-react';
import type { InsightArticle } from '../types';

interface InsightsSectionProps {
  insights: InsightArticle[];
  loading: boolean;
  onSelectInsight: (slug: string) => void;
  onViewAllInsights: () => void;
}

const CATEGORY_COLORS: Record<string, string> = {
  'AI Architecture': '#7C3AED',
  'Supply Chain & Ops': '#F97316',
  'Cloud & Security': '#0EA5E9',
};

export function InsightsSection({
  insights,
  loading,
  onSelectInsight,
  onViewAllInsights,
}: InsightsSectionProps) {
  return (
    <section
      id="insights"
      className="border-b border-[#E2DDD2] dark:border-slate-800/80 bg-[#F8F6F0] dark:bg-[#07090F] bg-architectural-grid py-20 sm:py-24 transition-colors"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="font-mono text-xs font-semibold tracking-[0.2em] text-[#6D28D9] dark:text-[#A78BFA] uppercase">
              INSIGHTS
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.03em] text-[#0F172A] dark:text-white sm:text-4xl">
              Ideas, trends and technology perspectives.
            </h2>
          </div>

          <button
            type="button"
            onClick={onViewAllInsights}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6D28D9] dark:text-[#A78BFA] hover:opacity-80"
          >
            View All Insights
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {loading
            ? [1, 2, 3].map((skeleton) => (
                <div
                  key={skeleton}
                  className="h-72 animate-pulse rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] p-6"
                />
              ))
            : insights.slice(0, 3).map((article) => {
                const catColor = CATEGORY_COLORS[article.category] ?? '#6D28D9';
                return (
                  <article
                    key={article.slug}
                    className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] p-6 shadow-architectural transition-all hover:-translate-y-0.5 hover:shadow-elevated"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[3px] opacity-75 group-hover:opacity-100"
                      style={{ backgroundColor: catColor }}
                    />
                    <div>
                      <div className="flex items-center justify-between gap-2 pt-1">
                        <span
                          className="font-mono text-[10px] font-semibold tracking-wider px-2.5 py-1 rounded-full uppercase"
                          style={{
                            backgroundColor: `${catColor}18`,
                            color: catColor,
                          }}
                        >
                          {article.category}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-400">
                          <Clock className="h-3 w-3" />
                          {article.readTime}
                        </span>
                      </div>

                      <h3 className="mt-4 text-lg font-bold tracking-tight text-[#0F172A] dark:text-white group-hover:text-[#6D28D9] dark:group-hover:text-[#A78BFA] transition-colors">
                        {article.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 line-clamp-3">
                        {article.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-4">
                      <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        {article.publishedAt}
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectInsight(article.slug)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F172A] dark:text-slate-200 group-hover:text-[#6D28D9] dark:group-hover:text-[#A78BFA]"
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        Read Article
                      </button>
                    </div>
                  </article>
                );
              })}
        </div>
      </div>
    </section>
  );
}
