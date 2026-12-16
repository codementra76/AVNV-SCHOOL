import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Droplets,
  Library,
  Microscope,
  Monitor,
  School,
  TabletSmartphone,
  Trees,
} from 'lucide-react';
import { facilitiesData } from '../data/schoolData';
import { useApp } from '../context/AppContext';
import { SectionHeader } from './SectionHeader';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Monitor,
  School,
  Library,
  Microscope,
  Trees,
  Droplets,
  TabletSmartphone,
};

export const FacilitiesSection: React.FC = () => {
  const { pick, t } = useApp();
  const reduceMotion = useReducedMotion();

  return (
    <section id="facilities" className="relative bg-white py-20 dark:bg-[#061224] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.facilities.eyebrow}
          title={t.facilities.title}
          subtitle={t.facilities.subtitle}
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {facilitiesData.map((facility, idx) => {
            const Icon = iconMap[facility.iconName] || School;
            const isHighlight = facility.confirmationStatus === 'highlight';

            return (
              <motion.article
                key={facility.id}
                initial={reduceMotion ? {} : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group overflow-hidden rounded-3xl border border-slate-200/80 bg-[#F1F5F9]/60 shadow-sm transition hover:-translate-y-1 hover:border-[#D4AF37]/50 hover:bg-white hover:shadow-premium dark:border-white/10 dark:bg-[#0B1F3A] dark:hover:bg-[#0F294D]"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={facility.image}
                    alt={pick(facility.name)}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#061224]/75 via-transparent to-transparent" />
                  <span
                    className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-semibold backdrop-blur-md ${
                      isHighlight
                        ? 'bg-[#0D9488] text-white'
                        : 'bg-[#061224]/75 text-slate-200 border border-white/15'
                    }`}
                  >
                    {isHighlight ? t.facilities.confirmedHighlight : t.facilities.pendingConfirm}
                  </span>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0B1F3A] text-[#D4AF37] dark:bg-white/10">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#0B1F3A] dark:text-white">
                      {pick(facility.name)}
                    </h3>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {pick(facility.description)}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
