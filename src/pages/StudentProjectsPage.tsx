import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, CheckCircle2, Cpu, ExternalLink, Eye, Search, Users } from 'lucide-react';
import { studentProjects } from '../data/projects';
import { useApp } from '../context/AppContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageBanner } from '../components/PageBanner';
import type { ProjectCategory } from '../types/school';

const categories: ProjectCategory[] = [
  'All',
  'IT Vocational Student Project',
  'Web Development',
  'Digital Education',
];

export const StudentProjectsPage: React.FC = () => {
  const { pick, t } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [query, setQuery] = useState('');

  usePageMeta(
    'Student Projects',
    'Student Innovation Hub showcasing AVN Digital Campus — an IT Vocational Student Project at A.V.N (V) M.C.H. School.'
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return studentProjects
      .filter((p) => (selectedCategory === 'All' ? true : p.category === selectedCategory))
      .filter((p) => {
        if (!q) return true;
        return (
          pick(p.title).toLowerCase().includes(q) ||
          pick(p.shortDescription).toLowerCase().includes(q) ||
          p.technologies.some((tech) => tech.toLowerCase().includes(q))
        );
      });
  }, [selectedCategory, query, pick]);

  return (
    <div>
      <PageBanner
        eyebrow={t.projects.eyebrow}
        title={t.projects.title}
        subtitle={t.projects.subtitle}
        breadcrumbs={[{ label: t.nav.projects }]}
      />

      <section className="bg-white py-14 dark:bg-[#061224]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Search & Category Filters */}
          <div className="mb-8 space-y-4 rounded-3xl border border-slate-200/80 bg-[#F1F5F9]/70 p-5 dark:border-white/10 dark:bg-[#0B1F3A]">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.projects.searchPlaceholder}
                aria-label={t.projects.searchPlaceholder}
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-[#0B1F3A] focus:border-[#D4AF37] focus:outline-none dark:border-white/15 dark:bg-white/5 dark:text-white"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    selectedCategory === cat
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
              {t.projects.noResults}
            </div>
          ) : (
            <div className="grid gap-8">
              {filtered.map((project) => (
                <article
                  key={project.id}
                  className="grid overflow-hidden rounded-3xl border border-[#D4AF37]/50 bg-white shadow-premium dark:bg-[#0B1F3A] lg:grid-cols-12"
                >
                  <div className="relative aspect-[16/10] bg-slate-100 lg:col-span-5 lg:aspect-auto">
                    <img
                      src={project.thumbnail}
                      alt={pick(project.title)}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#0D9488] px-3 py-1 text-xs font-bold text-white shadow">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {project.status}
                    </span>
                  </div>

                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4AF37]/20 px-3 py-1 text-xs font-bold text-[#0B1F3A] dark:text-[#E8CC6B]">
                          <Cpu className="h-3.5 w-3.5 text-[#D4AF37]" />
                          {t.projects.itBadge}
                        </span>
                        {project.featured && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#0B1F3A] px-2.5 py-1 text-[11px] font-bold text-[#E8CC6B] dark:bg-white/10">
                            <Award className="h-3 w-3" />
                            Featured
                          </span>
                        )}
                      </div>

                      <h2 className="mt-4 font-display text-2xl font-bold text-[#0B1F3A] dark:text-white">
                        {pick(project.title)}
                      </h2>

                      <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-[#0F766E] dark:text-[#5EEAD4]">
                        <Users className="h-3.5 w-3.5 shrink-0" />
                        <span>{pick(project.teamName)}</span>
                      </p>

                      <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {pick(project.shortDescription)}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg bg-[#F1F5F9] px-3 py-1 text-xs font-semibold text-[#0B1F3A] dark:bg-white/10 dark:text-slate-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5 dark:border-white/10">
                      <Link
                        to={`/student-projects/${project.id}`}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#142D4E] dark:bg-[#D4AF37] dark:text-[#0B1F3A]"
                      >
                        <Eye className="h-4 w-4" />
                        <span>{t.projects.viewDetails}</span>
                      </Link>

                      {project.liveDemoAvailable && project.liveDemoUrl && (
                        <Link
                          to={project.liveDemoUrl}
                          className="inline-flex items-center gap-2 rounded-xl border border-[#0D9488]/40 bg-[#0D9488]/10 px-4 py-2.5 text-xs font-bold text-[#0F766E] transition hover:bg-[#0D9488] hover:text-white dark:text-[#5EEAD4]"
                        >
                          <ExternalLink className="h-4 w-4" />
                          <span>{t.projects.liveDemo}</span>
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
