import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Award, BookOpen, Laptop, Medal, Sparkles, Trophy } from 'lucide-react';
import { achievementsData } from '../data/schoolData';
import { useApp } from '../context/AppContext';
import { SectionHeader } from './SectionHeader';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Award,
  Laptop,
  BookOpen,
  Medal,
  Sparkles,
};

export const AchievementsSection: React.FC = () => {
  const { pick, t } = useApp();
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="achievements"
      className="relative bg-[#F1F5F9] py-20 dark:bg-[#0B1F3A]/45 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.achievements.eyebrow}
          title={t.achievements.title}
          subtitle={t.achievements.subtitle}
        />

        {/* Animated Vertical Timeline */}
        <div className="relative space-y-8 before:absolute before:bottom-4 before:left-6 before:top-4 before:w-0.5 before:bg-gradient-to-b before:from-[#D4AF37] before:via-[#0D9488] before:to-[#D4AF37]/30 md:before:left-1/2 md:before:-translate-x-1/2">
          {achievementsData.map((item, idx) => {
            const Icon = iconMap[item.iconName] || Trophy;
            const isActive = item.status === 'Active Exhibition';
            const isLeft = idx % 2 === 0;

            return (
              <motion.div
                key={item.id}
                initial={reduceMotion ? {} : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                className={`relative flex items-start gap-6 md:justify-between ${
                  isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline Center Icon */}
                <div
                  className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 shadow-md md:absolute md:left-1/2 md:-translate-x-1/2 ${
                    isActive
                      ? 'border-[#D4AF37] bg-[#0B1F3A] text-[#E8CC6B]'
                      : 'border-[#0D9488]/40 bg-white text-[#0B1F3A] dark:bg-[#061224] dark:text-[#5EEAD4]'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>

                {/* Card */}
                <div className="w-full md:w-[45%]">
                  <div
                    className={`rounded-3xl border p-6 shadow-sm transition hover:shadow-premium ${
                      isActive
                        ? 'border-[#D4AF37] bg-gradient-to-br from-[#0B1F3A] to-[#132E53] text-white'
                        : 'border-slate-200/80 bg-white dark:border-white/10 dark:bg-[#0B1F3A]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`text-xs font-bold uppercase tracking-wider ${
                          isActive ? 'text-[#E8CC6B]' : 'text-[#0D9488] dark:text-[#5EEAD4]'
                        }`}
                      >
                        {pick(item.category)}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                          isActive
                            ? 'bg-[#0D9488] text-white'
                            : 'bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300'
                        }`}
                      >
                        {pick(item.yearOrPeriod)}
                      </span>
                    </div>

                    <h3
                      className={`mt-3 font-display text-lg font-bold ${
                        isActive ? 'text-white' : 'text-[#0B1F3A] dark:text-white'
                      }`}
                    >
                      {pick(item.title)}
                    </h3>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        isActive ? 'text-slate-200' : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {pick(item.description)}
                    </p>
                  </div>
                </div>

                {/* Spacer for alternating desktop layout */}
                <div className="hidden md:block md:w-[45%]" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
