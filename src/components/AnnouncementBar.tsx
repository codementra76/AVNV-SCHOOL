import React, { useState } from 'react';
import { BellRing, Pause, Play } from 'lucide-react';
import { announcementsData } from '../data/schoolData';
import { useApp } from '../context/AppContext';

export const AnnouncementBar: React.FC = () => {
  const { pick, t } = useApp();
  const [paused, setPaused] = useState(false);

  const items = [...announcementsData, ...announcementsData];

  return (
    <section
      id="announcements"
      aria-label={t.announcements.label}
      className="relative border-y border-[#D4AF37]/25 bg-[#0B1F3A] text-white"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:gap-4 sm:px-6 lg:px-8">
        {/* Left Label */}
        <div className="flex shrink-0 flex-wrap items-center gap-2 sm:gap-3">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#D4AF37]/20 text-[#E8CC6B]">
              <BellRing className="h-4 w-4" />
            </span>
            <span className="font-display text-xs font-bold uppercase tracking-wider text-[#E8CC6B]">
              {t.announcements.label}
            </span>
            <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] font-medium text-slate-300">
              {t.announcements.demoTag}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? t.announcements.resume : t.announcements.pause}
            className="inline-flex items-center gap-1 rounded-full border border-white/20 px-2.5 py-1 text-[11px] font-medium text-slate-200 transition hover:border-[#D4AF37] hover:text-white sm:hidden"
          >
            {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
            <span>{paused ? t.announcements.resume : t.announcements.pause}</span>
          </button>
        </div>

        {/* Scrolling Ticker */}
        <div
          className="relative flex-1 overflow-hidden"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className={`animate-marquee items-center gap-8 ${paused ? 'paused' : ''}`}>
            {items.map((item, idx) => (
              <a
                key={`${item.id}-${idx}`}
                href="#notices"
                className="inline-flex items-center gap-2.5 whitespace-nowrap text-sm text-slate-100 transition hover:text-[#E8CC6B]"
              >
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                    item.isDemo
                      ? 'bg-[#D4AF37]/20 text-[#E8CC6B]'
                      : 'bg-[#0D9488]/30 text-[#5EEAD4]'
                  }`}
                >
                  {pick(item.category)}
                </span>
                <span>{pick(item.text)}</span>
                <span className="text-[#D4AF37]/50">•</span>
              </a>
            ))}
          </div>
        </div>

        {/* Desktop Pause Button */}
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? t.announcements.resume : t.announcements.pause}
          className="hidden shrink-0 items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200 transition hover:border-[#D4AF37] hover:text-white sm:inline-flex"
        >
          {paused ? <Play className="h-3.5 w-3.5 text-[#D4AF37]" /> : <Pause className="h-3.5 w-3.5 text-[#D4AF37]" />}
          <span>{paused ? t.announcements.resume : t.announcements.pause}</span>
        </button>
      </div>
    </section>
  );
};
