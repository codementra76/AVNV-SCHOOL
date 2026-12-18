import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  CircuitBoard,
  Cpu,
  HeartPulse,
  Lightbulb,
  Monitor,
  Palette,
  ShieldCheck,
} from 'lucide-react';
import { getStaffInitials, staffMembers, vocationalStaffIds } from '../data/faculty';
import { itSkillsRoadmap, vocationalLearningAreas } from '../data/projects';
import { useApp } from '../context/AppContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageBanner } from '../components/PageBanner';

const areaIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Cpu,
  Monitor,
  HeartPulse,
  CircuitBoard,
  Palette,
  Bot,
  ShieldCheck,
  Lightbulb,
};

export const ITVocationalPage: React.FC = () => {
  const { pick, t } = useApp();
  const [activeStep, setActiveStep] = useState(1);

  usePageMeta(
    'IT Vocational Education',
    'IT/ITES Vocational Education, Computer Lab, Canva Lab, Robotics, Healthcare, and Electronics at A.V.N (V) M.C.H. School.'
  );

  const featuredITTeacher = staffMembers.find((s) => s.id === 'staff-28')!;
  const relatedInstructors = staffMembers.filter(
    (s) => vocationalStaffIds.includes(s.id) && s.id !== 'staff-28'
  );
  const currentStage = itSkillsRoadmap.find((s) => s.step === activeStep) ?? itSkillsRoadmap[0];

  return (
    <div>
      <PageBanner
        eyebrow={t.itVocational.eyebrow}
        title={t.itVocational.title}
        subtitle={t.itVocational.subtitle}
        breadcrumbs={[{ label: t.nav.itVocational }]}
      />

      {/* Featured IT/ITES Teacher + Related Instructors */}
      <section className="bg-white py-14 dark:bg-[#061224]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Featured Teacher */}
            <div className="rounded-3xl border border-[#D4AF37]/40 bg-gradient-to-br from-[#0B1F3A] to-[#142D4E] p-7 text-white shadow-lg lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4AF37]/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#E8CC6B]">
                <Cpu className="h-3.5 w-3.5" />
                {t.itVocational.featuredTitle}
              </span>

              <div className="mt-6 flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#D4AF37]/60 bg-[#0D9488] font-display text-xl font-bold text-white">
                  {getStaffInitials(featuredITTeacher.name)}
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold text-white">
                    {featuredITTeacher.name}
                  </h2>
                  <p className="text-sm font-semibold text-[#E8CC6B]">
                    {featuredITTeacher.designation}
                  </p>
                  <p className="mt-1 text-xs text-slate-300">
                    S.No. {featuredITTeacher.serialNo} • {featuredITTeacher.department}
                  </p>
                </div>
              </div>

              {featuredITTeacher.reviewNote && (
                <p className="mt-5 rounded-xl border border-white/10 bg-white/5 p-3 text-xs text-slate-200">
                  {pick(featuredITTeacher.reviewNote)}
                </p>
              )}

              <Link
                to="/faculty"
                className="mt-6 inline-flex items-center gap-2 text-xs font-bold text-[#5EEAD4] hover:underline"
              >
                <span>View Full 31-Member Faculty Directory</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Related Instructors */}
            <div className="lg:col-span-7">
              <h2 className="mb-4 font-display text-xl font-bold text-[#0B1F3A] dark:text-white">
                {t.itVocational.relatedStaffTitle}
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {relatedInstructors.map((inst) => (
                  <div
                    key={inst.id}
                    className="flex items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-[#F1F5F9]/70 p-4 dark:border-white/10 dark:bg-[#0B1F3A]"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0B1F3A] font-display text-sm font-bold text-[#E8CC6B] dark:bg-[#142D4E]">
                      {getStaffInitials(inst.name)}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-sm font-bold text-[#0B1F3A] dark:text-white">
                        {inst.name}
                      </h3>
                      <p className="text-xs font-semibold text-[#0F766E] dark:text-[#5EEAD4]">
                        {inst.designation}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        S.No. {inst.serialNo}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vocational & Technology Learning Areas */}
      <section className="bg-[#F1F5F9] py-16 dark:bg-[#0B1F3A]/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-center font-display text-2xl font-bold text-[#0B1F3A] dark:text-white sm:text-3xl">
            {t.itVocational.areasTitle}
          </h2>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {vocationalLearningAreas.map((area) => {
              const Icon = areaIcons[area.iconName] || Cpu;
              return (
                <article
                  key={area.id}
                  className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-[#D4AF37]/60 dark:border-white/10 dark:bg-[#0B1F3A]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0B1F3A] text-[#D4AF37] dark:bg-white/10">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                        area.status === 'Confirmed Stream'
                          ? 'bg-[#0D9488]/15 text-[#0F766E] dark:text-[#5EEAD4]'
                          : 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200'
                      }`}
                    >
                      {area.status}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-[#0B1F3A] dark:text-white">
                    {pick(area.title)}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {pick(area.description)}
                  </p>
                  {area.instructorName && (
                    <p className="mt-3 border-t border-slate-100 pt-2.5 text-[11px] font-semibold text-[#0B1F3A] dark:border-white/10 dark:text-[#E8CC6B]">
                      Instructor: {area.instructorName}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive 9-Step Skills Roadmap */}
      <section className="bg-white py-16 dark:bg-[#061224]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="font-display text-2xl font-bold text-[#0B1F3A] dark:text-white sm:text-3xl">
              {t.itVocational.roadmapTitle}
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              {t.itVocational.roadmapSubtitle}
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-[#0B1F3A] p-6 text-white shadow-xl sm:p-8 dark:border-white/10">
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-9">
              {itSkillsRoadmap.map((step) => {
                const active = step.step === activeStep;
                return (
                  <button
                    key={step.step}
                    type="button"
                    onClick={() => setActiveStep(step.step)}
                    className={`rounded-xl border px-2 py-2.5 text-center transition ${
                      active
                        ? 'border-[#D4AF37] bg-[#D4AF37] text-[#0B1F3A]'
                        : 'border-white/15 bg-white/5 text-slate-200 hover:border-[#D4AF37]/50'
                    }`}
                  >
                    <span className="block text-[10px] font-bold uppercase">
                      0{step.step}
                    </span>
                    <span className="mt-0.5 hidden truncate text-[11px] font-semibold lg:block">
                      {pick(step.title)}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 rounded-2xl border border-white/15 bg-[#142D4E] p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#E8CC6B]">
                    {pick(currentStage.phase)}
                  </span>
                  <h3 className="mt-1 font-display text-xl font-bold text-white">
                    {pick(currentStage.title)}
                  </h3>
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    currentStage.curriculumStatus === 'Subject to School Curriculum'
                      ? 'bg-[#0D9488] text-white'
                      : 'border border-[#D4AF37]/50 bg-[#D4AF37]/15 text-[#E8CC6B]'
                  }`}
                >
                  {currentStage.curriculumStatus}
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-slate-200">
                {pick(currentStage.description)}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {currentStage.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-slate-100"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#5EEAD4]" />
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
