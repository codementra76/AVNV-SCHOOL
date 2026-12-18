import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Bell,
  BookOpen,
  Building2,
  Calendar,
  Compass,
  Cpu,
  GraduationCap,
  Layers,
  MapPin,
  Sparkles,
  UserRound,
  Users,
} from 'lucide-react';
import { schoolInfo } from '../data/school';
import { totalGradeLevels, totalStudents } from '../data/students';
import { totalStaffCount } from '../data/faculty';
import { noticesList } from '../data/notices';
import { useApp } from '../context/AppContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { AnimatedCounter } from '../components/AnimatedCounter';

const quickIcons = [Building2, BookOpen, Cpu, Users, Sparkles, MapPin];

export const HomePage: React.FC = () => {
  const { pick, t } = useApp();
  const reduceMotion = useReducedMotion();

  usePageMeta(
    'Home',
    'A.V.N (V) M.C.H. School (AVNMHS Gujarathipeta), Srikakulam — Co-educational Government School serving Classes VI to X.'
  );

  const stats = [
    {
      id: 'students',
      value: totalStudents,
      isNumeric: true,
      label: t.home.statsStudentsLabel,
      icon: GraduationCap,
    },
    {
      id: 'staff',
      value: totalStaffCount,
      isNumeric: true,
      label: t.home.statsStaffLabel,
      icon: Users,
    },
    {
      id: 'classes',
      valueText: 'VI–X',
      isNumeric: false,
      label: t.home.statsClassesLabel,
      icon: BookOpen,
    },
    {
      id: 'grades',
      value: totalGradeLevels,
      isNumeric: true,
      label: t.home.statsGradesLabel,
      icon: Layers,
    },
  ];

  return (
    <div>
      {/* 1. Static Welcome Hero Section */}
      <section className="relative flex min-h-[78vh] items-center overflow-hidden bg-gradient-to-br from-[#0B1F3A] via-[#142D4E] to-[#0B1F3A] py-20 text-white sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.12)_0%,transparent_55%)]"
        />

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#0B1F3A]/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#E8CC6B]">
            {t.home.welcomeLabel}
          </p>

          <h1 className="mt-6 font-display text-3xl font-bold leading-[1.2] tracking-tight sm:text-5xl lg:text-[3.25rem]">
            <span className="block text-white">{t.home.heroLine1}</span>
            <span className="mt-1.5 block text-[#D4AF37]">{t.home.heroLine2}</span>
          </h1>

          <div className="mx-auto mt-6 h-0.5 w-16 rounded-full bg-[#D4AF37]/75" />

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {t.home.heroDescription}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/about"
              className="group inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-7 py-3.5 text-sm font-bold text-[#0B1F3A] shadow-gold transition hover:bg-[#E8CC6B]"
            >
              <span>{t.home.ctaExplore}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              to="/student-projects"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-[#D4AF37] hover:bg-white/10"
            >
              <span>{t.home.ctaInnovations}</span>
            </Link>
          </div>

          <div className="mt-10 inline-flex items-center gap-2 text-xs font-medium tracking-wide text-slate-300 sm:text-sm">
            <MapPin className="h-4 w-4 shrink-0 text-[#D4AF37]" />
            <span>{pick(schoolInfo.location.shortLocation)}</span>
          </div>
        </div>
      </section>

      {/* 2. Short School Introduction */}
      <section className="bg-white py-16 dark:bg-[#061224] sm:py-20">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#0B1F3A]/15 bg-[#0B1F3A]/5 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#0F766E] dark:border-[#D4AF37]/30 dark:bg-[#D4AF37]/10 dark:text-[#E8CC6B]">
            {t.home.introEyebrow}
          </span>
          <h2 className="mt-4 font-display text-2xl font-bold text-[#0B1F3A] dark:text-white sm:text-3xl">
            {t.home.introTitle}
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {t.home.introText}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 text-xs font-semibold">
            <span className="rounded-full bg-[#F1F5F9] px-4 py-2 text-[#0B1F3A] dark:bg-white/10 dark:text-slate-200">
              DISE Code: {schoolInfo.diseCode}
            </span>
            <span className="rounded-full bg-[#F1F5F9] px-4 py-2 text-[#0B1F3A] dark:bg-white/10 dark:text-slate-200">
              {pick(schoolInfo.schoolType)}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0D9488]/10 px-4 py-2 text-[#0F766E] dark:text-[#5EEAD4]">
              <Award className="h-3.5 w-3.5" />
              {t.nav.pmShriBadge}
            </span>
          </div>
        </div>
      </section>

      {/* 3. School at a Glance (4 Cards) */}
      <section className="bg-[#F1F5F9] py-16 dark:bg-[#0B1F3A]/45 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#0F766E] dark:text-[#E8CC6B]">
              {t.home.statsEyebrow}
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#0B1F3A] dark:text-white sm:text-3xl">
              {t.home.statsTitle}
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.id}
                  initial={reduceMotion ? {} : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  className="rounded-3xl border border-slate-200/80 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:border-[#D4AF37]/60 hover:shadow-premium dark:border-white/10 dark:bg-[#0B1F3A]"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0B1F3A] text-[#D4AF37] dark:bg-white/10">
                    <Icon className="h-6 w-6" />
                  </div>
                  <p className="mt-4 font-display text-4xl font-extrabold text-[#0B1F3A] dark:text-white">
                    {item.isNumeric ? <AnimatedCounter target={item.value!} /> : item.valueText}
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-slate-600 dark:text-slate-300">
                    {item.label}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Quick Navigation Cards */}
      <section className="bg-white py-16 dark:bg-[#061224] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#0F766E] dark:text-[#E8CC6B]">
              <Compass className="h-3.5 w-3.5" />
              {t.home.quickNavEyebrow}
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#0B1F3A] dark:text-white sm:text-3xl">
              {t.home.quickNavTitle}
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {t.home.quickNavCards.map((card, idx) => {
              const Icon = quickIcons[idx % quickIcons.length];
              return (
                <Link
                  key={card.to}
                  to={card.to}
                  className="group flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-[#F1F5F9]/60 p-6 transition hover:-translate-y-1 hover:border-[#D4AF37] hover:bg-white hover:shadow-premium dark:border-white/10 dark:bg-[#0B1F3A] dark:hover:bg-[#142D4E]"
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0B1F3A] text-[#D4AF37] transition group-hover:bg-[#0D9488] group-hover:text-white dark:bg-white/10">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-[#0B1F3A] dark:text-white">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {card.desc}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E] dark:text-[#E8CC6B]">
                    <span>Open Page</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Latest Announcements Preview & 6. Short Headmaster Introduction */}
      <section className="bg-[#F1F5F9] py-16 dark:bg-[#0B1F3A]/40 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Latest Announcements Preview */}
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#0B1F3A] sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0F766E] dark:text-[#E8CC6B]">
                  {t.home.noticesEyebrow}
                </span>
                <h2 className="mt-1 font-display text-2xl font-bold text-[#0B1F3A] dark:text-white">
                  {t.home.noticesTitle}
                </h2>
              </div>
              <Link
                to="/notices"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#142D4E] dark:bg-[#D4AF37] dark:text-[#0B1F3A]"
              >
                <span>{t.home.viewAllNotices}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-6 space-y-3">
              {noticesList.slice(0, 3).map((notice) => (
                <Link
                  key={notice.id}
                  to="/notices"
                  className="block rounded-2xl border border-slate-200/70 bg-[#F1F5F9]/70 p-4 transition hover:border-[#D4AF37] dark:border-white/10 dark:bg-white/5"
                >
                  <div className="flex flex-wrap items-center gap-2 text-[11px]">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#0D9488]/10 px-2.5 py-0.5 font-semibold text-[#115E59] dark:text-[#5EEAD4]">
                      <Bell className="h-3 w-3" />
                      {notice.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300">
                      <Calendar className="h-3 w-3" />
                      {notice.date}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-sm font-bold text-[#0B1F3A] dark:text-white">
                    {pick(notice.title)}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-600 dark:text-slate-300">
                    {pick(notice.summary)}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          {/* Short Headmaster Introduction */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#D4AF37]/35 bg-gradient-to-br from-[#0B1F3A] to-[#142D4E] p-6 text-white shadow-lg sm:p-8 lg:col-span-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#E8CC6B]">
                {t.home.headmasterEyebrow}
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold text-white">
                {t.home.headmasterIntroTitle}
              </h2>

              <div className="mt-6 flex items-center gap-4">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-dashed border-[#D4AF37]/60 bg-white/5 text-[#E8CC6B]">
                  <UserRound className="h-10 w-10" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">
                    {schoolInfo.headmaster.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#E8CC6B]">
                    {pick(schoolInfo.headmaster.designation)}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-300">
                    {schoolInfo.name}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-200">
                {t.home.headmasterIntroNote}
              </p>
            </div>

            <Link
              to="/about"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-3 text-xs font-bold text-[#0B1F3A] transition hover:bg-[#E8CC6B]"
            >
              <span>{t.home.readMoreAbout}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
