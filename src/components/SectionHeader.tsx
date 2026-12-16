import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
}) => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? {} : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`${align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl text-left'} mb-12`}
    >
      <span
        className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] ${
          light
            ? 'border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#E8CC6B]'
            : 'border-[#0B1F3A]/15 bg-[#0B1F3A]/5 text-[#0D9488] dark:border-[#D4AF37]/30 dark:bg-[#D4AF37]/10 dark:text-[#E8CC6B]'
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
        {eyebrow}
      </span>

      <h2
        className={`mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl ${
          light ? 'text-white' : 'text-[#0B1F3A] dark:text-white'
        }`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-3.5 text-base leading-relaxed sm:text-lg ${
            light ? 'text-slate-300' : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};
