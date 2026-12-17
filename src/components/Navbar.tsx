import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Languages, Menu, Moon, Sun, X } from 'lucide-react';
import { schoolConfig } from '../config/schoolConfig';
import { useApp } from '../context/AppContext';
import { SchoolEmblem } from './SchoolEmblem';

const SECTION_IDS = [
  'home',
  'about',
  'academics',
  'it-vocational',
  'faculty',
  'projects',
  'achievements',
  'gallery',
  'contact',
] as const;

export const Navbar: React.FC = () => {
  const { language, toggleLanguage, theme, toggleTheme, t } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  const navLinks = [
    { id: 'home', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'academics', label: t.nav.academics },
    { id: 'it-vocational', label: t.nav.itVocational },
    { id: 'faculty', label: t.nav.faculty },
    { id: 'projects', label: t.nav.projects },
    { id: 'achievements', label: t.nav.achievements },
    { id: 'gallery', label: t.nav.gallery },
    { id: 'contact', label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      const offsets = SECTION_IDS.map((id) => {
        const el = document.getElementById(id);
        if (!el) return { id, top: Infinity };
        const rect = el.getBoundingClientRect();
        return { id, top: Math.abs(rect.top - 110) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0] && offsets[0].top < 600) {
        setActiveId(offsets[0].id);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-slate-200/70 bg-white/95 py-2.5 shadow-sm backdrop-blur-lg dark:border-white/10 dark:bg-[#0B1F3A]/95'
          : 'border-b border-white/10 bg-[#0B1F3A]/90 py-3.5 backdrop-blur-md'
      }`}
    >
      {/* Top Scroll Progress Indicator */}
      <motion.div
        className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-[#D4AF37] via-[#E8CC6B] to-[#D4AF37]"
        style={{ scaleX }}
      />

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6 lg:px-8">
        {/* School Logo & Full Name (never truncated) */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex shrink-0 items-center gap-2 focus:outline-none sm:gap-2.5"
        >
          <SchoolEmblem className="h-8 w-8 shrink-0 transition-transform duration-300 group-hover:scale-105 sm:h-10 sm:w-10" />
          <div className="leading-tight">
            <span
              className={`block whitespace-nowrap font-display text-[13px] font-bold tracking-tight sm:text-[15px] ${
                scrolled ? 'text-[#0B1F3A] dark:text-white' : 'text-white'
              }`}
            >
              {schoolConfig.identity.name}
            </span>
            <span
              className={`block whitespace-nowrap text-[10px] font-medium sm:text-[11px] ${
                scrolled ? 'text-[#0D9488] dark:text-[#D4AF37]' : 'text-[#E8CC6B]'
              }`}
            >
              {schoolConfig.identity.shortName}
            </span>
          </div>
        </a>

        {/* Desktop Nav Links (single-line, balanced spacing) */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 xl:flex">
          {navLinks.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[13px] font-medium transition-colors ${
                  scrolled
                    ? isActive
                      ? 'text-[#0B1F3A] dark:text-[#E8CC6B]'
                      : 'text-slate-600 hover:text-[#0B1F3A] dark:text-slate-300 dark:hover:text-white'
                    : isActive
                      ? 'text-[#E8CC6B]'
                      : 'text-slate-100/90 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-[#D4AF37]"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* Language Switcher */}
          <button
            type="button"
            onClick={toggleLanguage}
            title="Switch between English and Telugu"
            aria-label="Switch language between English and Telugu"
            className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-semibold transition sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-xs ${
              scrolled
                ? 'border-slate-200 bg-slate-100/80 text-[#0B1F3A] hover:border-[#D4AF37] dark:border-white/15 dark:bg-white/5 dark:text-white'
                : 'border-white/25 bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            <Languages className="h-3.5 w-3.5 text-[#D4AF37]" />
            <span>{language === 'en' ? 'తెలుగు' : 'English'}</span>
          </button>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition ${
              scrolled
                ? 'border-slate-200 bg-slate-100/80 text-[#0B1F3A] hover:border-[#D4AF37] dark:border-white/15 dark:bg-white/5 dark:text-[#E8CC6B]'
                : 'border-white/25 bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>

          {/* Mobile / Tablet Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border xl:hidden ${
              scrolled
                ? 'border-slate-200 text-[#0B1F3A] dark:border-white/15 dark:text-white'
                : 'border-white/25 bg-white/10 text-white'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-slate-200/70 bg-white/95 backdrop-blur-xl dark:border-white/10 dark:bg-[#061224]/95 xl:hidden"
          >
            <div className="mx-auto grid max-w-7xl grid-cols-2 gap-1.5 px-4 py-4 sm:grid-cols-3">
              {navLinks.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                    activeId === item.id
                      ? 'bg-[#0B1F3A] text-[#E8CC6B] dark:bg-[#D4AF37] dark:text-[#061224]'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#notices"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('notices');
                }}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/5"
              >
                {t.nav.notices}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
