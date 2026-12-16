import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Camera, CheckCircle2, Compass, Navigation } from 'lucide-react';
import { virtualTourStops } from '../data/schoolData';
import { useApp } from '../context/AppContext';
import { SectionHeader } from './SectionHeader';

export const VirtualTourSection: React.FC = () => {
  const { pick, t } = useApp();
  const [activeIdx, setActiveIdx] = useState(0);
  const reduceMotion = useReducedMotion();

  const stop = virtualTourStops[activeIdx];

  return (
    <section className="relative bg-[#0B1F3A] py-20 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.tour.eyebrow}
          title={t.tour.title}
          subtitle={t.tour.subtitle}
          light
        />

        <div className="mb-6 flex items-center justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#14B8A6]/40 bg-[#0D9488]/15 px-4 py-1.5 text-xs font-medium text-[#5EEAD4]">
            <Camera className="h-3.5 w-3.5" />
            <span>{t.tour.modeNote}</span>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Location Selector Sidebar */}
          <div className="space-y-3 lg:col-span-4">
            {virtualTourStops.map((item, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`flex w-full items-start gap-3 rounded-2xl border p-4 text-left transition ${
                    active
                      ? 'border-[#D4AF37] bg-[#132E53] shadow-gold'
                      : 'border-white/10 bg-white/5 hover:border-white/25 hover:bg-white/10'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${
                      active ? 'bg-[#D4AF37] text-[#061224]' : 'bg-white/10 text-[#E8CC6B]'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-sm font-bold text-white">{pick(item.name)}</h3>
                    <p className="mt-0.5 text-xs text-slate-300">{pick(item.subtitle)}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Tour Stage */}
          <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#061224] shadow-2xl lg:col-span-8">
            <div className="relative aspect-[16/9] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={stop.id}
                  src={stop.image}
                  alt={pick(stop.name)}
                  initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 1.06 }}
                  animate={reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-[#061224] via-transparent to-transparent" />
              <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-[#061224]/80 px-3 py-1.5 text-xs font-semibold text-[#E8CC6B] backdrop-blur-md">
                <Compass className="h-3.5 w-3.5 text-[#14B8A6]" />
                <span>Guided Photographic View</span>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">{pick(stop.name)}</h3>
                  <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-[#5EEAD4]">
                    <Navigation className="h-3.5 w-3.5" />
                    {pick(stop.subtitle)}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                {pick(stop.description)}
              </p>

              <div className="mt-5 border-t border-white/10 pt-4">
                <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[#E8CC6B]">
                  {t.tour.highlightsLabel}
                </p>
                <div className="flex flex-wrap gap-2">
                  {stop.highlights.map((hl, hIdx) => (
                    <span
                      key={hIdx}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-slate-200"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#14B8A6]" />
                      {pick(hl)}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
