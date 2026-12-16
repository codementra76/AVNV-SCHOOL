import React from 'react';

interface SchoolEmblemProps {
  className?: string;
}

/**
 * Temporary educational crest emblem combining heritage Indian arch geometry,
 * an open book of learning, and subtle IT circuit nodes.
 */
export const SchoolEmblem: React.FC<SchoolEmblemProps> = ({ className = 'w-10 h-10' }) => {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="A.V.N (V) M.C.H. School Emblem"
    >
      <defs>
        <linearGradient id="crestGold" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E8CC6B" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#B59024" />
        </linearGradient>
      </defs>
      {/* Shield Base */}
      <path
        d="M32 4L54 14V31C54 45.2 44.6 55.8 32 60C19.4 55.8 10 45.2 10 31V14L32 4Z"
        fill="#0B1F3A"
        stroke="url(#crestGold)"
        strokeWidth="2.4"
      />
      {/* Inner Temple-Inspired Arch */}
      <path
        d="M32 10L48 17.5V30.5C48 41.2 41 49.5 32 53C23 49.5 16 41.2 16 30.5V17.5L32 10Z"
        fill="#132E53"
        stroke="#D4AF37"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      {/* Knowledge Flame / Sun Ray */}
      <circle cx="32" cy="21" r="4" fill="#D4AF37" />
      <path d="M32 13V15.5M25.5 16L27 17.8M38.5 16L37 17.8" stroke="#E8CC6B" strokeWidth="1.6" strokeLinecap="round" />
      {/* Open Book */}
      <path
        d="M21 29.5C24.8 27 28.8 27.3 32 29.8C35.2 27.3 39.2 27 43 29.5V41.5C39.2 39.3 35.2 39.5 32 42C28.8 39.5 24.8 39.3 21 41.5V29.5Z"
        fill="#FFFFFF"
        fillOpacity="0.95"
      />
      <path d="M32 29.8V42" stroke="#0B1F3A" strokeWidth="1.4" />
      {/* IT Vocational Circuit Accent */}
      <path d="M24 45.5H40" stroke="#0D9488" strokeWidth="2" strokeLinecap="round" />
      <circle cx="24" cy="45.5" r="1.8" fill="#14B8A6" />
      <circle cx="40" cy="45.5" r="1.8" fill="#14B8A6" />
    </svg>
  );
};
