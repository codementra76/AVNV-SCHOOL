import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { schoolConfig } from '../config/schoolConfig';
import { useApp } from '../context/AppContext';
import { assetUrl } from '../utils/assets';
import { MagneticButton } from './MagneticButton';

export const HeroSection: React.FC = () => {
  const { t } = useApp();

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const staticPhoto = schoolConfig.identity.heroBackgroundImageUrl;

  return (
    <section
      id="home"
      className="relative flex min-h-[78vh] items-center overflow-hidden bg-gradient-to-br from-[#0B1F3A] via-[#142D4E] to-[#0B1F3A] pt-24 pb-14 text-white sm:min-h-[85vh] sm:pt-28 sm:pb-20"
    >
      {/* Optional single static authentic campus photograph (if configured) */}
      {staticPhoto ? (
        <div className="absolute inset-0">
          <img
            src={staticPhoto.startsWith('http') ? staticPhoto : assetUrl(staticPhoto)}
            alt={schoolConfig.identity.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0B1F3A]/82" />
        </div>
      ) : (
        /* Subtle non-animated architectural navy-and-gold static accent */
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.12)_0%,transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(20,45,78,0.85)_0%,transparent_60%)]"
        />
      )}

      {/* Main Centered Editorial Container */}
      <div className="relative z-10 mx-auto w-full max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        {/* Clean Introductory Label */}
        <p className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#0B1F3A]/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#E8CC6B]">
          {t.hero.welcomeLabel}
        </p>

        {/* Balanced Main Heading */}
        <h1 className="mt-6 font-display text-3xl font-bold leading-[1.2] tracking-tight sm:text-5xl lg:text-[3.25rem]">
          <span className="block text-white">{t.hero.headingLine1}</span>
          <span className="mt-1.5 block text-[#D4AF37]">{t.hero.headingLine2}</span>
        </h1>

        {/* Subtle Static Gold Divider */}
        <div className="mx-auto mt-6 h-0.5 w-16 rounded-full bg-[#D4AF37]/75" />

        {/* School Description */}
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
          {t.hero.subheading}
        </p>

        {/* Two Professional CTA Buttons */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <MagneticButton
            type="button"
            onClick={() => scrollToSection('about')}
            className="group inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-7 py-3.5 text-sm font-bold text-[#0B1F3A] shadow-gold transition hover:bg-[#E8CC6B] focus:outline-none focus:ring-2 focus:ring-[#E8CC6B]"
          >
            <span>{t.hero.ctaExplore}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </MagneticButton>

          <MagneticButton
            type="button"
            onClick={() => scrollToSection('projects')}
            className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-[#D4AF37] hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
          >
            <span>{t.hero.ctaInnovations}</span>
          </MagneticButton>
        </div>

        {/* Location Indicator */}
        <div className="mt-10 inline-flex items-center gap-2 text-xs font-medium tracking-wide text-slate-300 sm:text-sm">
          <MapPin className="h-4 w-4 shrink-0 text-[#D4AF37]" />
          <span>{t.hero.locationIndicator}</span>
        </div>
      </div>
    </section>
  );
};
