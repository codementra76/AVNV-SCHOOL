import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownUp, Calendar, Download, FileText, Search, X } from 'lucide-react';
import { noticesData } from '../data/schoolData';
import { useApp } from '../context/AppContext';
import type { NoticeCategory, NoticeItem } from '../types/school';
import { SectionHeader } from './SectionHeader';

const noticeCategories: NoticeCategory[] = [
  'All',
  'Latest',
  'Examinations',
  'Events',
  'Holidays',
  'Project Submissions',
];

export const NoticeBoardSection: React.FC = () => {
  const { pick, t } = useApp();
  const [category, setCategory] = useState<NoticeCategory>('All');
  const [query, setQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
  const [previewNotice, setPreviewNotice] = useState<NoticeItem | null>(null);

  const filteredNotices = useMemo(() => {
    const q = query.trim().toLowerCase();
    return noticesData
      .filter((item) => (category === 'All' ? true : item.category === category))
      .filter((item) => {
        if (!q) return true;
        return (
          pick(item.title).toLowerCase().includes(q) ||
          pick(item.summary).toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
        );
      })
      .sort((a, b) =>
        sortOrder === 'newest'
          ? b.date.localeCompare(a.date)
          : a.date.localeCompare(b.date)
      );
  }, [category, query, sortOrder, pick]);

  const downloadCircular = (notice: NoticeItem) => {
    if (!notice.circularContent) return;
    const content = `${pick(notice.title)}\nDate: ${notice.date}\n\n${pick(notice.circularContent)}`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${notice.id}-circular.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section id="notices" className="relative bg-[#F1F5F9] py-20 dark:bg-[#0B1F3A]/40 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.notices.eyebrow}
          title={t.notices.title}
          subtitle={t.notices.subtitle}
        />

        {/* Filter, Search & Sort Controls */}
        <div className="mb-8 space-y-4 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#0B1F3A]">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.notices.searchPlaceholder}
                aria-label={t.notices.searchPlaceholder}
                className="w-full rounded-xl border border-slate-200 bg-[#F1F5F9]/60 py-2.5 pl-10 pr-4 text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:border-[#D4AF37] focus:outline-none dark:border-white/15 dark:bg-white/5 dark:text-white"
              />
            </div>

            <button
              type="button"
              onClick={() => setSortOrder((s) => (s === 'newest' ? 'oldest' : 'newest'))}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-[#F1F5F9] px-4 py-2.5 text-xs font-semibold text-[#0B1F3A] transition hover:border-[#D4AF37] dark:border-white/15 dark:bg-white/5 dark:text-[#E8CC6B]"
            >
              <ArrowDownUp className="h-3.5 w-3.5" />
              <span>{sortOrder === 'newest' ? t.notices.sortNewest : t.notices.sortOldest}</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {noticeCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  category === cat
                    ? 'bg-[#0B1F3A] text-[#E8CC6B] dark:bg-[#D4AF37] dark:text-[#061224]'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-white/10 dark:text-slate-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Notices List */}
        <div className="space-y-4">
          {filteredNotices.map((notice) => (
            <article
              key={notice.id}
              className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:border-[#D4AF37]/60 sm:flex-row sm:items-center dark:border-white/10 dark:bg-[#0B1F3A]"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#0D9488]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#0D9488] dark:text-[#5EEAD4]">
                    {notice.category}
                  </span>
                  {notice.isDemo && (
                    <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 dark:bg-amber-900/40 dark:text-amber-200">
                      {t.notices.demoBadge}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                    <Calendar className="h-3.5 w-3.5" />
                    {notice.date}
                  </span>
                </div>

                <h3 className="font-display text-base font-bold text-[#0B1F3A] sm:text-lg dark:text-white">
                  {pick(notice.title)}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">{pick(notice.summary)}</p>
              </div>

              {notice.circularContent && (
                <div className="flex shrink-0 flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setPreviewNotice(notice)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-[#0B1F3A] transition hover:border-[#D4AF37] dark:border-white/15 dark:text-[#E8CC6B]"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    <span>{t.notices.viewCircular}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadCircular(notice)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B1F3A] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#132E53] dark:bg-[#D4AF37] dark:text-[#061224]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>{t.notices.downloadCircular}</span>
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>

      {/* Circular Preview Modal */}
      <AnimatePresence>
        {previewNotice && previewNotice.circularContent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewNotice(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#061224]/75 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl border border-[#D4AF37]/40 bg-white p-6 shadow-2xl dark:bg-[#0B1F3A]"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                    {previewNotice.category} • {previewNotice.date}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#0B1F3A] dark:text-white">
                    {pick(previewNotice.title)}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewNotice(null)}
                  className="rounded-full p-1.5 text-slate-400 hover:text-[#0B1F3A] dark:hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <pre className="mt-4 whitespace-pre-wrap rounded-2xl bg-[#F1F5F9] p-4 font-sans text-xs leading-relaxed text-slate-700 dark:bg-white/5 dark:text-slate-200">
                {pick(previewNotice.circularContent)}
              </pre>

              <div className="mt-5 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => downloadCircular(previewNotice)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0D9488] px-4 py-2 text-xs font-semibold text-white"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>{t.notices.downloadCircular}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewNotice(null)}
                  className="rounded-xl bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white dark:bg-white/15"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
