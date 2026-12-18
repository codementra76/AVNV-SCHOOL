import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Cpu, ExternalLink, Layers, Lightbulb, Users } from 'lucide-react';
import { studentProjects } from '../data/projects';
import { useApp } from '../context/AppContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageBanner } from '../components/PageBanner';

export const ProjectDetailPage: React.FC = () => {
  const { projectId } = useParams();
  const { pick, t } = useApp();

  const project = studentProjects.find((p) => p.id === projectId);

  usePageMeta(
    project ? pick(project.title) : 'Project Not Found',
    project ? pick(project.shortDescription) : 'Student project details page.'
  );

  if (!project) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-display text-2xl font-bold text-[#0B1F3A] dark:text-white">
          Project Not Found
        </h1>
        <Link
          to="/student-projects"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0B1F3A] px-6 py-3 text-xs font-bold text-white dark:bg-[#D4AF37] dark:text-[#0B1F3A]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t.projects.backToHub}</span>
        </Link>
      </div>
    );
  }

  return (
    <div>
      <PageBanner
        eyebrow={t.projects.itBadge}
        title={pick(project.title)}
        subtitle={pick(project.shortDescription)}
        breadcrumbs={[
          { label: t.nav.projects, to: '/student-projects' },
          { label: pick(project.title) },
        ]}
      />

      <section className="bg-white py-14 dark:bg-[#061224]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/student-projects"
            className="mb-6 inline-flex items-center gap-2 text-xs font-bold text-[#0F766E] hover:underline dark:text-[#E8CC6B]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{t.projects.backToHub}</span>
          </Link>

          <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-sm dark:border-white/10">
            <img
              src={project.thumbnail}
              alt={pick(project.title)}
              className="aspect-[16/8] w-full object-cover"
            />
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0D9488] px-3 py-1 text-xs font-bold text-white">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {project.status}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4AF37]/20 px-3 py-1 text-xs font-bold text-[#0B1F3A] dark:text-[#E8CC6B]">
                <Cpu className="h-3.5 w-3.5 text-[#D4AF37]" />
                {t.projects.itBadge}
              </span>
            </div>

            {project.liveDemoAvailable && project.liveDemoUrl && (
              <Link
                to={project.liveDemoUrl}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-2.5 text-xs font-bold text-white dark:bg-[#D4AF37] dark:text-[#0B1F3A]"
              >
                <ExternalLink className="h-4 w-4" />
                <span>{t.projects.liveDemo}</span>
              </Link>
            )}
          </div>

          <p className="mt-6 text-base leading-relaxed text-slate-700 dark:text-slate-200">
            {pick(project.fullDescription)}
          </p>

          <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-[#0F766E] dark:text-[#5EEAD4]">
            <Users className="h-4 w-4 shrink-0" />
            <span>
              {t.projects.teamLabel}: {pick(project.teamName)}
            </span>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl bg-[#F1F5F9] p-6 dark:bg-[#0B1F3A]">
              <h2 className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-[#0B1F3A] dark:text-[#E8CC6B]">
                <Layers className="h-4 w-4 text-[#D4AF37]" />
                {t.projects.problemLabel}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {pick(project.problemAddressed)}
              </p>
            </div>

            <div className="rounded-3xl bg-[#0D9488]/10 p-6 dark:bg-[#0D9488]/15">
              <h2 className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-[#0F766E] dark:text-[#5EEAD4]">
                <Lightbulb className="h-4 w-4" />
                {t.projects.solutionLabel}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                {pick(project.proposedSolution)}
              </p>
            </div>
          </div>

          <div className="mt-8">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {t.projects.techLabel}
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-4 py-1.5 text-xs font-semibold text-[#0B1F3A] dark:text-[#E8CC6B]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
