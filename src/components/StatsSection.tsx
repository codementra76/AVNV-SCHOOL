import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Building2, CalendarCheck, Code2, GraduationCap, Trophy, Users } from 'lucide-react';
import { schoolConfig } from '../config/schoolConfig';
import { useApp } from '../context/AppContext';
import { SectionHeader } from './SectionHeader';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Users,
  GraduationCap,
  Building2,
  Code2,
  Trophy,
  CalendarCheck,
};

const AnimatedCounter: React.FC<{ target: number; suffix?: string }> = ({ target, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      setCount(target);
      return;
    }

    let start = 0;
    const duration = 900;
    const stepTime = 24;
    const steps = Math.max(1, Math.floor(duration / stepTime));
    const increment = target / steps;

    const timer = window.setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        window.clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => window.clearInterval(timer);
  }, [inView, target, reduceMotion]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
};

export const StatsSection: React.FC = () => {
  const { pick, t } = useApp();
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative bg-[#F1F5F9] py-20 dark:bg-[#0B1F3A]/45 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.stats.eyebrow}
          title={t.stats.title}
          subtitle={t.stats.subtitle}
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {schoolConfig.stats.map((stat, idx) => {
            const Icon = iconMap[stat.iconName] || Users;
            const hasValue = stat.verifiedValue !== null;

            return (
              <motion.div
                key={stat.id}
                initial={reduceMotion ? {} : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-[#D4AF37]/50 hover:shadow-premium dark:border-white/10 dark:bg-[#0B1F3A]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0B1F3A]/5 text-[#0B1F3A] transition group-hover:bg-[#0B1F3A] group-hover:text-[#D4AF37] dark:bg-white/10 dark:text-[#E8CC6B]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                      hasValue
                        ? 'bg-[#0D9488]/15 text-[#0D9488] dark:text-[#5EEAD4]'
                        : 'bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300'
                    }`}
                  >
                    {hasValue ? 'Verified Showcase' : 'Configurable'}
                  </span>
                </div>

                <div className="mt-6">
                  {hasValue ? (
                    <p className="font-display text-4xl font-extrabold text-[#0B1F3A] dark:text-white">
                      <AnimatedCounter target={stat.verifiedValue!} suffix={stat.suffix} />
                    </p>
                  ) : (
                    <p className="font-display text-2xl font-bold text-[#0B1F3A]/75 dark:text-[#E8CC6B]">
                      {t.stats.toBeUpdated}
                    </p>
                  )}

                  <h3 className="mt-2 font-display text-base font-semibold text-[#0B1F3A] dark:text-slate-100">
                    {pick(stat.label)}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{pick(stat.note)}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
