import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { useApp } from '../context/AppContext';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface PageBannerProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  breadcrumbs: BreadcrumbItem[];
}

export const PageBanner: React.FC<PageBannerProps> = ({
  eyebrow,
  title,
  subtitle,
  breadcrumbs,
}) => {
  const { t } = useApp();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0B1F3A] via-[#142D4E] to-[#0B1F3A] pb-12 pt-10 text-white sm:pb-14 sm:pt-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.12)_0%,transparent_55%)]"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-slate-300">
          <Link
            to="/"
            className="inline-flex items-center gap-1 transition hover:text-[#E8CC6B]"
          >
            <Home className="h-3.5 w-3.5" />
            <span>{t.nav.home}</span>
          </Link>
          {breadcrumbs.map((crumb, idx) => (
            <React.Fragment key={idx}>
              <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
              {crumb.to ? (
                <Link to={crumb.to} className="transition hover:text-[#E8CC6B]">
                  {crumb.label}
                </Link>
              ) : (
                <span className="font-semibold text-[#E8CC6B]">{crumb.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>

        <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#0B1F3A]/60 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E8CC6B]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
          {eyebrow}
        </span>

        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-200 sm:text-base">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
};
