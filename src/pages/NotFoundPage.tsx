import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { usePageMeta } from '../hooks/usePageMeta';

export const NotFoundPage: React.FC = () => {
  const { t } = useApp();

  usePageMeta('404 — Page Not Found', 'The requested page could not be found.');

  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-white px-4 py-20 dark:bg-[#061224]">
      <div className="max-w-lg rounded-3xl border border-slate-200 bg-[#F1F5F9]/70 p-8 text-center shadow-sm dark:border-white/10 dark:bg-[#0B1F3A] sm:p-12">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0B1F3A] text-[#D4AF37] dark:bg-white/10">
          <Compass className="h-8 w-8" />
        </div>
        <p className="mt-5 font-display text-5xl font-extrabold text-[#D4AF37]">
          {t.notFound.code}
        </p>
        <h1 className="mt-2 font-display text-2xl font-bold text-[#0B1F3A] dark:text-white">
          {t.notFound.title}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {t.notFound.description}
        </p>
        <Link
          to="/"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#0B1F3A] px-6 py-3 text-xs font-bold text-white transition hover:bg-[#142D4E] dark:bg-[#D4AF37] dark:text-[#0B1F3A]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t.notFound.backHome}</span>
        </Link>
      </div>
    </section>
  );
};
