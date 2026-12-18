import React from 'react';
import { Award, BookOpen, Cpu, Medal, Sparkles, Trophy } from 'lucide-react';
import { achievementCategories, verifiedAchievements } from '../data/achievements';
import { useApp } from '../context/AppContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageBanner } from '../components/PageBanner';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  BookOpen,
  Medal,
  Sparkles,
  Trophy,
  Cpu,
  Award,
};

export const AchievementsPage: React.FC = () => {
  const { pick, t } = useApp();

  usePageMeta(
    'Achievements',
    'Verified academic, sports, cultural, competition, and vocational achievements of A.V.N (V) M.C.H. School.'
  );

  return (
    <div>
      <PageBanner
        eyebrow={t.achievements.eyebrow}
        title={t.achievements.title}
        subtitle={t.achievements.subtitle}
        breadcrumbs={[{ label: t.nav.achievements }]}
      />

      <section className="bg-white py-14 dark:bg-[#061224]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Verified Empty State (never fabricate awards) */}
          {verifiedAchievements.length === 0 ? (
            <div className="mb-14 rounded-3xl border border-[#D4AF37]/40 bg-[#F1F5F9]/80 p-8 text-center shadow-sm dark:border-[#D4AF37]/30 dark:bg-[#0B1F3A] sm:p-12">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0B1F3A] text-[#D4AF37] dark:bg-white/10">
                <Trophy className="h-8 w-8" />
              </div>
              <h2 className="mt-5 font-display text-2xl font-bold text-[#0B1F3A] dark:text-white">
                {t.achievements.emptyTitle}
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {t.achievements.emptyBody}
              </p>
            </div>
          ) : (
            <div className="mb-14 space-y-6">
              {verifiedAchievements.map((item) => (
                <article
                  key={item.id}
                  className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#0B1F3A]"
                >
                  <span className="text-xs font-bold uppercase text-[#0D9488]">{item.category}</span>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#0B1F3A] dark:text-white">
                    {pick(item.title)}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                    {pick(item.description)}
                  </p>
                </article>
              ))}
            </div>
          )}

          {/* Structured Achievement Categories Timeline */}
          <h2 className="mb-8 text-center font-display text-2xl font-bold text-[#0B1F3A] dark:text-white">
            {t.achievements.categoriesTitle}
          </h2>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {achievementCategories.map((cat) => {
              const Icon = iconMap[cat.iconName] || Award;
              return (
                <div
                  key={cat.id}
                  className="rounded-3xl border border-slate-200/80 bg-[#F1F5F9]/60 p-6 dark:border-white/10 dark:bg-[#0B1F3A]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0B1F3A] text-[#D4AF37] dark:bg-white/10">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-[#0B1F3A] dark:text-white">
                    {pick(cat.category)}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {pick(cat.description)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
