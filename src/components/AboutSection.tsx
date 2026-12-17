import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Award, Compass, Laptop, MapPin, Scale, ShieldCheck, Target } from 'lucide-react';
import { schoolConfig } from '../config/schoolConfig';
import { useApp } from '../context/AppContext';
import { assetUrl } from '../utils/assets';
import { SectionHeader } from './SectionHeader';

const pillarIcons = [Scale, Award, ShieldCheck, Laptop];

export const AboutSection: React.FC = () => {
  const { pick, t } = useApp();
  const reduceMotion = useReducedMotion();

  return (
    <section id="about" className="relative bg-white py-20 dark:bg-[#061224] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={t.about.eyebrow} title={t.about.title} subtitle={t.about.intro} />

        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Side: School Photograph (Representative) */}
          <motion.div
            initial={reduceMotion ? {} : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-slate-100 shadow-premium dark:border-white/10 dark:bg-navy-light dark:shadow-premium-dark">
              <img
                src={assetUrl('images/campus-exterior.webp')}
                alt="Representative visual of A.V.N (V) M.C.H. School campus"
                loading="lazy"
                className="aspect-[16/11] w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#061224]/95 via-[#061224]/70 to-transparent p-6 text-white">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#E8CC6B]">
                  <MapPin className="h-4 w-4" />
                  <span>
                    {schoolConfig.location.plusCode}, {schoolConfig.location.locality},{' '}
                    {schoolConfig.location.city}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-300">{t.hero.repLabel}</p>
              </div>
            </div>

            {/* Verified Identity Strip */}
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-[#F1F5F9] p-4 dark:border-white/10 dark:bg-white/5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0D9488]">
                  School Type
                </p>
                <p className="mt-1 text-sm font-semibold text-[#0B1F3A] dark:text-white">
                  {pick(schoolConfig.identity.schoolType)}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-[#F1F5F9] p-4 dark:border-white/10 dark:bg-white/5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#D4AF37]">
                  Landmark
                </p>
                <p className="mt-1 text-sm font-semibold text-[#0B1F3A] dark:text-white">
                  {pick(schoolConfig.location.landmark)}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Vision, Mission & Interactive Cards */}
          <motion.div
            initial={reduceMotion ? {} : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="space-y-6 lg:col-span-6"
          >
            {/* Vision & Mission */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#D4AF37]/30 bg-gradient-to-br from-[#0B1F3A] to-[#132E53] p-6 text-white shadow-lg">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#D4AF37]/20 text-[#E8CC6B]">
                  <Compass className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-bold">{t.about.visionTitle}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">{t.about.visionText}</p>
              </div>

              <div className="rounded-2xl border border-[#0D9488]/30 bg-gradient-to-br from-[#0D9488]/10 to-white p-6 dark:from-[#0D9488]/20 dark:to-white/5">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0D9488]/15 text-[#0D9488] dark:text-[#5EEAD4]">
                  <Target className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-bold text-[#0B1F3A] dark:text-white">
                  {t.about.missionTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {t.about.missionText}
                </p>
              </div>
            </div>

            {/* 4 Interactive Pillars */}
            <div className="grid gap-4 sm:grid-cols-2">
              {t.about.pillars.map((pillar, idx) => {
                const Icon = pillarIcons[idx % pillarIcons.length];
                return (
                  <motion.div
                    key={pillar.title}
                    whileHover={reduceMotion ? {} : { y: -4 }}
                    className="group rounded-2xl border border-slate-200/80 bg-[#F1F5F9]/70 p-5 transition hover:border-[#D4AF37]/60 hover:bg-white hover:shadow-premium dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
                  >
                    <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#0B1F3A] text-[#D4AF37] transition group-hover:bg-[#0D9488] group-hover:text-white dark:bg-[#D4AF37]/20">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h4 className="font-display text-sm font-bold text-[#0B1F3A] dark:text-white">
                      {pillar.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {pillar.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            <p className="rounded-xl border border-amber-500/25 bg-amber-50/70 px-4 py-3 text-xs text-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
              {t.about.historyNote}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
