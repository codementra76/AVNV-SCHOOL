import React from 'react';
import { Award, Building2, Compass, MapPin, ShieldCheck, Target, UserRound } from 'lucide-react';
import { schoolInfo } from '../data/school';
import { totalStudents } from '../data/students';
import { totalStaffCount } from '../data/faculty';
import { useApp } from '../context/AppContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageBanner } from '../components/PageBanner';
import { assetUrl } from '../utils/assets';

export const AboutPage: React.FC = () => {
  const { pick, t } = useApp();

  usePageMeta(
    'About Us',
    'Learn about A.V.N (V) M.C.H. School, Gujarathipeta, Srikakulam — DISE Code 28111990656, Headmaster Sri A.V. Murali Krishna, Classes VI to X.'
  );

  const infoRows = [
    { label: 'School Name', value: `${schoolInfo.name} (${schoolInfo.alternativeName})` },
    { label: 'DISE Code', value: schoolInfo.diseCode },
    { label: 'School Type', value: pick(schoolInfo.schoolType) },
    { label: 'Headmaster', value: schoolInfo.headmaster.name },
    { label: 'Classes Offered', value: schoolInfo.classesOffered },
    { label: 'Total Students', value: String(totalStudents) },
    { label: 'Listed Staff Members', value: String(totalStaffCount) },
    { label: 'PM SHRI Branding', value: pick(schoolInfo.pmShri.note) },
    { label: 'Address', value: pick(schoolInfo.location.fullAddress) },
    { label: 'Landmark', value: pick(schoolInfo.location.landmark) },
  ];

  return (
    <div>
      <PageBanner
        eyebrow={t.about.eyebrow}
        title={t.about.title}
        subtitle={t.about.subtitle}
        breadcrumbs={[{ label: t.nav.about }]}
      />

      {/* Identity, Vision & Mission */}
      <section className="bg-white py-16 dark:bg-[#061224]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Campus Photograph Placeholder */}
            <div className="lg:col-span-6">
              <h2 className="font-display text-2xl font-bold text-[#0B1F3A] dark:text-white">
                {t.about.campusPhotosTitle}
              </h2>
              <div className="mt-4 overflow-hidden rounded-3xl border border-slate-200/80 bg-slate-100 shadow-premium dark:border-white/10 dark:bg-[#0B1F3A]">
                <img
                  src={assetUrl('images/gallery/01-main-school-building.webp')}
                  alt="A.V.N (V) Municipal Corporation High School main academic building"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="bg-[#0B1F3A] p-4 text-xs text-slate-200">
                  <div className="flex items-center gap-2 font-semibold text-[#E8CC6B]">
                    <MapPin className="h-4 w-4" />
                    <span>{pick(schoolInfo.location.shortLocation)}</span>
                  </div>
                  <p className="mt-1 text-slate-300">{t.about.campusPhotoNotice}</p>
                </div>
              </div>
            </div>

            {/* Vision, Mission & Headmaster */}
            <div className="space-y-6 lg:col-span-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#D4AF37]/30 bg-gradient-to-br from-[#0B1F3A] to-[#142D4E] p-6 text-white">
                  <Compass className="h-6 w-6 text-[#E8CC6B]" />
                  <h3 className="mt-3 font-display text-lg font-bold">{t.about.visionTitle}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-200">{t.about.visionText}</p>
                </div>

                <div className="rounded-2xl border border-[#0D9488]/30 bg-[#0D9488]/10 p-6 dark:bg-[#0D9488]/15">
                  <Target className="h-6 w-6 text-[#0F766E] dark:text-[#5EEAD4]" />
                  <h3 className="mt-3 font-display text-lg font-bold text-[#0B1F3A] dark:text-white">
                    {t.about.missionTitle}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                    {t.about.missionText}
                  </p>
                </div>
              </div>

              {/* Headmaster Card (No fictional photo or attributed message) */}
              <div className="rounded-3xl border border-[#D4AF37]/40 bg-[#F1F5F9] p-6 dark:border-[#D4AF37]/30 dark:bg-[#0B1F3A]">
                <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
                  <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border-2 border-dashed border-[#D4AF37]/60 bg-white text-[#0B1F3A]/60 dark:bg-white/5 dark:text-[#E8CC6B]">
                    <UserRound className="h-11 w-11" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] dark:text-[#5EEAD4]">
                      {t.about.headmasterTitle}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-bold text-[#0B1F3A] dark:text-white">
                      {schoolInfo.headmaster.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#0B1F3A]/75 dark:text-[#E8CC6B]">
                      {pick(schoolInfo.headmaster.designation)} — {schoolInfo.name}
                    </p>
                    <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">
                      {t.about.headmasterPhotoNote}
                    </p>
                  </div>
                </div>
              </div>

              {/* PM SHRI Board Note */}
              <div className="rounded-2xl border border-[#D4AF37]/35 bg-[#D4AF37]/10 p-5">
                <div className="flex items-center gap-2 font-display text-sm font-bold text-[#0B1F3A] dark:text-[#E8CC6B]">
                  <Award className="h-4 w-4 text-[#D4AF37]" />
                  <span>{t.about.pmShriTitle}</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                  {pick(schoolInfo.pmShri.note)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Educational Values */}
      <section className="bg-[#F1F5F9] py-16 dark:bg-[#0B1F3A]/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-center font-display text-2xl font-bold text-[#0B1F3A] dark:text-white sm:text-3xl">
            {t.about.valuesTitle}
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.about.values.map((val) => (
              <div
                key={val.title}
                className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#0B1F3A]"
              >
                <ShieldCheck className="h-6 w-6 text-[#0F766E] dark:text-[#5EEAD4]" />
                <h3 className="mt-3 font-display text-base font-bold text-[#0B1F3A] dark:text-white">
                  {val.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* School Info Table & Facilities */}
      <section className="bg-white py-16 dark:bg-[#061224]">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <h2 className="mb-5 font-display text-2xl font-bold text-[#0B1F3A] dark:text-white">
              {t.about.infoTableTitle}
            </h2>
            <div className="overflow-hidden rounded-3xl border border-slate-200 dark:border-white/10">
              <table className="w-full text-left text-sm">
                <tbody className="divide-y divide-slate-200 dark:divide-white/10">
                  {infoRows.map((row) => (
                    <tr key={row.label} className="bg-white dark:bg-[#0B1F3A]">
                      <th className="w-44 bg-[#F1F5F9] px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-[#0B1F3A] dark:bg-[#142D4E] dark:text-[#E8CC6B]">
                        {row.label}
                      </th>
                      <td className="px-5 py-3.5 text-sm text-slate-700 dark:text-slate-200">
                        {row.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-5">
            <h2 className="mb-5 font-display text-2xl font-bold text-[#0B1F3A] dark:text-white">
              {t.about.facilitiesTitle}
            </h2>
            <div className="space-y-3">
              {schoolInfo.facilitiesList.map((fac, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-[#F1F5F9]/70 p-4 dark:border-white/10 dark:bg-[#0B1F3A]"
                >
                  <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0F766E] dark:text-[#D4AF37]" />
                  <div>
                    <h3 className="font-display text-sm font-bold text-[#0B1F3A] dark:text-white">
                      {pick(fac.name)}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                      {pick(fac.status)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
