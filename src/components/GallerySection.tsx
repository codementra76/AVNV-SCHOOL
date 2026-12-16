import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, Info, X } from 'lucide-react';
import { galleryData } from '../data/schoolData';
import { useApp } from '../context/AppContext';
import type { GalleryCategory } from '../types/school';
import { SectionHeader } from './SectionHeader';

const categories: GalleryCategory[] = [
  'All',
  'School Campus',
  'Classrooms',
  'Computer Laboratory',
  'Student Activities',
  'Sports',
  'Cultural Events',
  'Independence Day',
  'Republic Day',
  'Project Exhibitions',
];

export const GallerySection: React.FC = () => {
  const { pick, t } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();

  const filtered =
    selectedCategory === 'All'
      ? galleryData
      : galleryData.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    if (lightboxIdx === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % filtered.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIdx, filtered.length]);

  const currentItem = lightboxIdx !== null ? filtered[lightboxIdx] : null;

  return (
    <section id="gallery" className="relative bg-white py-20 dark:bg-[#061224] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.gallery.eyebrow}
          title={t.gallery.title}
          subtitle={t.gallery.subtitle}
        />

        {/* Representative Notice Banner */}
        <div className="mx-auto mb-8 flex max-w-2xl items-center justify-center gap-2 rounded-2xl border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-4 py-2.5 text-center text-xs font-medium text-[#0B1F3A] dark:text-[#E8CC6B]">
          <Info className="h-4 w-4 shrink-0 text-[#D4AF37]" />
          <span>{t.gallery.repNotice}</span>
        </div>

        {/* Category Filter Buttons */}
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setLightboxIdx(null);
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-[#0B1F3A] text-[#E8CC6B] shadow dark:bg-[#D4AF37] dark:text-[#061224]'
                    : 'border border-slate-200 bg-[#F1F5F9] text-slate-700 hover:border-[#D4AF37]/60 dark:border-white/10 dark:bg-white/5 dark:text-slate-200'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Masonry Layout */}
        <div className="columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {filtered.map((item, idx) => (
            <motion.figure
              key={item.id}
              layout
              initial={reduceMotion ? {} : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="group relative break-inside-avoid overflow-hidden rounded-3xl border border-slate-200/80 bg-[#F1F5F9] shadow-sm dark:border-white/10 dark:bg-[#0B1F3A]"
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="relative block w-full text-left focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
              >
                <div className={`overflow-hidden ${idx % 2 === 0 ? 'aspect-[16/10]' : 'aspect-[4/3]'}`}>
                  <img
                    src={item.image}
                    alt={pick(item.title)}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#061224]/85 via-transparent to-transparent opacity-80 transition group-hover:opacity-95" />

                <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#061224]/70 text-white opacity-0 backdrop-blur-md transition group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </span>

                <figcaption className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <span className="inline-block rounded-full bg-[#0D9488]/85 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                    {item.category}
                  </span>
                  <h3 className="mt-2 font-display text-base font-bold">{pick(item.title)}</h3>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-200">{pick(item.caption)}</p>
                </figcaption>
              </button>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Full-Screen Lightbox */}
      <AnimatePresence>
        {currentItem && lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#040D1A]/95 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={pick(currentItem.title)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl"
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label={t.gallery.close}
                className="absolute -top-12 right-0 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white hover:border-[#D4AF37]"
              >
                <X className="h-4 w-4" />
                <span>{t.gallery.close}</span>
              </button>

              <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#0B1F3A] shadow-2xl">
                <img
                  src={currentItem.image}
                  alt={pick(currentItem.title)}
                  className="max-h-[70vh] w-full object-contain bg-[#061224]"
                />
                <div className="flex flex-wrap items-center justify-between gap-4 p-6 text-white">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#E8CC6B]">
                      {currentItem.category} • {lightboxIdx + 1} / {filtered.length}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-bold">
                      {pick(currentItem.title)}
                    </h3>
                    <p className="mt-1 text-sm text-slate-300">{pick(currentItem.caption)}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIdx((lightboxIdx - 1 + filtered.length) % filtered.length)
                      }
                      aria-label={t.gallery.prev}
                      className="inline-flex items-center gap-1 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold hover:border-[#D4AF37]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      <span>{t.gallery.prev}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setLightboxIdx((lightboxIdx + 1) % filtered.length)}
                      aria-label={t.gallery.next}
                      className="inline-flex items-center gap-1 rounded-full bg-[#D4AF37] px-4 py-2 text-xs font-bold text-[#061224]"
                    >
                      <span>{t.gallery.next}</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
