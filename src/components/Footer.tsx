import React from 'react';
import { Link } from 'react-router-dom';
import { Accessibility, ExternalLink, MapPin, Shield } from 'lucide-react';
import { schoolInfo } from '../data/school';
import { totalStudents } from '../data/students';
import { totalStaffCount } from '../data/faculty';
import { useApp } from '../context/AppContext';
import { SchoolEmblem } from './SchoolEmblem';

export const Footer: React.FC = () => {
  const { pick, t } = useApp();

  return (
    <footer className="border-t border-[#D4AF37]/30 bg-[#0B1F3A] text-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <Link to="/" className="flex items-center gap-3">
              <SchoolEmblem className="h-11 w-11 shrink-0" />
              <div>
                <h3 className="font-display text-base font-bold text-white">
                  {schoolInfo.name}
                </h3>
                <p className="text-xs font-medium text-[#E8CC6B]">
                  {schoolInfo.alternativeName}
                </p>
              </div>
            </Link>
            <p className="mt-4 text-xs leading-relaxed text-slate-300">
              {pick(schoolInfo.schoolType)} • Classes {schoolInfo.classesOffered} • {totalStudents}{' '}
              Students • {totalStaffCount} Listed Staff Members.
            </p>
            <div className="mt-4 rounded-2xl border border-[#D4AF37]/30 bg-[#061224]/60 p-3.5 text-xs">
              <p className="font-semibold text-[#E8CC6B]">DISE Code: {schoolInfo.diseCode}</p>
              <p className="mt-1 text-slate-300">{pick(schoolInfo.tagline)}</p>
            </div>
          </div>

          {/* School Pages */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#E8CC6B]">
              {t.footer.quickLinks}
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs">
              <li><Link to="/" className="hover:text-[#E8CC6B]">{t.nav.home}</Link></li>
              <li><Link to="/about" className="hover:text-[#E8CC6B]">{t.nav.about}</Link></li>
              <li><Link to="/faculty" className="hover:text-[#E8CC6B]">{t.nav.faculty}</Link></li>
              <li><Link to="/achievements" className="hover:text-[#E8CC6B]">{t.nav.achievements}</Link></li>
              <li><Link to="/gallery" className="hover:text-[#E8CC6B]">{t.nav.gallery}</Link></li>
            </ul>
          </div>

          {/* Academics & Innovation */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#E8CC6B]">
              {t.footer.academicLinks}
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs">
              <li><Link to="/academics" className="hover:text-[#E8CC6B]">{t.nav.academics}</Link></li>
              <li><Link to="/it-vocational" className="hover:text-[#E8CC6B]">{t.nav.itVocational}</Link></li>
              <li><Link to="/student-projects" className="hover:text-[#E8CC6B]">{t.nav.projects}</Link></li>
              <li><Link to="/notices" className="hover:text-[#E8CC6B]">{t.nav.notices}</Link></li>
              <li><Link to="/contact" className="hover:text-[#E8CC6B]">{t.nav.contact}</Link></li>
            </ul>
          </div>

          {/* Location & Map */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#E8CC6B]">
              {t.footer.locationTitle}
            </h4>
            <div className="mt-4 space-y-3 text-xs text-slate-300">
              <p className="flex items-start gap-2 leading-relaxed">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>{pick(schoolInfo.location.fullAddress)}</span>
              </p>
              <p>
                <strong className="text-white">{t.contact.landmarkLabel}:</strong>{' '}
                {pick(schoolInfo.location.landmark)}
              </p>
              <p>
                <strong className="text-white">{t.about.headmasterTitle}:</strong>{' '}
                {schoolInfo.headmaster.name}
              </p>
              <a
                href={schoolInfo.location.googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#5EEAD4] hover:underline"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>{t.contact.getDirections}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Privacy & Accessibility */}
        <div className="mt-10 grid gap-4 border-t border-white/10 pt-8 md:grid-cols-2">
          <div className="flex items-start gap-3 rounded-2xl bg-white/5 p-4 text-xs">
            <Shield className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
            <div>
              <h5 className="font-semibold text-white">{t.footer.privacyTitle}</h5>
              <p className="mt-1 leading-relaxed text-slate-300">{t.footer.privacyText}</p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-2xl bg-white/5 p-4 text-xs">
            <Accessibility className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
            <div>
              <h5 className="font-semibold text-white">{t.footer.accessibilityTitle}</h5>
              <p className="mt-1 leading-relaxed text-slate-300">{t.footer.accessibilityText}</p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-center text-[11px] text-slate-400 sm:flex-row sm:text-left">
          <p>IT Vocational Student Project — AVN Digital Campus ({schoolInfo.name})</p>
          <p>© {new Date().getFullYear()} {schoolInfo.name}, {schoolInfo.location.locality}</p>
        </div>
      </div>
    </footer>
  );
};
