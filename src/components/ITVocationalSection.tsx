import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Braces,
  CheckCircle2,
  Cpu,
  FileCode2,
  FileSpreadsheet,
  Globe,
  HardDrive,
  Keyboard,
  ShieldCheck,
  Sparkles,
  Terminal,
  UserCheck,
} from 'lucide-react';
import { itRoadmapData, itTeacherProfile, itTopicsData } from '../data/schoolData';
import { useApp } from '../context/AppContext';
import { SectionHeader } from './SectionHeader';

const topicIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Cpu,
  Keyboard,
  FileCode2,
  Braces,
  Globe,
  FileSpreadsheet,
  HardDrive,
  ShieldCheck,
  Terminal,
  Sparkles,
};

export const ITVocationalSection: React.FC = () => {
  const { pick, t } = useApp();
  const [activeStep, setActiveStep] = useState(1);
  const reduceMotion = useReducedMotion();

  const currentStage = itRoadmapData.find((s) => s.step === activeStep) ?? itRoadmapData[0];

  return (
    <section
      id="it-vocational"
      className="circuit-bg relative overflow-hidden bg-[#061224] py-24 text-white"
    >
      {/* Ambient Radial Accents */}
      <div className="pointer-events-none absolute -left-24 top-20 h-96 w-96 rounded-full bg-[#0D9488]/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-12 h-96 w-96 rounded-full bg-[#D4AF37]/15 blur-3xl" />

      {/* Subtle Floating Tech Icons */}
      {!reduceMotion && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-20">
          <motion.div
            animate={{ y: [-10, 12, -10] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute left-[6%] top-28 text-[#14B8A6]"
          >
            <Cpu className="h-12 w-12" />
          </motion.div>
          <motion.div
            animate={{ y: [10, -12, 10] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute right-[8%] top-36 text-[#D4AF37]"
          >
            <Braces className="h-12 w-12" />
          </motion.div>
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.itVocational.eyebrow}
          title={t.itVocational.title}
          subtitle={t.itVocational.subtitle}
          light
        />

        {/* Proposed Vocational Learning Topics */}
        <div className="mb-16">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-xl font-bold text-white">
              {t.itVocational.topicsTitle}
            </h3>
            <span className="rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-3 py-1 text-xs font-medium text-[#E8CC6B]">
              {t.itVocational.topicsNote}
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {itTopicsData.map((topic, idx) => {
              const Icon = topicIcons[topic.iconName] || Cpu;
              return (
                <motion.div
                  key={topic.id}
                  initial={reduceMotion ? {} : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.35, delay: idx * 0.03 }}
                  whileHover={reduceMotion ? {} : { y: -4 }}
                  className="group rounded-2xl border border-white/10 bg-[#0B1F3A]/85 p-5 backdrop-blur-md transition hover:border-[#14B8A6]/60 hover:bg-[#0F294D]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0D9488]/20 text-[#5EEAD4] transition group-hover:bg-[#D4AF37] group-hover:text-[#061224]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-slate-300">
                      {pick(topic.level)}
                    </span>
                  </div>
                  <h4 className="mt-4 font-display text-sm font-bold text-white">
                    {pick(topic.title)}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    {pick(topic.description)}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Interactive Learning Roadmap + IT Teacher Profile */}
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Roadmap (8 cols) */}
          <div className="rounded-3xl border border-white/10 bg-[#0B1F3A]/90 p-6 backdrop-blur-lg sm:p-8 lg:col-span-8">
            <h3 className="font-display text-xl font-bold text-white">
              {t.itVocational.roadmapTitle}
            </h3>
            <p className="mt-1 text-sm text-slate-300">{t.itVocational.roadmapSubtitle}</p>

            {/* Step Selector Pills */}
            <div className="mt-6 grid grid-cols-5 gap-2">
              {itRoadmapData.map((item) => {
                const active = item.step === activeStep;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveStep(item.step)}
                    className={`rounded-xl border px-2 py-3 text-center transition ${
                      active
                        ? 'border-[#D4AF37] bg-gradient-to-b from-[#D4AF37]/25 to-[#0D9488]/20 text-white shadow-gold'
                        : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/30'
                    }`}
                  >
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[#E8CC6B]">
                      {pick(item.phase)}
                    </span>
                    <span className="mt-1 hidden text-xs font-semibold sm:block">
                      {pick(item.title)}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Roadmap Stage Details */}
            <motion.div
              key={currentStage.step}
              initial={reduceMotion ? {} : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-6 rounded-2xl border border-[#14B8A6]/35 bg-gradient-to-br from-[#061224] to-[#0B1F3A] p-6"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#D4AF37] font-display text-sm font-extrabold text-[#061224]">
                  0{currentStage.step}
                </span>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#5EEAD4]">
                    {pick(currentStage.phase)}
                  </span>
                  <h4 className="font-display text-lg font-bold text-white">
                    {pick(currentStage.title)}
                  </h4>
                </div>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-slate-200">
                {pick(currentStage.description)}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {currentStage.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#14B8A6]/35 bg-[#0D9488]/15 px-3 py-1 text-xs font-medium text-[#5EEAD4]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* IT Vocational Instructor Profile Card (4 cols) */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#D4AF37]/35 bg-gradient-to-b from-[#132E53] to-[#0B1F3A] p-6 sm:p-8 lg:col-span-4">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#E8CC6B]">
                  {t.itVocational.teacherTitle}
                </span>
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold text-slate-200">
                  {t.itVocational.teacherBadge}
                </span>
              </div>

              <div className="mt-6 flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-dashed border-[#D4AF37]/60 bg-white/5 text-[#E8CC6B]">
                  <UserCheck className="h-8 w-8" />
                </div>
                <div>
                  <h4 className="font-display text-base font-bold text-white">
                    {pick(itTeacherProfile.name)}
                  </h4>
                  <p className="text-xs font-medium text-[#5EEAD4]">
                    {pick(itTeacherProfile.designation)}
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-3 border-t border-white/10 pt-4 text-xs">
                <div>
                  <span className="font-semibold text-[#E8CC6B]">Subject: </span>
                  <span className="text-slate-200">{pick(itTeacherProfile.subject)}</span>
                </div>
                <div>
                  <span className="font-semibold text-[#E8CC6B]">Qualifications: </span>
                  <span className="text-slate-300">{pick(itTeacherProfile.qualifications)}</span>
                </div>
                <p className="leading-relaxed text-slate-300">{pick(itTeacherProfile.bio)}</p>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-3 text-[11px] text-slate-300">
              Photo & verified faculty details can be updated cleanly in{' '}
              <code className="text-[#E8CC6B]">src/data/schoolData.ts</code> with permission.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
