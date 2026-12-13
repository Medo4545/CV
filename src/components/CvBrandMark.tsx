import React, { useId } from 'react';
import { motion } from 'motion/react';

interface CvBrandMarkProps {
  size?: number;
  className?: string;
  forceDark?: boolean;
}

/**
 * CV App Emblem — adopts the signature Aura Arch dome silhouette.
 * Light-first frosted pearl & seafoam mint tile with dark-mode CSS var adaptability.
 */
export const CvBrandMark: React.FC<CvBrandMarkProps> = ({
  size = 36,
  className = '',
  forceDark,
}) => {
  const uid = useId().replace(/:/g, '');
  const surfId = `cv-arch-surface-${uid}`;
  const rimId = `cv-arch-rim-${uid}`;
  const mintId = `cv-mint-stroke-${uid}`;

  const tileStart =
    forceDark === true
      ? '#13192B'
      : forceDark === false
        ? '#FFFFFF'
        : 'var(--cv-tile-start, #FFFFFF)';
  const tileEnd =
    forceDark === true
      ? '#070910'
      : forceDark === false
        ? '#EBFDF6'
        : 'var(--cv-tile-end, #EBFDF6)';
  const rimBottom =
    forceDark === true
      ? 'rgba(255,255,255,0.08)'
      : forceDark === false
        ? 'rgba(15,23,42,0.14)'
        : 'var(--cv-rim-bottom, rgba(15,23,42,0.14))';
  const cStroke =
    forceDark === true
      ? '#F8FAFC'
      : forceDark === false
        ? '#0F172A'
        : 'var(--cv-c-stroke, #0F172A)';
  const vStart =
    forceDark === true
      ? '#00E5B0'
      : forceDark === false
        ? '#059669'
        : 'var(--cv-v-start, #059669)';
  const vEnd =
    forceDark === true
      ? '#38BDF8'
      : forceDark === false
        ? '#0284C7'
        : 'var(--cv-v-end, #0284C7)';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient
          id={surfId}
          x1="10"
          y1="4"
          x2="54"
          y2="60"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor={tileStart} />
          <stop offset="100%" stopColor={tileEnd} />
        </linearGradient>
        <linearGradient
          id={rimId}
          x1="32"
          y1="2"
          x2="32"
          y2="62"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#10B981" stopOpacity="0.55" />
          <stop offset="55%" stopColor="#38BDF8" stopOpacity="0.32" />
          <stop offset="100%" stopColor={rimBottom} />
        </linearGradient>
        <linearGradient
          id={mintId}
          x1="34"
          y1="22"
          x2="49"
          y2="46"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor={vStart} />
          <stop offset="100%" stopColor={vEnd} />
        </linearGradient>
      </defs>

      {/* Signature Arch silhouette tile */}
      <path
        d="M4 34C4 14.5 16.5 4 32 4C47.5 4 60 14.5 60 34V47C60 54.7 53.7 60 46 60H18C10.3 60 4 54.7 4 47V34Z"
        fill={`url(#${surfId})`}
        stroke={`url(#${rimId})`}
        strokeWidth="1.6"
      />

      {/* C letterform */}
      <path
        d="M27.4 27.6C25.8 25.9 23.7 25 21.3 25C16.4 25 12.6 29.1 12.6 35.8C12.6 42.5 16.4 46.6 21.3 46.6C23.8 46.6 25.9 45.7 27.5 44"
        stroke={cStroke}
        strokeWidth="4.3"
        strokeLinecap="round"
      />

      {/* V letterform */}
      <path
        d="M34.2 25.6L41.8 46L49.4 25.6"
        stroke={`url(#${mintId})`}
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Arch crown spark */}
      <circle cx="41.8" cy="17.2" r="2.4" fill="#10B981" />
    </svg>
  );
};

interface AuraArchSvgProps {
  className?: string;
  animated?: boolean;
  darkInk?: boolean;
}

/**
 * Exact inline SVG recreation of the Aura Arch mark:
 * #0075EB outline with optional stroke-dashoffset self-draw + #1D1D1F spring dot.
 */
export const AuraArchSvg: React.FC<AuraArchSvgProps> = ({
  className = 'w-28 h-28',
  animated = false,
  darkInk = false,
}) => {
  const archPath =
    'M 19 68 C 19 46 28 16 44 16 C 60 16 69 46 69 68 C 69 74 62.6 76.4 57.6 70.8 L 46.8 58.6 C 45.3 56.9 42.7 56.9 41.2 58.6 L 30.4 70.8 C 25.4 76.4 19 74 19 68 Z';
  const dotFill = darkInk ? '#F8FAFC' : '#1D1D1F';

  if (!animated) {
    return (
      <svg
        viewBox="0 0 88 88"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={className}
      >
        <path
          d={archPath}
          stroke="#0075EB"
          strokeWidth="6.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="44" cy="38.5" r="4.8" fill={dotFill} />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 88 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <motion.path
        d={archPath}
        stroke="#0075EB"
        strokeWidth="6.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="240"
        initial={{ strokeDashoffset: 240, opacity: 0.3 }}
        animate={{ strokeDashoffset: 0, opacity: 1 }}
        transition={{ duration: 0.92, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.circle
        cx="44"
        cy="38.5"
        r="4.8"
        fill={dotFill}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          delay: 0.72,
          type: 'spring',
          stiffness: 460,
          damping: 20,
        }}
        style={{ transformOrigin: '44px 38.5px' }}
      />
    </svg>
  );
};

export const AuraRibbonFallbackSvg: React.FC<{ className?: string }> = ({
  className = '',
}) => <AuraArchSvg className={className} animated={false} />;

interface BuiltWithAuraCreditProps {
  companyName?: string;
  size?: 'hero' | 'footer';
  forceDark?: boolean;
}

export const BuiltWithAuraCredit: React.FC<BuiltWithAuraCreditProps> = ({
  companyName = 'AURA',
  size = 'footer',
  forceDark,
}) => {
  const isHero = size === 'hero';
  const mutedText =
    forceDark === true
      ? 'text-slate-400'
      : forceDark === false
        ? 'text-[#515154]'
        : 'text-[#515154] dark:text-slate-400';
  const strongText =
    forceDark === true
      ? 'text-white'
      : forceDark === false
        ? 'text-[#1D1D1F]'
        : 'text-[#1D1D1F] dark:text-slate-100';

  return (
    <span
      dir="ltr"
      className={`inline-flex items-center gap-2 font-medium select-none ${
        isHero ? 'text-xs sm:text-sm tracking-[0.28em]' : 'text-[11px] tracking-[0.2em]'
      } ${mutedText}`}
    >
      <AuraArchSvg
        className={isHero ? 'w-5 h-5' : 'w-4 h-4'}
        darkInk={forceDark === true}
      />
      <span className="uppercase">built with</span>
      <strong className={`font-bold tracking-[0.24em] uppercase ${strongText}`}>
        {companyName}
      </strong>
    </span>
  );
};

/**
 * Signature Aura Arch divider connecting sections quietly.
 */
export const ArchDivider: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <div
    aria-hidden="true"
    className={`flex items-center gap-4 py-1 opacity-60 ${className}`}
  >
    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-300 dark:via-white/10 to-slate-300/70 dark:to-white/10" />
    <svg
      width="22"
      height="16"
      viewBox="0 0 22 16"
      fill="none"
      className="text-emerald-600/70 dark:text-[#00E5B0]/60 shrink-0"
    >
      <path
        d="M3 14C3 7.8 6.8 2.5 11 2.5C15.2 2.5 19 7.8 19 14"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="11" cy="8.2" r="1.4" fill="currentColor" />
    </svg>
    <div className="h-px flex-1 bg-gradient-to-l from-transparent via-slate-300 dark:via-white/10 to-slate-300/70 dark:to-white/10" />
  </div>
);

/**
 * Arch-shaped custom inline SVG empty state illustration.
 */
export const ArchEmptyIllustration: React.FC<{ className?: string }> = ({
  className = 'w-24 h-24',
}) => (
  <svg
    viewBox="0 0 96 96"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M20 76C20 46 32 18 48 18C64 18 76 46 76 76"
      stroke="currentColor"
      strokeOpacity="0.22"
      strokeWidth="2.5"
      strokeDasharray="5 5"
      strokeLinecap="round"
    />
    <path
      d="M30 76C30 53 38 30 48 30C58 30 66 53 66 76"
      stroke="#00E5B0"
      strokeOpacity="0.65"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <circle cx="48" cy="49" r="5" fill="#00E5B0" fillOpacity="0.3" />
    <circle cx="48" cy="49" r="2.2" fill="#00E5B0" />
  </svg>
);

/**
 * Celebratory Arch spark burst shown on copy/save completion.
 */
export const CelebrationBurst: React.FC<{ active: boolean }> = ({ active }) => {
  if (!active) return null;
  const rays = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-visible"
    >
      {rays.map((deg) => (
        <motion.span
          key={deg}
          initial={{ scale: 0, opacity: 1, x: 0, y: 0 }}
          animate={{
            scale: [0.4, 1.1, 0],
            opacity: [1, 0.9, 0],
            x: Math.cos((deg * Math.PI) / 180) * 26,
            y: Math.sin((deg * Math.PI) / 180) * 26,
          }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="absolute w-1.5 h-1.5 rounded-full bg-[#00E5B0]"
        />
      ))}
    </span>
  );
};
