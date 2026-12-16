import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Activity,
  BookOpenText,
  Calculator,
  ChevronDown,
  FlaskConical,
  Globe2,
  Laptop,
  Wrench,
} from 'lucide-react';
import { academicProgramsData } from '../data/schoolData';
import { useApp } from '../context/AppContext';
import { SectionHeader } from './SectionHeader';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Calculator,
  FlaskConical,
  Globe2,
  BookOpenText,
  Laptop,
  Activity,
  Wrench,
};

export const AcademicsSection: React.FC = () => {
  const { pick, t } = useApp();
  const [expandedId, setExpandedId] = useState<string | null>('it');
  const reduceMotion = useReducedMotion();

  return (
    <section id="academics" className="relative bg-[#F1F5F9] py-20 dark:bg-[#0B1F3A]/40 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.academics.eyebrow}
          title={t.academics.title}
          subtitle={t.academics.subtitle}
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {academicProgramsData.map((program, idx) => {
            const Icon = iconMap[program.iconName] || BookOpenText;
            const isOpen = expandedId === program.id;
            const isConfirmed = program.verifiedStatus === 'confirmed';

            return (
              <motion.article
                key={program.id}
                initial={reduceMotion ? {} : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`flex flex-col justify-between rounded-3xl border p-6 transition-all duration-300 ${
                  isOpen
                    ? 'border-[#D4AF37] bg-white shadow-premium dark:bg-[#0B1F3A] dark:shadow-premium-dark'
                    : 'border-slate-200/90 bg-white/90 hover:-translate-y-1 hover:border-[#D4AF37]/50 hover:shadow-md dark:border-white/10 dark:bg-[#0B1F3A]/80'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                        isConfirmed
                          ? 'bg-[#0D9488]/15 text-[#0D9488] dark:text-[#5EEAD4]'
                          : 'bg-[#0B1F3A]/5 text-[#0B1F3A] dark:bg-white/10 dark:text-[#E8CC6B]'
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                        isConfirmed
                          ? 'bg-[#0D9488]/15 text-[#0D9488] dark:text-[#5EEAD4]'
                          : 'bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300'
                      }`}
                    >
                      {isConfirmed ? 'Key Focus' : t.academics.subjectToConfirm}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-[#0B1F3A] dark:text-white">
                    {pick(program.title)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {pick(program.summary)}
                  </p>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 space-y-3 border-t border-slate-200/80 pt-4 dark:border-white/10">
                          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                            {pick(program.details)}
                          </p>
                          <ul className="space-y-1.5">
                            {program.topics.map((topic, tIdx) => (
                              <li
                                key={tIdx}
                                className="flex items-center gap-2 text-xs font-medium text-[#0B1F3A] dark:text-slate-200"
                              >
                                <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
                                {pick(topic)}
                              </li>
                            ))}
                          </ul>
                          <p className="rounded-xl bg-[#F1F5F9] px-3 py-2 text-[11px] text-slate-600 dark:bg-white/5 dark:text-slate-300">
                            <strong className="text-[#0B1F3A] dark:text-[#E8CC6B]">
                              {t.academics.mediumLabel}{' '}
                            </strong>
                            {pick(program.mediumNote)}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : program.id)}
                  aria-expanded={isOpen}
                  className="mt-5 inline-flex items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-[#0B1F3A] transition hover:border-[#D4AF37] hover:bg-[#0B1F3A] hover:text-white dark:border-white/15 dark:text-[#E8CC6B] dark:hover:bg-[#D4AF37] dark:hover:text-[#061224]"
                >
                  <span>{isOpen ? t.academics.collapse : t.academics.expandMore}</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
