import React, { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Atom,
  BookOpenText,
  Calculator,
  ChevronDown,
  Globe2,
  GraduationCap,
  Info,
  Laptop,
  Microscope,
} from 'lucide-react';
import {
  academicSubjects,
  classStrengths,
  studentStrengthNote,
  totalGradeLevels,
  totalStudents,
} from '../data/students';
import { schoolInfo } from '../data/school';
import { useApp } from '../context/AppContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageBanner } from '../components/PageBanner';
import { AnimatedCounter } from '../components/AnimatedCounter';

const chartColors = ['#0B1F3A', '#142D4E', '#0D9488', '#D4AF37', '#B59024'];

const subjectIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Calculator,
  Atom,
  Microscope,
  BookOpenText,
  Globe2,
  Laptop,
};

export const AcademicsPage: React.FC = () => {
  const { pick, t } = useApp();
  const [expandedId, setExpandedId] = useState<string | null>('vocational-tech');

  usePageMeta(
    'Academics',
    'Class-wise actual student strength for Classes VI to X (480 total students) and academic subjects at A.V.N (V) M.C.H. School.'
  );

  const chartData = classStrengths.map((item) => ({
    name: item.className,
    students: item.students,
    share: Number(((item.students / totalStudents) * 100).toFixed(1)),
  }));

  return (
    <div>
      <PageBanner
        eyebrow={t.academics.eyebrow}
        title={t.academics.title}
        subtitle={t.academics.subtitle}
        breadcrumbs={[{ label: t.nav.academics }]}
      />

      {/* Summary & Class Cards */}
      <section className="bg-white py-14 dark:bg-[#061224]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#D4AF37]/35 bg-gradient-to-r from-[#0B1F3A] to-[#142D4E] p-6 text-white sm:p-8">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D4AF37]/20 text-[#E8CC6B]">
                <GraduationCap className="h-8 w-8" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#E8CC6B]">
                  {t.academics.totalLabel} ({schoolInfo.classesOffered})
                </p>
                <p className="font-display text-4xl font-extrabold text-white">
                  <AnimatedCounter target={totalStudents} />
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 text-xs">
              <span className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 font-semibold">
                {totalGradeLevels} Grade Levels
              </span>
              <span className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 font-semibold">
                DISE: {schoolInfo.diseCode}
              </span>
            </div>
          </div>

          <div className="mb-8 flex items-start gap-2.5 rounded-2xl border border-amber-500/30 bg-amber-50 p-4 text-xs text-amber-900 dark:bg-amber-950/35 dark:text-amber-200">
            <Info className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{pick(studentStrengthNote)}</span>
          </div>

          {/* 5 Class Enrollment Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {classStrengths.map((cls, idx) => (
              <div
                key={cls.id}
                className="rounded-3xl border border-slate-200/80 bg-[#F1F5F9]/70 p-6 text-center shadow-sm dark:border-white/10 dark:bg-[#0B1F3A]"
              >
                <span
                  className="mx-auto inline-block h-2 w-10 rounded-full"
                  style={{ backgroundColor: chartColors[idx % chartColors.length] }}
                />
                <h3 className="mt-3 font-display text-base font-bold text-[#0B1F3A] dark:text-white">
                  {pick(cls.label)}
                </h3>
                <p className="mt-2 font-display text-3xl font-extrabold text-[#0B1F3A] dark:text-[#E8CC6B]">
                  <AnimatedCounter target={cls.students} />
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {((cls.students / totalStudents) * 100).toFixed(1)}% of total
                </p>
              </div>
            ))}
          </div>

          {/* Interactive Recharts Dashboard */}
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {/* Bar Chart */}
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#0B1F3A]">
              <h2 className="mb-4 font-display text-lg font-bold text-[#0B1F3A] dark:text-white">
                {t.academics.barChartTitle}
              </h2>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.25} />
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip
                      formatter={(val) => [`${val ?? 0} Students`, 'Enrollment']}
                      contentStyle={{
                        backgroundColor: '#0B1F3A',
                        borderColor: '#D4AF37',
                        borderRadius: '12px',
                        color: '#FFFFFF',
                      }}
                    />
                    <Bar dataKey="students" radius={[8, 8, 0, 0]} animationDuration={850}>
                      {chartData.map((entry, idx) => (
                        <Cell key={entry.name} fill={chartColors[idx % chartColors.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Doughnut Chart */}
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#0B1F3A]">
              <h2 className="mb-4 font-display text-lg font-bold text-[#0B1F3A] dark:text-white">
                {t.academics.doughnutChartTitle}
              </h2>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      dataKey="students"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={62}
                      outerRadius={102}
                      paddingAngle={3}
                      animationDuration={850}
                    >
                      {chartData.map((entry, idx) => (
                        <Cell key={entry.name} fill={chartColors[idx % chartColors.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(val, _name, item) => {
                        const payload = item?.payload as { share?: number; name?: string } | undefined;
                        return [
                          `${val ?? 0} Students (${payload?.share ?? ''}%)`,
                          payload?.name ?? '',
                        ];
                      }}
                      contentStyle={{
                        backgroundColor: '#0B1F3A',
                        borderColor: '#D4AF37',
                        borderRadius: '12px',
                        color: '#FFFFFF',
                      }}
                    />
                    <Legend verticalAlign="bottom" height={36} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Enrollment Table */}
          <div className="mt-10">
            <h2 className="mb-4 font-display text-xl font-bold text-[#0B1F3A] dark:text-white">
              {t.academics.tableTitle}
            </h2>
            <div className="overflow-hidden rounded-3xl border border-slate-200 dark:border-white/10">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#0B1F3A] text-xs uppercase tracking-wider text-[#E8CC6B]">
                  <tr>
                    <th className="px-6 py-4">{t.academics.colClass}</th>
                    <th className="px-6 py-4 text-right">{t.academics.colStudents}</th>
                    <th className="px-6 py-4 text-right">{t.academics.colShare}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white dark:divide-white/10 dark:bg-[#0B1F3A]">
                  {classStrengths.map((cls) => (
                    <tr key={cls.id}>
                      <td className="px-6 py-3.5 font-semibold text-[#0B1F3A] dark:text-white">
                        {pick(cls.label)}
                      </td>
                      <td className="px-6 py-3.5 text-right font-semibold text-slate-700 dark:text-slate-200">
                        {cls.students}
                      </td>
                      <td className="px-6 py-3.5 text-right text-slate-500 dark:text-slate-400">
                        {((cls.students / totalStudents) * 100).toFixed(1)}%
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-[#F1F5F9] font-bold dark:bg-[#142D4E]">
                    <td className="px-6 py-4 text-[#0B1F3A] dark:text-[#E8CC6B]">Total</td>
                    <td className="px-6 py-4 text-right text-[#0B1F3A] dark:text-[#E8CC6B]">
                      {totalStudents}
                    </td>
                    <td className="px-6 py-4 text-right text-[#0B1F3A] dark:text-[#E8CC6B]">
                      100.0%
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Subjects */}
      <section className="bg-[#F1F5F9] py-16 dark:bg-[#0B1F3A]/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <h2 className="font-display text-2xl font-bold text-[#0B1F3A] dark:text-white sm:text-3xl">
              {t.academics.subjectsTitle}
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              {t.academics.subjectsSubtitle}
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {academicSubjects.map((subject) => {
              const Icon = subjectIcons[subject.iconName] || BookOpenText;
              const isOpen = expandedId === subject.id;
              const isHighlight = subject.status === 'confirmed-highlight';

              return (
                <article
                  key={subject.id}
                  className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#0B1F3A]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0B1F3A]/5 text-[#0B1F3A] dark:bg-white/10 dark:text-[#E8CC6B]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span
                        className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                          isHighlight
                            ? 'bg-[#0D9488]/15 text-[#0F766E] dark:text-[#5EEAD4]'
                            : 'bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300'
                        }`}
                      >
                        {isHighlight ? t.academics.confirmedHighlight : t.academics.subjectToConfirm}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-bold text-[#0B1F3A] dark:text-white">
                      {pick(subject.title)}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                      {pick(subject.summary)}
                    </p>

                    {isOpen && (
                      <div className="mt-4 space-y-2 border-t border-slate-200 pt-3 text-xs dark:border-white/10">
                        <p className="text-slate-600 dark:text-slate-300">{pick(subject.details)}</p>
                        <ul className="space-y-1">
                          {subject.topics.map((tp, i) => (
                            <li key={i} className="flex items-center gap-2 font-medium text-[#0B1F3A] dark:text-slate-100">
                              <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
                              {pick(tp)}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : subject.id)}
                    className="mt-5 inline-flex items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-[#0B1F3A] transition hover:border-[#D4AF37] dark:border-white/15 dark:text-[#E8CC6B]"
                  >
                    <span>{isOpen ? t.academics.collapse : t.academics.expandMore}</span>
                    <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
