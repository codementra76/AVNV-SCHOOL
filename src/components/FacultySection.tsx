import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BookOpen, Laptop, UserRound } from 'lucide-react';
import { facultyPlaceholders } from '../data/schoolData';
import { useApp } from '../context/AppContext';
import { SectionHeader } from './SectionHeader';

export const FacultySection: React.FC = () => {
  const { pick, t } = useApp();
  const reduceMotion = useReducedMotion();

  return (
    <section id="faculty" className="relative bg-[#F1F5F9] py-20 dark:bg-[#0B1F3A]/40 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.faculty.eyebrow}
          title={t.faculty.title}
          subtitle={t.faculty.subtitle}
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {facultyPlaceholders.map((member, idx) => (
            <motion.article
              key={member.id}
              initial={reduceMotion ? {} : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className={`flex flex-col justify-between rounded-3xl border p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-premium ${
                member.isITVocational
                  ? 'border-[#0D9488]/50 bg-gradient-to-b from-[#0D9488]/10 to-white dark:from-[#0D9488]/20 dark:to-[#0B1F3A]'
                  : 'border-slate-200/80 bg-white dark:border-white/10 dark:bg-[#0B1F3A]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#0B1F3A]/5 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0B1F3A] dark:bg-white/10 dark:text-[#E8CC6B]">
                    {t.faculty.placeholderTag}
                  </span>
                  {member.isITVocational ? (
                    <Laptop className="h-4 w-4 text-[#0D9488]" />
                  ) : (
                    <BookOpen className="h-4 w-4 text-[#D4AF37]" />
                  )}
                </div>

                {/* Photo Placeholder */}
                <div className="mt-5 flex flex-col items-center text-center">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-dashed border-[#D4AF37]/60 bg-[#F1F5F9] text-[#0B1F3A]/60 dark:bg-white/5 dark:text-[#E8CC6B]">
                    <UserRound className="h-10 w-10" />
                  </div>

                  <h3 className="mt-4 font-display text-base font-bold text-[#0B1F3A] dark:text-white">
                    {pick(member.name)}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#0D9488] dark:text-[#5EEAD4]">
                    {pick(member.designation)}
                  </p>
                </div>

                <div className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs dark:border-white/10">
                  <p className="font-medium text-[#0B1F3A] dark:text-slate-200">
                    {pick(member.subject)}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {pick(member.qualifications)}
                  </p>
                  <p className="leading-relaxed text-slate-600 dark:text-slate-300">
                    {pick(member.bio)}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
