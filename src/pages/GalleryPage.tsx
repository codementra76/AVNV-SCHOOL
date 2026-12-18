import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Camera, ChevronLeft, ChevronRight, Expand, ShieldCheck, X } from 'lucide-react';
import { galleryCategories, galleryItems } from '../data/gallery';
import { useApp } from '../context/AppContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageBanner } from '../components/PageBanner';
import type { GalleryCategory } from '../types/school';

export const GalleryPage: React.FC = () => {
  const { pick, t } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();

  usePageMeta(
    'Photo Gallery',
    'Authentic photographs of A.V.N (V) M.C.H. School, Gujarathipeta — Campus, Computer Lab, Robotics, Electronics, Healthcare Lab, Skill Competitions & Student Activities.'
  );

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return galleryItems;
    return galleryItems.filter((item) => item.categories.includes(selectedCategory));
  }, [selectedCategory]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const handleKey = (e: KeyboardEvent) => {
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
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIdx, filtered.length]);

  const currentItem = lightboxIdx !== null ? filtered[lightboxIdx] : null;

  return (
    <div>
      <PageBanner
        eyebrow={t.gallery.eyebrow}
        title={t.gallery.title}
        subtitle={t.gallery.subtitle}
        breadcrumbs={[{ label: t.nav.gallery }]}
      />

      <section className="bg-white py-14 dark:bg-[#061224]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Authentic Photo Permission Note */}
          <div className="mx-auto mb-8 flex max-w-2xl items-center justify-center gap-2 rounded-2xl border border-[#0D9488]/30 bg-[#0D9488]/10 px-4 py-2.5 text-center text-xs font-medium text-[#0B1F3A] dark:text-[#5EEAD4]">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#0F766E]" />
            <span>{t.gallery.permissionNote}</span>
          </div>

          {/* Category Filter Buttons: Horizontal scroll on mobile, balanced wrapping on tablet/desktop */}
          <div className="mx-auto mb-10 max-w-5xl">
            <div
              role="tablist"
              aria-label="Gallery category filters"
              className="-mx-4 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-2 md:mx-0 md:flex-wrap md:justify-center md:gap-2.5 md:overflow-visible md:px-0 md:pb-0"
            >
              {galleryCategories.map((cat) => {
                const isActive = selectedCategory === cat;
                const count =
                  cat === 'All'
                    ? galleryItems.length
                    : galleryItems.filter((item) => item.categories.includes(cat)).length;

                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setLightboxIdx(null);
                    }}
                    className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                      isActive
                        ? 'bg-[#0B1F3A] text-[#E8CC6B] shadow-md ring-1 ring-[#D4AF37]/60 dark:bg-[#0B1F3A] dark:text-[#D4AF37]'
                        : 'border border-slate-200 bg-[#F1F5F9] text-slate-700 hover:border-[#D4AF37] hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10'
                    }`}
                  >
                    <span>{cat}</span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                        isActive
                          ? 'bg-[#D4AF37]/20 text-[#E8CC6B]'
                          : 'bg-slate-200/80 text-slate-600 dark:bg-white/10 dark:text-slate-300'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Gallery Content or Empty State */}
          <AnimatePresence mode="wait">
            {filtered.length === 0 ? (
              <motion.div
                key={`empty-${selectedCategory}`}
                initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="mx-auto max-w-xl rounded-3xl border border-dashed border-slate-300 bg-[#F1F5F9]/70 px-6 py-14 text-center dark:border-white/15 dark:bg-[#0B1F3A]"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0B1F3A] text-[#D4AF37] dark:bg-white/10">
                  <Camera className="h-7 w-7" />
                </div>
                <h2 className="mt-4 font-display text-lg font-bold text-[#0B1F3A] dark:text-white">
                  {selectedCategory}
                </h2>
                <p className="mt-2 text-sm font-medium text-slate-600 dark:text-slate-300">
                  {t.gallery.emptyMessage}
                </p>
              </motion.div>
            ) : (
              <motion.div
                key={`grid-${selectedCategory}`}
                initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.22 }}
                className="columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3"
              >
                {filtered.map((item, idx) => (
                  <figure
                    key={item.id}
                    className="group break-inside-avoid overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition-shadow hover:border-[#D4AF37]/60 hover:shadow-premium dark:border-white/10 dark:bg-[#0B1F3A]"
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxIdx(idx)}
                      className="block w-full text-left focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                    >
                      {/* Natural-proportion photo container (no face/building cropping) */}
                      <div className="relative overflow-hidden bg-slate-100 dark:bg-[#061224]">
                        <img
                          src={item.image}
                          alt={pick(item.title)}
                          loading="lazy"
                          className="block h-auto w-full transition duration-500 group-hover:scale-[1.03]"
                        />
                        <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#061224]/75 text-white opacity-0 backdrop-blur-md transition group-hover:opacity-100">
                          <Expand className="h-4 w-4" />
                        </span>
                      </div>

                      <figcaption className="p-4 sm:p-5">
                        <div className="flex flex-wrap gap-1.5">
                          {item.categories.slice(0, 3).map((catTag) => (
                            <span
                              key={catTag}
                              className="inline-block rounded-full bg-[#0D9488]/12 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#0F766E] dark:bg-[#0D9488]/25 dark:text-[#5EEAD4]"
                            >
                              {catTag}
                            </span>
                          ))}
                        </div>
                        <h2 className="mt-2.5 font-display text-base font-bold text-[#0B1F3A] dark:text-white">
                          {pick(item.title)}
                        </h2>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                          {pick(item.caption)}
                        </p>
                      </figcaption>
                    </button>
                  </figure>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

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
              className="relative w-full max-w-5xl overflow-hidden rounded-3xl border border-white/15 bg-[#0B1F3A] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label={t.gallery.close}
                className="absolute right-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#061224]/85 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md transition hover:border-[#D4AF37]"
              >
                <X className="h-4 w-4" />
                <span>{t.gallery.close}</span>
              </button>

              <div>
                <div className="flex items-center justify-center bg-[#061224] p-2 sm:p-4">
                  <img
                    src={currentItem.image}
                    alt={pick(currentItem.title)}
                    className="max-h-[70vh] w-auto max-w-full rounded-xl object-contain"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4 p-5 text-white sm:p-6">
                  <div className="max-w-2xl">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#E8CC6B]">
                      {currentItem.categories.join(' • ')} ({lightboxIdx + 1} / {filtered.length})
                    </span>
                    <h3 className="mt-1 font-display text-lg font-bold sm:text-xl">
                      {pick(currentItem.title)}
                    </h3>
                    <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                      {pick(currentItem.caption)}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIdx((lightboxIdx - 1 + filtered.length) % filtered.length)
                      }
                      aria-label={t.gallery.prev}
                      className="inline-flex items-center gap-1 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold transition hover:border-[#D4AF37]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      <span>{t.gallery.prev}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setLightboxIdx((lightboxIdx + 1) % filtered.length)}
                      aria-label={t.gallery.next}
                      className="inline-flex items-center gap-1 rounded-full bg-[#D4AF37] px-4 py-2 text-xs font-bold text-[#0B1F3A] transition hover:bg-[#E8CC6B]"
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
    </div>
  );
};
