import React from 'react';
import { motion } from 'framer-motion';

/**
 * Original hand-crafted SVG Avatar for Mr. K (The Dry Texter).
 * Minimalist slate/blue tones, calm unbothered expression, tiny subtle "k" bubble & hidden heart detail.
 */
export function MrKAvatar({ className = 'w-24 h-24', showBadge = true, animate = true }) {
  return (
    <motion.div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      whileHover={animate ? { y: -3 } : undefined}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
    >
      <svg
        viewBox="0 0 160 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-sm"
        role="img"
        aria-label="Custom illustrated avatar of the Dry Texter"
      >
        <defs>
          <linearGradient id="mrk-bg" x1="16" y1="12" x2="144" y2="148" gradientUnits="userSpaceOnUse">
            <stop stopColor="#E2E8F0" />
            <stop offset="1" stopColor="#BFDBFE" />
          </linearGradient>
          <linearGradient id="mrk-hoodie" x1="40" y1="108" x2="120" y2="156" gradientUnits="userSpaceOnUse">
            <stop stopColor="#334155" />
            <stop offset="1" stopColor="#1E3A8A" />
          </linearGradient>
        </defs>

        {/* Minimal geometric portrait frame */}
        <rect x="8" y="8" width="144" height="144" rx="36" fill="url(#mrk-bg)" />
        <rect
          x="8"
          y="8"
          width="144"
          height="144"
          rx="36"
          stroke="#64748B"
          strokeOpacity="0.3"
          strokeWidth="2"
        />

        {/* Subtle minimalist grid arc */}
        <circle cx="80" cy="80" r="56" stroke="#94A3B8" strokeOpacity="0.22" strokeWidth="1.5" strokeDasharray="4 6" />

        {/* Calm hoodie / shoulders */}
        <path
          d="M30 152C32 122 50 108 80 108C110 108 128 122 130 152H30Z"
          fill="url(#mrk-hoodie)"
        />
        {/* Hoodie collar & subtle drawstring */}
        <path d="M58 112C65 123 95 123 102 112" stroke="#93C5FD" strokeWidth="3" strokeLinecap="round" />
        <path d="M68 122V139" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M92 122V135" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />

        {/* Secretly caring tiny embroidered heart pin on collar */}
        <path
          d="M101 131C101 129.2 103.3 128.5 104.4 129.9C105.5 128.5 107.8 129.2 107.8 131C107.8 133.1 104.4 135 104.4 135C104.4 135 101 133.1 101 131Z"
          fill="#60A5FA"
        />

        {/* Neck */}
        <rect x="70" y="94" width="20" height="20" rx="9" fill="#F1D5C1" />

        {/* Ears */}
        <circle cx="49" cy="76" r="7" fill="#E8C5AE" />
        <circle cx="111" cy="76" r="7" fill="#E8C5AE" />

        {/* Head */}
        <rect x="51" y="42" width="58" height="62" rx="28" fill="#F6DEC9" />

        {/* Calm tousled dark slate hair */}
        <path
          d="M47 68C46 43 60 30 82 30C104 30 114 43 113 68C110 56 101 49 90 50C79 51 70 46 61 52C54 57 50 61 47 68Z"
          fill="#1E293B"
        />
        <path d="M64 36C72 28 88 27 97 34" stroke="#334155" strokeWidth="3" strokeLinecap="round" />

        {/* Minimalist round glasses */}
        <circle cx="67" cy="74" r="10" stroke="#334155" strokeWidth="2.4" fill="#FFFFFF" fillOpacity="0.25" />
        <circle cx="93" cy="74" r="10" stroke="#334155" strokeWidth="2.4" fill="#FFFFFF" fillOpacity="0.25" />
        <path d="M77 74H83" stroke="#334155" strokeWidth="2.2" />

        {/* Unbothered half-lidded eyes */}
        <path d="M62 74H72" stroke="#0F172A" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M88 74H98" stroke="#0F172A" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="67" cy="76.5" r="2" fill="#0F172A" />
        <circle cx="93" cy="76.5" r="2" fill="#0F172A" />

        {/* Subtle relaxed eyebrows */}
        <path d="M60 61L73 62" stroke="#334155" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M87 62L100 61" stroke="#334155" strokeWidth="2.2" strokeLinecap="round" />

        {/* Calm minimal mouth (barely a faint line / secret tiny smirk) */}
        <path d="M74 90C77.5 91.2 82.5 91 86 89.2" stroke="#7C5E4E" strokeWidth="2.3" strokeLinecap="round" />

        {/* Subtle blush */}
        <ellipse cx="60" cy="84" rx="4" ry="2" fill="#93C5FD" fillOpacity="0.4" />
        <ellipse cx="100" cy="84" rx="4" ry="2" fill="#93C5FD" fillOpacity="0.4" />
      </svg>

      {showBadge && (
        <span
          className="absolute -bottom-1 -right-1 rounded-full bg-slate-800 dark:bg-slate-200 text-blue-200 dark:text-slate-900 font-mono text-xs font-bold px-2 py-0.5 shadow-md border border-slate-600/40"
          aria-hidden="true"
        >
          k
        </span>
      )}
    </motion.div>
  );
}

/**
 * Original hand-crafted SVG Avatar for Ms. Attitude (The Rude Girl).
 * Hot pink, crimson red & obsidian black energy, tilted shades, raised eyebrow, sharp smirk & hidden soft sparkle.
 */
export function MsAttitudeAvatar({ className = 'w-24 h-24', showBadge = true, animate = true }) {
  return (
    <motion.div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      whileHover={animate ? { y: -3, rotate: -1.5 } : undefined}
      transition={{ type: 'spring', stiffness: 280, damping: 18 }}
    >
      <svg
        viewBox="0 0 160 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-md"
        role="img"
        aria-label="Custom illustrated avatar of the Rude Girl"
      >
        <defs>
          <linearGradient id="msa-bg" x1="12" y1="12" x2="148" y2="148" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FF2E8B" />
            <stop offset="0.55" stopColor="#E11D48" />
            <stop offset="1" stopColor="#18181B" />
          </linearGradient>
          <linearGradient id="msa-jacket" x1="36" y1="108" x2="128" y2="154" gradientUnits="userSpaceOnUse">
            <stop stopColor="#18181B" />
            <stop offset="1" stopColor="#27272A" />
          </linearGradient>
        </defs>

        {/* Bold energetic portrait frame */}
        <rect x="8" y="8" width="144" height="144" rx="36" fill="url(#msa-bg)" />
        <rect x="8" y="8" width="144" height="144" rx="36" stroke="#09090B" strokeWidth="3" />

        {/* Dynamic comic sunburst rings */}
        <circle cx="80" cy="78" r="56" stroke="#FFE4F0" strokeOpacity="0.28" strokeWidth="2" />
        <path d="M22 38L34 44M138 34L126 42" stroke="#FFE4F0" strokeWidth="3" strokeLinecap="round" />

        {/* Hair back layer */}
        <path
          d="M42 68C39 40 58 24 81 24C104 24 121 40 118 72L116 105C116 105 103 98 80 98C57 98 44 105 44 105L42 68Z"
          fill="#09090B"
        />

        {/* High-energy leather jacket */}
        <path
          d="M28 152C31 122 48 106 80 106C112 106 129 122 132 152H28Z"
          fill="url(#msa-jacket)"
        />
        {/* Hot-pink lapels */}
        <path d="M54 110L68 134L58 142L45 120Z" fill="#FF2E8B" />
        <path d="M106 110L92 134L102 142L115 120Z" fill="#F43F5E" />

        {/* Hidden soft heart-star pin on her lapel */}
        <path
          d="M106 125C106 123 108.5 122.2 109.7 123.7C110.9 122.2 113.4 123 113.4 125C113.4 127.4 109.7 129.6 109.7 129.6C109.7 129.6 106 127.4 106 125Z"
          fill="#FFF1F2"
        />

        {/* Neck */}
        <rect x="70" y="92" width="20" height="22" rx="9" fill="#F5D0BC" />
        {/* Choker */}
        <path d="M69 102H91" stroke="#09090B" strokeWidth="4" strokeLinecap="round" />
        <circle cx="80" cy="102" r="2.6" fill="#FF2E8B" />

        {/* Statement earrings */}
        <circle cx="48" cy="84" r="4.5" stroke="#FF74B8" strokeWidth="2.5" fill="#09090B" />
        <circle cx="112" cy="84" r="4.5" stroke="#FF74B8" strokeWidth="2.5" fill="#09090B" />

        {/* Head */}
        <rect x="52" y="42" width="56" height="58" rx="26" fill="#FAD8C4" />

        {/* Sharp angled bangs */}
        <path
          d="M46 60C47 36 62 24 82 24C102 24 114 38 114 61C106 50 96 47 85 52C75 56 64 47 46 60Z"
          fill="#09090B"
        />
        {/* Hot-pink highlight streak in hair */}
        <path d="M90 31C101 35 107 45 108 55" stroke="#FF2E8B" strokeWidth="3.5" strokeLinecap="round" />

        {/* One raised sassy eyebrow */}
        <path d="M59 56L72 58" stroke="#09090B" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M87 57C91 52 97 52 102 55" stroke="#09090B" strokeWidth="2.8" strokeLinecap="round" />

        {/* Sleek tilted cat-eye sunglasses */}
        <g transform="rotate(-4 80 71)">
          <path d="M55 64H76L73 77C72 79.5 69.5 80.5 66 80.5H61C57.5 80.5 55.5 78.5 55 75L55 64Z" fill="#09090B" stroke="#FF4D9D" strokeWidth="2" />
          <path d="M84 64H105L105 75C104.5 78.5 102.5 80.5 99 80.5H94C90.5 80.5 88 79.5 87 77L84 64Z" fill="#09090B" stroke="#FF4D9D" strokeWidth="2" />
          <path d="M76 68H84" stroke="#FF4D9D" strokeWidth="2.2" />
          {/* Gloss streak */}
          <path d="M60 68L66 76" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />
          <path d="M89 68L95 76" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* Confident sarcastic smirk */}
        <path d="M72 88C78 90 85 88 90 83.5" stroke="#9F1239" strokeWidth="2.8" strokeLinecap="round" />

        {/* Subtle warm blush */}
        <ellipse cx="61" cy="83" rx="4.5" ry="2.2" fill="#FB7185" fillOpacity="0.45" />
        <ellipse cx="99" cy="83" rx="4.5" ry="2.2" fill="#FB7185" fillOpacity="0.45" />
      </svg>

      {showBadge && (
        <span
          className="absolute -bottom-1 -right-1 rounded-full bg-zinc-950 text-pink-400 font-display text-xs font-extrabold px-2 py-0.5 shadow-md border-2 border-pink-500"
          aria-hidden="true"
        >
          ?!
        </span>
      )}
    </motion.div>
  );
}

/**
 * Blended Dual Emblem where Mr. K's calm blue "k" meets Ms. Attitude's hot-pink "!".
 */
export function DuoEmblem({ className = 'w-9 h-9' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M32 2H46Q62 2 62 18V46Q62 62 46 62H32Z" fill="#ff65a3" />
      <path d="M32 2H18Q2 2 2 18V46Q2 62 18 62H32Z" fill="#233a70" />
      <path d="M11 17V46M24 26L12 36M16 33L25 46" stroke="white" strokeWidth="5" />
      <path d="M47 17V35" stroke="#161427" strokeWidth="6" strokeLinecap="round" />
      <circle cx="47" cy="44" r="3.5" fill="#161427" />
    </svg>
  );
}
