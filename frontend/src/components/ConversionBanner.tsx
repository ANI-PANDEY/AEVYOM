import { ArrowRight, Calendar } from 'lucide-react';

interface ConversionBannerProps {
  onGetInTouch: () => void;
  onScheduleCall: () => void;
}

export function ConversionBanner({ onGetInTouch, onScheduleCall }: ConversionBannerProps) {
  return (
    <section className="bg-white dark:bg-[#0B1120] py-16 sm:py-20 transition-colors">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-conversion px-5 py-10 text-white shadow-elevated sm:px-14 sm:py-16">
          {/* Subtle architectural hairline overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-15"
            style={{
              backgroundImage:
                'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />

          <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
                Let&apos;s build what&apos;s next together.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/90 sm:text-lg">
                Whether it&apos;s a business challenge, a product idea or a strategic partnership,
                our team is here to help.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 shrink-0">
              <button
                type="button"
                onClick={onGetInTouch}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#0F172A] shadow-sm hover:bg-slate-100 transition-colors"
              >
                Get in Touch
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onScheduleCall}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-white/50 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm hover:bg-white/20 transition-colors"
              >
                <Calendar className="h-4 w-4" />
                Schedule a Call
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
