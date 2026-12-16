import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Award, CheckCircle2, ExternalLink, Eye, Layers, Lightbulb, Sparkles, Users, X } from 'lucide-react';
import { studentProjectsData } from '../data/schoolData';
import { useApp } from '../context/AppContext';
import type { ProjectCategory, StudentProject } from '../types/school';
import { SectionHeader } from './SectionHeader';

const categories: ProjectCategory[] = [
  'All',
  'Web Development',
  'Artificial Intelligence',
  'Digital Education',
  'Science and Technology',
  'Social Awareness',
  'Innovative Solutions',
];

export const ProjectsSection: React.FC = () => {
  const { pick, t } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<StudentProject | null>(null);
  const reduceMotion = useReducedMotion();

  const filtered =
    selectedCategory === 'All'
      ? studentProjectsData
      : studentProjectsData.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="relative bg-white py-20 dark:bg-[#061224] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.projects.eyebrow}
          title={t.projects.title}
          subtitle={t.projects.subtitle}
        />

        {/* Category Filter Bar */}
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  active
                    ? 'bg-[#0B1F3A] text-[#E8CC6B] shadow-md dark:bg-[#D4AF37] dark:text-[#061224]'
                    : 'border border-slate-200 bg-[#F1F5F9] text-slate-700 hover:border-[#D4AF37]/60 dark:border-white/10 dark:bg-white/5 dark:text-slate-200'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => {
              const isCompleted = project.status === 'Completed';

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={reduceMotion ? {} : { opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  whileHover={reduceMotion ? {} : { y: -6, rotateX: 1.5, rotateY: -1.5 }}
                  transition={{ duration: 0.3 }}
                  style={{ transformPerspective: 900 }}
                  className={`group flex flex-col overflow-hidden rounded-3xl border bg-white shadow-sm transition-shadow hover:shadow-premium dark:bg-[#0B1F3A] dark:hover:shadow-premium-dark ${
                    project.featured
                      ? 'border-[#D4AF37] ring-1 ring-[#D4AF37]/30 md:col-span-2 lg:col-span-1'
                      : 'border-slate-200/80 dark:border-white/10'
                  }`}
                >
                  {/* Thumbnail */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-navy-dark">
                    <img
                      src={project.thumbnail}
                      alt={pick(project.title)}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#061224]/80 via-transparent to-transparent" />

                    {/* Top Status Badges */}
                    <div className="absolute left-3 top-3 right-3 flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold backdrop-blur-md ${
                          isCompleted
                            ? 'bg-[#0D9488] text-white'
                            : 'bg-[#061224]/80 text-[#E8CC6B] border border-[#D4AF37]/40'
                        }`}
                      >
                        {isCompleted ? (
                          <CheckCircle2 className="h-3 w-3" />
                        ) : (
                          <Lightbulb className="h-3 w-3" />
                        )}
                        {isCompleted ? t.projects.statusCompleted : t.projects.statusProposed}
                      </span>

                      {project.featured && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#D4AF37] px-2.5 py-1 text-[11px] font-bold text-[#061224]">
                          <Award className="h-3 w-3" />
                          Featured
                        </span>
                      )}
                    </div>

                    <span className="absolute bottom-3 left-3 rounded-md bg-black/50 px-2.5 py-1 text-[11px] font-medium text-slate-100 backdrop-blur-sm">
                      {project.category}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="font-display text-lg font-bold leading-snug text-[#0B1F3A] dark:text-white">
                        {pick(project.title)}
                      </h3>
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#0D9488] dark:text-[#5EEAD4]">
                        <Users className="h-3.5 w-3.5 shrink-0" />
                        <span>{pick(project.teamName)}</span>
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {pick(project.shortDescription)}
                      </p>

                      {/* Tech Pills */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md bg-[#F1F5F9] px-2 py-0.5 text-[11px] font-medium text-slate-700 dark:bg-white/10 dark:text-slate-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Buttons */}
                    <div className="mt-6 flex items-center gap-2.5 border-t border-slate-100 pt-4 dark:border-white/10">
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#0B1F3A] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#132E53] dark:bg-[#D4AF37] dark:text-[#061224] dark:hover:brightness-105"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>{t.projects.viewProject}</span>
                      </button>

                      {project.liveDemoAvailable && project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#0D9488]/40 bg-[#0D9488]/10 px-3.5 py-2.5 text-xs font-semibold text-[#0D9488] transition hover:bg-[#0D9488] hover:text-white dark:text-[#5EEAD4]"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>{t.projects.liveDemo}</span>
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#061224]/80 p-4 backdrop-blur-sm"
            onClick={() => setActiveProject(null)}
            role="dialog"
            aria-modal="true"
            aria-label={pick(activeProject.title)}
          >
            <motion.div
              initial={reduceMotion ? {} : { scale: 0.94, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#D4AF37]/35 bg-white p-6 shadow-2xl dark:bg-[#0B1F3A] sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                      activeProject.status === 'Completed'
                        ? 'bg-[#0D9488]/15 text-[#0D9488] dark:text-[#5EEAD4]'
                        : 'bg-[#D4AF37]/20 text-[#0B1F3A] dark:text-[#E8CC6B]'
                    }`}
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    {activeProject.status === 'Completed'
                      ? t.projects.statusCompleted
                      : t.projects.statusProposed}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold text-[#0B1F3A] dark:text-white">
                    {pick(activeProject.title)}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#0D9488] dark:text-[#5EEAD4]">
                    {t.projects.teamLabel}: {pick(activeProject.teamName)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label={t.projects.closeModal}
                  className="rounded-full border border-slate-200 p-2 text-slate-500 transition hover:border-[#D4AF37] hover:text-[#0B1F3A] dark:border-white/15 dark:text-slate-300 dark:hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10">
                <img
                  src={activeProject.thumbnail}
                  alt={pick(activeProject.title)}
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-200">
                {pick(activeProject.fullDescription)}
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-[#F1F5F9] p-4 dark:bg-white/5">
                  <h4 className="flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-wider text-[#0B1F3A] dark:text-[#E8CC6B]">
                    <Layers className="h-3.5 w-3.5 text-[#D4AF37]" />
                    {t.projects.problemLabel}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {pick(activeProject.problemAddressed)}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#0D9488]/10 p-4 dark:bg-[#0D9488]/15">
                  <h4 className="flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-wider text-[#0D9488] dark:text-[#5EEAD4]">
                    <Lightbulb className="h-3.5 w-3.5" />
                    {t.projects.solutionLabel}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                    {pick(activeProject.proposedSolution)}
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <h4 className="font-display text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {t.projects.techLabel}
                </h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  {activeProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-3 py-1 text-xs font-semibold text-[#0B1F3A] dark:text-[#E8CC6B]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-3 border-t border-slate-200 pt-4 dark:border-white/10">
                {activeProject.liveDemoAvailable && activeProject.liveDemoUrl && (
                  <a
                    href={activeProject.liveDemoUrl}
                    onClick={() => setActiveProject(null)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#0D9488] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#0F766E]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>{t.projects.liveDemo}</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="rounded-xl bg-[#0B1F3A] px-5 py-2 text-xs font-semibold text-white dark:bg-white/15"
                >
                  {t.projects.closeModal}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
