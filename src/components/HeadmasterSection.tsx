import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FileSignature, Quote, UserRound } from 'lucide-react';
import { schoolConfig } from '../config/schoolConfig';
import { useApp } from '../context/AppContext';
import { assetUrl } from '../utils/assets';
import { SectionHeader } from './SectionHeader';

export const HeadmasterSection: React.FC = () => {
  const { pick, t } = useApp();
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative bg-white py-20 dark:bg-[#061224] sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={t.headmaster.eyebrow} title={t.headmaster.title} />

        <motion.div
          initial={reduceMotion ? {} : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/35 bg-gradient-to-br from-[#0B1F3A] via-[#0F294D] to-[#0B1F3A] p-8 text-white shadow-2xl sm:p-12"
        >
          <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-[#D4AF37]/10 blur-3xl" />

          <div className="relative z-10 grid items-center gap-8 md:grid-cols-12">
            {/* Photo Placeholder */}
            <div className="flex flex-col items-center text-center md:col-span-4">
              {schoolConfig.headmaster.photoUrl ? (
                <img
                  src={
                    schoolConfig.headmaster.photoUrl.startsWith('http')
                      ? schoolConfig.headmaster.photoUrl
                      : assetUrl(schoolConfig.headmaster.photoUrl)
                  }
                  alt={pick(schoolConfig.headmaster.name)}
                  className="h-44 w-44 rounded-3xl border-2 border-[#D4AF37]/60 object-cover shadow-xl"
                />
              ) : (
                <div className="flex h-44 w-44 flex-col items-center justify-center rounded-3xl border-2 border-dashed border-[#D4AF37]/50 bg-white/5 p-4 text-center">
                  <UserRound className="h-14 w-14 text-[#E8CC6B]/80" />
                  <span className="mt-2 text-[11px] leading-snug text-slate-300">
                    {t.headmaster.photoPlaceholder}
                  </span>
                </div>
              )}

              <h3 className="mt-4 font-display text-lg font-bold text-white">
                {pick(schoolConfig.headmaster.name)}
              </h3>
              <p className="mt-1 text-xs font-medium text-[#E8CC6B]">
                {pick(schoolConfig.headmaster.designation)}
              </p>
            </div>

            {/* Quotation Message */}
            <div className="md:col-span-8">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/15 px-3 py-1 text-xs font-semibold text-[#E8CC6B]">
                <Quote className="h-3.5 w-3.5" />
                <span>{t.headmaster.editableBadge}</span>
              </div>

              <blockquote className="relative text-base leading-relaxed text-slate-100 sm:text-lg">
                “{pick(schoolConfig.headmaster.message)}”
              </blockquote>

              <div className="mt-8 flex items-center gap-3 border-t border-white/15 pt-5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-[#D4AF37]">
                  <FileSignature className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                    {pick(schoolConfig.headmaster.signaturePlaceholder)}
                  </p>
                  <p className="text-xs text-slate-400">
                    {schoolConfig.identity.name}, {schoolConfig.location.locality}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
