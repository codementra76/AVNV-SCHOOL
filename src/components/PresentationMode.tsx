import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, ChevronLeft, ChevronRight, Languages, Presentation, X } from 'lucide-react';
import { presentationSlidesData } from '../data/schoolData';
import { useApp } from '../context/AppContext';
import { SchoolEmblem } from './SchoolEmblem';

export const PresentationMode: React.FC = () => {
  const { presentationOpen, setPresentationOpen, language, toggleLanguage, pick, t } = useApp();
  const [slideIdx, setSlideIdx] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!presentationOpen) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPresentationOpen(false);
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        setSlideIdx((prev) => Math.min(presentationSlidesData.length - 1, prev + 1));
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setSlideIdx((prev) => Math.max(0, prev - 1));
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [presentationOpen, setPresentationOpen]);

  const slide = presentationSlidesData[slideIdx];

  return (
    <AnimatePresence>
      {presentationOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex flex-col bg-[#061224] text-white"
          role="dialog"
          aria-modal="true"
          aria-label="Competition Presentation Mode"
        >
          {/* Ambient Background */}
          <div className="circuit-bg pointer-events-none absolute inset-0 opacity-60" />

          {/* Top Bar */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0B1F3A]/85 px-4 py-3 backdrop-blur-md sm:px-8">
            <div className="flex items-center gap-3">
              <SchoolEmblem className="h-9 w-9" />
              <div>
                <div className="flex items-center gap-2">
                  <Presentation className="h-3.5 w-3.5 text-[#D4AF37]" />
                  <span className="text-xs font-bold uppercase tracking-wider text-[#E8CC6B]">
                    {t.presentation.badge}
                  </span>
                </div>
                <p className="text-xs text-slate-300">
                  A.V.N (V) M.C.H. School • Slide {slideIdx + 1} / {presentationSlidesData.length}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={toggleLanguage}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-semibold hover:border-[#D4AF37]"
              >
                <Languages className="h-3.5 w-3.5 text-[#D4AF37]" />
                <span>{language === 'en' ? 'తెలుగు' : 'English'}</span>
              </button>

              <button
                type="button"
                onClick={() => setPresentationOpen(false)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#D4AF37] px-4 py-1.5 text-xs font-bold text-[#061224] transition hover:brightness-105"
              >
                <X className="h-4 w-4" />
                <span>{t.presentation.exit}</span>
              </button>
            </div>
          </div>

          {/* Slide Stage */}
          <div className="relative z-10 flex flex-1 items-center justify-center overflow-y-auto px-4 py-8 sm:px-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: 28 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -28 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="w-full max-w-4xl rounded-3xl border border-[#D4AF37]/35 bg-[#0B1F3A]/90 p-7 shadow-2xl backdrop-blur-lg sm:p-12"
              >
                <span className="inline-block rounded-full border border-[#14B8A6]/40 bg-[#0D9488]/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#5EEAD4]">
                  {pick(slide.tag)}
                </span>

                <h2 className="mt-4 font-display text-2xl font-extrabold leading-tight text-white sm:text-4xl">
                  {pick(slide.title)}
                </h2>
                <p className="mt-2 text-sm text-[#E8CC6B] sm:text-base">{pick(slide.subtitle)}</p>

                <ul className="mt-8 space-y-4">
                  {slide.points.map((pt, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-relaxed text-slate-100 sm:text-base"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
                      <span>{pick(pt)}</span>
                    </li>
                  ))}
                </ul>

                {slide.highlightMetric && (
                  <div className="mt-6 rounded-2xl border border-[#D4AF37]/40 bg-gradient-to-r from-[#D4AF37]/20 to-[#0D9488]/20 px-5 py-3 text-center text-sm font-bold text-[#E8CC6B]">
                    {pick(slide.highlightMetric)}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom Controls */}
          <div className="relative z-10 border-t border-white/10 bg-[#0B1F3A]/90 px-4 py-4 backdrop-blur-md sm:px-8">
            <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4">
              <p className="hidden text-xs text-slate-400 md:block">{t.presentation.keyboardHint}</p>

              <div className="flex flex-wrap items-center gap-1.5">
                {presentationSlidesData.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`Slide ${idx + 1}`}
                    onClick={() => setSlideIdx(idx)}
                    className={`h-2 rounded-full transition-all ${
                      idx === slideIdx ? 'w-7 bg-[#D4AF37]' : 'w-2 bg-white/25 hover:bg-white/50'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={slideIdx === 0}
                  onClick={() => setSlideIdx((i) => Math.max(0, i - 1))}
                  className="inline-flex items-center gap-1 rounded-xl border border-white/20 px-4 py-2 text-xs font-semibold text-white transition hover:border-[#D4AF37] disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>{t.presentation.prev}</span>
                </button>
                <button
                  type="button"
                  disabled={slideIdx === presentationSlidesData.length - 1}
                  onClick={() =>
                    setSlideIdx((i) => Math.min(presentationSlidesData.length - 1, i + 1))
                  }
                  className="inline-flex items-center gap-1 rounded-xl bg-[#D4AF37] px-4 py-2 text-xs font-bold text-[#061224] transition hover:brightness-105 disabled:opacity-40"
                >
                  <span>{t.presentation.next}</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
