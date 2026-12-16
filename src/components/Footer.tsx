import React from 'react';
import { Accessibility, ExternalLink, MapPin, Shield } from 'lucide-react';
import { schoolConfig } from '../config/schoolConfig';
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
            <div className="flex items-center gap-3">
              <SchoolEmblem className="h-11 w-11 shrink-0" />
              <div>
                <h3 className="font-display text-base font-bold text-white">
                  {schoolConfig.identity.name}
                </h3>
                <p className="text-xs font-medium text-[#E8CC6B]">
                  {schoolConfig.identity.shortName}
                </p>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-slate-300">
              {pick(schoolConfig.identity.schoolType)} • {pick(schoolConfig.identity.specialHighlight)}.{' '}
              {pick(schoolConfig.identity.tagline)}
            </p>
            <div className="mt-4 rounded-2xl border border-[#D4AF37]/30 bg-[#061224]/60 p-3.5 text-xs">
              <p className="font-semibold text-[#E8CC6B]">
                {pick(schoolConfig.credits.projectCreditLine1)}
              </p>
              <p className="mt-1 text-slate-300">
                {pick(schoolConfig.credits.projectCreditLine2)}
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#E8CC6B]">
              {t.footer.quickLinks}
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs">
              <li><a href="#home" className="hover:text-[#E8CC6B]">{t.nav.home}</a></li>
              <li><a href="#about" className="hover:text-[#E8CC6B]">{t.nav.about}</a></li>
              <li><a href="#faculty" className="hover:text-[#E8CC6B]">{t.nav.faculty}</a></li>
              <li><a href="#achievements" className="hover:text-[#E8CC6B]">{t.nav.achievements}</a></li>
              <li><a href="#gallery" className="hover:text-[#E8CC6B]">{t.nav.gallery}</a></li>
              <li><a href="#notices" className="hover:text-[#E8CC6B]">{t.nav.notices}</a></li>
            </ul>
          </div>

          {/* Academic & IT Links */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#E8CC6B]">
              {t.footer.academicsLinks}
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs">
              <li><a href="#academics" className="hover:text-[#E8CC6B]">{t.nav.academics}</a></li>
              <li><a href="#it-vocational" className="hover:text-[#E8CC6B]">{t.nav.itVocational}</a></li>
              <li><a href="#projects" className="hover:text-[#E8CC6B]">{t.nav.projects}</a></li>
              <li><a href="#facilities" className="hover:text-[#E8CC6B]">{t.facilities.title}</a></li>
              <li><a href="#contact" className="hover:text-[#E8CC6B]">{t.nav.contact}</a></li>
            </ul>
          </div>

          {/* Address & Map */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#E8CC6B]">
              {t.footer.locationTitle}
            </h4>
            <div className="mt-4 space-y-3 text-xs text-slate-300">
              <p className="flex items-start gap-2 leading-relaxed">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>{pick(schoolConfig.location.fullAddress)}</span>
              </p>
              <p>
                <strong className="text-white">{t.contact.landmarkLabel}:</strong>{' '}
                {pick(schoolConfig.location.landmark)}
              </p>
              <p>
                <strong className="text-white">{t.contact.timingsLabel}:</strong>{' '}
                {pick(schoolConfig.location.timings)}
              </p>
              <a
                href={schoolConfig.location.googleMapsLink}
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

        {/* Privacy & Accessibility Disclosures */}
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

        {/* Bottom Editable Credits */}
        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-center text-[11px] text-slate-400 sm:flex-row sm:text-left">
          <p>
            {pick(schoolConfig.credits.studentTeam)} • {pick(schoolConfig.credits.mentorTeacher)}
          </p>
          <p>© {new Date().getFullYear()} {schoolConfig.identity.name}</p>
        </div>
      </div>
    </footer>
  );
};
