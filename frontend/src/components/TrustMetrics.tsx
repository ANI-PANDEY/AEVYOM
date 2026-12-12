import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { TRUST_METRICS } from '../data/platformData';

const METRIC_ACCENTS = ['#6D28D9', '#0EA5E9', '#2563EB', '#F97316'];

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  useEffect(() => {
    if (!isInView) return;
    let frame = 0;
    const totalFrames = 36;
    const timer = setInterval(() => {
      frame += 1;
      const progress = Math.min(frame / totalFrames, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(target * eased));
      if (frame >= totalFrames) clearInterval(timer);
    }, 24);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export function TrustMetrics() {
  return (
    <section className="border-b border-[#E2DDD2] dark:border-slate-800/80 bg-[#FAF9F5] dark:bg-[#0B0F19] transition-colors">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 divide-y divide-[#E2DDD2] dark:divide-slate-800 sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
          {TRUST_METRICS.map((item, idx) => (
            <div key={item.label} className="px-6 py-8 sm:py-10">
              <div className="flex items-center gap-2">
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: METRIC_ACCENTS[idx % METRIC_ACCENTS.length] }}
                />
                <span className="font-mono text-[10px] font-semibold tracking-[0.18em] text-slate-400 dark:text-slate-500">
                  {item.monoTag}
                </span>
              </div>
              <div className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F172A] dark:text-white sm:text-3xl">
                {item.isNumeric && typeof item.value === 'number' ? (
                  <AnimatedCounter target={item.value} suffix={item.suffix} />
                ) : (
                  item.value
                )}
              </div>
              <div className="mt-1 text-sm font-medium text-slate-500 dark:text-slate-400">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
