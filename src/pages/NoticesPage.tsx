import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownUp, Calendar, CheckCircle2, Download, FileText, Search, X } from 'lucide-react';
import { noticesList } from '../data/notices';
import { useApp } from '../context/AppContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageBanner } from '../components/PageBanner';
import type { NoticeCategory, NoticeItem } from '../types/school';

const categories: NoticeCategory[] = [
  'All',
  'Announcements',
  'Examinations',
  'Holidays',
  'Circulars',
  'Events',
  'Student Projects',
];

export const NoticesPage: React.FC = () => {
  const { pick, t } = useApp();
  const [category, setCategory] = useState<NoticeCategory>('All');
  const [query, setQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
  const [previewNotice, setPreviewNotice] = useState<NoticeItem | null>(null);

  usePageMeta(
    'Notice Board',
    'Digital Notice Board with verified announcements, circulars, and student project updates for A.V.N (V) M.C.H. School.'
  );

  useEffect(() => {
    if (!previewNotice) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewNotice(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [previewNotice]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return noticesList
      .filter((item) => item.verified)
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
        sortOrder === 'newest' ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)
      );
  }, [category, query, sortOrder, pick]);

  const downloadCircular = (notice: NoticeItem) => {
    if (!notice.circularContent) return;
    const text = `${pick(notice.title)}\nDate: ${notice.date}\n\n${pick(notice.circularContent)}`;
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${notice.id}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <PageBanner
        eyebrow={t.notices.eyebrow}
        title={t.notices.title}
        subtitle={t.notices.subtitle}
        breadcrumbs={[{ label: t.nav.notices }]}
      />

      <section className="bg-white py-14 dark:bg-[#061224]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 space-y-4 rounded-3xl border border-slate-200/80 bg-[#F1F5F9]/70 p-5 dark:border-white/10 dark:bg-[#0B1F3A]">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.notices.searchPlaceholder}
                  aria-label={t.notices.searchPlaceholder}
                  className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-[#0B1F3A] focus:border-[#D4AF37] focus:outline-none dark:border-white/15 dark:bg-white/5 dark:text-white"
                />
              </div>

              <button
                type="button"
                onClick={() => setSortOrder((s) => (s === 'newest' ? 'oldest' : 'newest'))}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-[#0B1F3A] transition hover:border-[#D4AF37] dark:border-white/15 dark:bg-white/5 dark:text-[#E8CC6B]"
              >
                <ArrowDownUp className="h-3.5 w-3.5" />
                <span>{sortOrder === 'newest' ? t.notices.sortNewest : t.notices.sortOldest}</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    category === cat
                      ? 'bg-[#0B1F3A] text-[#E8CC6B] dark:bg-[#D4AF37] dark:text-[#0B1F3A]'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-[#D4AF37] dark:border-white/10 dark:bg-white/5 dark:text-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-3xl border border-slate-200 bg-[#F1F5F9]/60 p-10 text-center text-sm text-slate-600 dark:border-white/10 dark:bg-[#0B1F3A] dark:text-slate-300">
              {t.notices.noResults}
            </div>
          ) : (
            <div className="space-y-4">
              {filtered.map((notice) => (
                <article
                  key={notice.id}
                  className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200/80 bg-[#F1F5F9]/45 p-6 shadow-sm transition hover:border-[#D4AF37]/60 sm:flex-row sm:items-center dark:border-white/10 dark:bg-[#0B1F3A]"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#0D9488]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#0F766E] dark:text-[#5EEAD4]">
                        {notice.category}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200">
                        <CheckCircle2 className="h-3 w-3" />
                        {t.notices.verifiedBadge}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                        <Calendar className="h-3.5 w-3.5" />
                        {notice.date}
                      </span>
                    </div>

                    <h2 className="font-display text-lg font-bold text-[#0B1F3A] dark:text-white">
                      {pick(notice.title)}
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                      {pick(notice.summary)}
                    </p>
                  </div>

                  {notice.circularContent && (
                    <div className="flex shrink-0 flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => setPreviewNotice(notice)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#0B1F3A] transition hover:border-[#D4AF37] dark:border-white/15 dark:bg-white/5 dark:text-[#E8CC6B]"
                      >
                        <FileText className="h-3.5 w-3.5" />
                        <span>{t.notices.viewCircular}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => downloadCircular(notice)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B1F3A] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#142D4E] dark:bg-[#D4AF37] dark:text-[#0B1F3A]"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>{t.notices.downloadCircular}</span>
                      </button>
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Circular Modal */}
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
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">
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
    </div>
  );
};
