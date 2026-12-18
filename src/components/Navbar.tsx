import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Award, Languages, Menu, Moon, Sun, X } from 'lucide-react';
import { schoolInfo } from '../data/school';
import { useApp } from '../context/AppContext';
import { SchoolEmblem } from './SchoolEmblem';

export const Navbar: React.FC = () => {
  const { language, toggleLanguage, theme, toggleTheme, t } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  const navItems = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/about', label: t.nav.about },
    { to: '/academics', label: t.nav.academics },
    { to: '/it-vocational', label: t.nav.itVocational },
    { to: '/faculty', label: t.nav.faculty },
    { to: '/student-projects', label: t.nav.projects },
    { to: '/achievements', label: t.nav.achievements },
    { to: '/gallery', label: t.nav.gallery },
    { to: '/notices', label: t.nav.notices },
    { to: '/contact', label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0B1F3A]/95 text-white shadow-md backdrop-blur-lg">
      {/* Top Scroll Progress Indicator */}
      <motion.div
        className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-[#D4AF37] via-[#E8CC6B] to-[#0D9488]"
        style={{ scaleX }}
      />

      {/* Level 1: Institutional Identity + Controls */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-1.5 px-2.5 py-2.5 min-[375px]:gap-2 min-[375px]:px-3 sm:px-6 lg:px-8">
        {/* School Logo & Complete School Name (Never Truncated) */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="group flex shrink-0 items-center gap-1.5 focus:outline-none min-[375px]:gap-2.5"
        >
          <SchoolEmblem className="h-7 w-7 shrink-0 transition-transform duration-300 group-hover:scale-105 min-[375px]:h-9 min-[375px]:w-9 sm:h-10 sm:w-10" />
          <div className="leading-tight">
            <span className="block whitespace-nowrap font-display text-[11px] font-bold tracking-tight text-white min-[375px]:text-[13px] sm:text-base">
              {schoolInfo.name}
            </span>
            <span className="block whitespace-nowrap text-[9.5px] font-medium text-[#E8CC6B] min-[375px]:text-[10.5px] sm:text-xs">
              {schoolInfo.location.locality}, {schoolInfo.location.city}
            </span>
          </div>
        </Link>

        {/* Right Institutional Badges + Switchers */}
        <div className="flex shrink-0 items-center gap-1 min-[375px]:gap-1.5 sm:gap-2.5">
          {schoolInfo.pmShri.displayedOnBoard && (
            <Link
              to="/about"
              title={schoolInfo.pmShri.note[language]}
              className="hidden items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-[#142D4E] px-3 py-1 text-[11px] font-semibold text-[#E8CC6B] transition hover:border-[#D4AF37] md:inline-flex"
            >
              <Award className="h-3.5 w-3.5 text-[#D4AF37]" />
              <span>{t.nav.pmShriBadge}</span>
            </Link>
          )}

          <span className="hidden rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-slate-200 xl:inline-block">
            DISE: {schoolInfo.diseCode}
          </span>

          {/* Language Switcher */}
          <button
            type="button"
            onClick={toggleLanguage}
            title="Switch between English and Telugu"
            aria-label="Switch language between English and Telugu"
            className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-white/25 bg-white/10 px-2 py-1 text-[10px] font-semibold text-white transition hover:border-[#D4AF37] hover:bg-white/15 min-[375px]:px-2.5 min-[375px]:text-[11px] sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-xs"
          >
            <Languages className="h-3 w-3 text-[#D4AF37] min-[375px]:h-3.5 min-[375px]:w-3.5" />
            <span>{language === 'en' ? 'తెలుగు' : 'English'}</span>
          </button>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:border-[#D4AF37] hover:bg-white/15 min-[375px]:h-8 min-[375px]:w-8"
          >
            {theme === 'light' ? <Moon className="h-3.5 w-3.5 min-[375px]:h-4 min-[375px]:w-4" /> : <Sun className="h-3.5 w-3.5 text-[#E8CC6B] min-[375px]:h-4 min-[375px]:w-4" />}
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/25 bg-white/10 text-white min-[375px]:h-9 min-[375px]:w-9 lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4 min-[375px]:h-5 min-[375px]:w-5" /> : <Menu className="h-4 w-4 min-[375px]:h-5 min-[375px]:w-5" />}
          </button>
        </div>
      </div>

      {/* Level 2: Primary Desktop Navigation Bar (All 10 Routes on Single Line) */}
      <nav
        aria-label="Primary navigation"
        className="hidden border-t border-white/10 bg-[#08172C] lg:block"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-1 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-1 items-center justify-center gap-1 py-1.5">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `relative whitespace-nowrap rounded-lg px-2 py-2 text-[12.5px] font-medium transition-colors xl:px-3 xl:text-[13px] ${
                    isActive
                      ? 'text-[#E8CC6B]'
                      : 'text-slate-200 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        className="absolute inset-x-2 bottom-0.5 h-0.5 rounded-full bg-[#D4AF37]"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>
        </div>
      </nav>

      {/* Mobile & Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/10 bg-[#08172C] lg:hidden"
          >
            <div className="mx-auto max-w-7xl px-4 py-4">
              <div className="mb-3 flex flex-wrap items-center gap-2 border-b border-white/10 pb-3 text-[11px] text-slate-300">
                <span className="rounded-full border border-[#D4AF37]/40 bg-[#142D4E] px-2.5 py-0.5 font-semibold text-[#E8CC6B]">
                  {t.nav.pmShriBadge}
                </span>
                <span>DISE: {schoolInfo.diseCode}</span>
                <span>• Classes {schoolInfo.classesOffered}</span>
              </div>

              <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                        isActive
                          ? 'bg-[#D4AF37] font-bold text-[#0B1F3A]'
                          : 'text-slate-200 hover:bg-white/5 hover:text-white'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
