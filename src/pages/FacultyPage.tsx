import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { AlertCircle, Crown, LayoutGrid, List, Search, Users } from 'lucide-react';
import {
  facultyDepartments,
  getStaffInitials,
  headmasterStaff,
  staffMembers,
  totalStaffCount,
} from '../data/faculty';
import { useApp } from '../context/AppContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageBanner } from '../components/PageBanner';
import type { FacultyDepartment } from '../types/school';

export const FacultyPage: React.FC = () => {
  const { pick, t } = useApp();
  const [selectedDept, setSelectedDept] = useState<FacultyDepartment>('All Staff');
  const [query, setQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const reduceMotion = useReducedMotion();

  usePageMeta(
    'Faculty',
    'Complete 31-member faculty & staff directory of A.V.N (V) M.C.H. School, Gujarathipeta, led by Headmaster Sri A.V. Murali Krishna.'
  );

  const filteredStaff = useMemo(() => {
    const q = query.trim().toLowerCase();
    return staffMembers
      .filter((member) =>
        selectedDept === 'All Staff' ? true : member.filterDepartments.includes(selectedDept)
      )
      .filter((member) => {
        if (!q) return true;
        return (
          member.name.toLowerCase().includes(q) ||
          member.designation.toLowerCase().includes(q) ||
          member.department.toLowerCase().includes(q) ||
          String(member.serialNo) === q
        );
      })
      .sort((a, b) => a.displayOrder - b.displayOrder);
  }, [selectedDept, query]);

  return (
    <div>
      <PageBanner
        eyebrow={t.faculty.eyebrow}
        title={t.faculty.title}
        subtitle={t.faculty.subtitle}
        breadcrumbs={[{ label: t.nav.faculty }]}
      />

      <section className="bg-white py-14 dark:bg-[#061224]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Board Transcription Notice */}
          <div className="mb-8 flex items-start gap-2.5 rounded-2xl border border-amber-500/30 bg-amber-50 p-4 text-xs text-amber-900 dark:bg-amber-950/35 dark:text-amber-200">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{t.faculty.boardReviewNote}</span>
          </div>

          {/* Prominent Headmaster Profile Card */}
          <div className="mb-10 rounded-3xl border border-[#D4AF37]/45 bg-gradient-to-br from-[#0B1F3A] to-[#142D4E] p-6 text-white shadow-lg sm:p-8">
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div className="flex items-center gap-5">
                {headmasterStaff.photoUrl ? (
                  <img
                    src={headmasterStaff.photoUrl}
                    alt={headmasterStaff.name}
                    className="h-20 w-20 rounded-2xl border-2 border-[#D4AF37] object-cover"
                  />
                ) : (
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border-2 border-[#D4AF37] bg-[#0D9488] font-display text-2xl font-bold text-white">
                    {getStaffInitials(headmasterStaff.name)}
                  </div>
                )}

                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4AF37]/20 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#E8CC6B]">
                    <Crown className="h-3.5 w-3.5" />
                    {t.faculty.leadershipTitle} • S.No. {headmasterStaff.serialNo}
                  </span>
                  <h2 className="mt-2 font-display text-2xl font-bold text-white">
                    {headmasterStaff.name}
                  </h2>
                  <p className="text-sm font-semibold text-[#E8CC6B]">
                    {headmasterStaff.designation}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-5 py-3">
                <Users className="h-6 w-6 text-[#D4AF37]" />
                <div>
                  <p className="font-display text-2xl font-extrabold text-white">{totalStaffCount}</p>
                  <p className="text-[11px] text-slate-300">{t.faculty.totalListed}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Search, View Switch & Department Filter Bar */}
          <div className="mb-8 space-y-4 rounded-3xl border border-slate-200/80 bg-[#F1F5F9]/70 p-5 dark:border-white/10 dark:bg-[#0B1F3A]">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.faculty.searchPlaceholder}
                  aria-label={t.faculty.searchPlaceholder}
                  className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:border-[#D4AF37] focus:outline-none dark:border-white/15 dark:bg-white/5 dark:text-white"
                />
              </div>

              <div className="flex items-center justify-between gap-3 sm:justify-end">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {t.faculty.showingCount}: <strong>{filteredStaff.length}</strong> / {totalStaffCount}
                </span>

                <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 dark:border-white/15 dark:bg-white/5">
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    aria-label={t.faculty.gridView}
                    className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                      viewMode === 'grid'
                        ? 'bg-[#0B1F3A] text-[#E8CC6B] dark:bg-[#D4AF37] dark:text-[#0B1F3A]'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <LayoutGrid className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">{t.faculty.gridView}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('list')}
                    aria-label={t.faculty.listView}
                    className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                      viewMode === 'list'
                        ? 'bg-[#0B1F3A] text-[#E8CC6B] dark:bg-[#D4AF37] dark:text-[#0B1F3A]'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <List className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">{t.faculty.listView}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* All 13 Department Filters */}
            <div className="flex flex-wrap gap-2">
              {facultyDepartments.map((dept) => {
                const active = selectedDept === dept;
                return (
                  <button
                    key={dept}
                    type="button"
                    onClick={() => setSelectedDept(dept)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                      active
                        ? 'bg-[#0B1F3A] text-[#E8CC6B] shadow dark:bg-[#D4AF37] dark:text-[#0B1F3A]'
                        : 'border border-slate-200 bg-white text-slate-700 hover:border-[#D4AF37] dark:border-white/10 dark:bg-white/5 dark:text-slate-200'
                    }`}
                  >
                    {dept}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Results */}
          {filteredStaff.length === 0 ? (
            <div className="rounded-3xl border border-slate-200 bg-[#F1F5F9]/60 p-10 text-center text-sm text-slate-600 dark:border-white/10 dark:bg-[#0B1F3A] dark:text-slate-300">
              {t.faculty.noResults}
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredStaff.map((member, idx) => (
                <motion.article
                  key={member.id}
                  layout
                  initial={reduceMotion ? {} : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: Math.min(idx * 0.02, 0.24) }}
                  className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#D4AF37]/60 hover:shadow-premium dark:border-white/10 dark:bg-[#0B1F3A]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#0B1F3A]/5 px-2.5 py-0.5 text-[11px] font-bold text-[#0B1F3A] dark:bg-white/10 dark:text-[#E8CC6B]">
                        S.No. {member.serialNo}
                      </span>
                      <span className="rounded-full bg-[#0D9488]/10 px-2.5 py-0.5 text-[10px] font-semibold text-[#0F766E] dark:text-[#5EEAD4]">
                        {member.department}
                      </span>
                    </div>

                    {/* Consistent Centered Portrait Frame Above Name & Designation */}
                    <div className="mt-4 flex flex-col items-center text-center">
                      <div className="aspect-[8/9] w-36 overflow-hidden rounded-2xl border border-[#D4AF37]/35 bg-gradient-to-br from-[#0B1F3A] to-[#142D4E] shadow-sm">
                        {member.photoUrl ? (
                          <img
                            src={member.photoUrl}
                            alt={`${member.name} — ${member.designation}`}
                            loading="lazy"
                            className="h-full w-full object-cover object-top"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center font-display text-2xl font-bold text-[#E8CC6B]">
                            {getStaffInitials(member.name)}
                          </div>
                        )}
                      </div>

                      <h3 className="mt-4 font-display text-base font-bold leading-snug text-[#0B1F3A] dark:text-white">
                        {member.name}
                      </h3>
                      <p className="mt-1 text-xs font-semibold text-[#0F766E] dark:text-[#5EEAD4]">
                        {member.designation}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 border-t border-slate-100 pt-3 dark:border-white/10">
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {member.staffCategory}
                    </p>
                    {member.reviewNote && (
                      <p className="mt-1 text-[10px] text-amber-700 dark:text-amber-300">
                        {pick(member.reviewNote)}
                      </p>
                    )}
                  </div>
                </motion.article>
              ))}
            </div>
          ) : (
            <div className="overflow-hidden rounded-3xl border border-slate-200 dark:border-white/10">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#0B1F3A] text-xs uppercase tracking-wider text-[#E8CC6B]">
                    <tr>
                      <th className="px-4 py-3.5">S.No.</th>
                      <th className="px-4 py-3.5">Name</th>
                      <th className="px-4 py-3.5">Designation / Subject</th>
                      <th className="px-4 py-3.5">Department</th>
                      <th className="px-4 py-3.5">Category</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white dark:divide-white/10 dark:bg-[#0B1F3A]">
                    {filteredStaff.map((member) => (
                      <tr key={member.id} className="hover:bg-[#F1F5F9]/60 dark:hover:bg-white/5">
                        <td className="px-4 py-3 font-semibold text-[#0B1F3A] dark:text-[#E8CC6B]">
                          {member.serialNo}
                        </td>
                        <td className="px-4 py-3 font-semibold text-[#0B1F3A] dark:text-white">
                          <div className="flex items-center gap-2.5">
                            {member.photoUrl ? (
                              <img
                                src={member.photoUrl}
                                alt={member.name}
                                loading="lazy"
                                className="h-9 w-9 shrink-0 rounded-lg object-cover object-top"
                              />
                            ) : (
                              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0B1F3A] text-[11px] font-bold text-[#E8CC6B]">
                                {getStaffInitials(member.name)}
                              </span>
                            )}
                            <span>{member.name}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-slate-700 dark:text-slate-200">
                          {member.designation}
                        </td>
                        <td className="px-4 py-3 text-xs font-semibold text-[#0F766E] dark:text-[#5EEAD4]">
                          {member.department}
                        </td>
                        <td className="px-4 py-3 text-xs text-slate-500 dark:text-slate-400">
                          {member.staffCategory}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
