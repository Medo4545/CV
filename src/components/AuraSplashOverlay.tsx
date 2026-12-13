import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { Language } from '../types/handoff';
import { AuraArchSvg, CvBrandMark } from './CvBrandMark';

interface AuraSplashOverlayProps {
  visible: boolean;
  lang: Language;
  dark?: boolean;
  appName: string;
  companyName: string;
  sloganEn: string;
  sloganAr: string;
  onComplete: () => void;
}

/**
 * 3.5s Cinematic Intro (NO skip button):
 * - 0.0s–1.8s: Light minimal (#FAFAFA) canvas + soft radial glow.
 *   Inline Aura Arch SVG draws via stroke-dashoffset (#0075EB),
 *   dark dot (#1D1D1F) pops in with spring, gentle glow pulse,
 *   then "built with AURA" fades in (#515154, wide tracking).
 * - 1.8s–3.5s: Screen expands from an Arch clip-path portal into a radiant Mint-Pearl CV reveal
 *   (or obsidian when dark mode is enabled), displaying CV's wordmark & emblem before entering the app.
 */
export const AuraSplashOverlay: React.FC<AuraSplashOverlayProps> = ({
  visible,
  lang,
  dark = false,
  appName,
  companyName,
  sloganEn,
  sloganAr,
  onComplete,
}) => {
  const [phase, setPhase] = useState<'aura' | 'morph'>('aura');
  const shouldReduceMotion = useReducedMotion();
  const isAr = lang === 'ar';

  useEffect(() => {
    if (!visible) return;
    setPhase('aura');

    if (shouldReduceMotion) {
      const t = window.setTimeout(() => onComplete(), 1100);
      return () => window.clearTimeout(t);
    }

    const tMorph = window.setTimeout(() => setPhase('morph'), 1800);
    return () => window.clearTimeout(tMorph);
  }, [visible, shouldReduceMotion, onComplete]);

  useEffect(() => {
    if (!visible || shouldReduceMotion || phase !== 'morph') return;
    const tDone = window.setTimeout(() => onComplete(), 1700);
    return () => window.clearTimeout(tDone);
  }, [visible, phase, shouldReduceMotion, onComplete]);

  const stage2Bg = dark ? 'bg-[#06070B]' : 'bg-[#F0FAF7]';

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={isAr ? 'شاشة إطلاق التطبيق' : 'App launch splash'}
          data-testid="aura-splash-overlay"
          data-splash-phase={phase}
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className={`fixed inset-0 z-50 select-none overflow-hidden ${
            phase === 'morph' ? stage2Bg : 'bg-[#FAFAFA]'
          }`}
          data-fallback-video="/assets/aistudio/aura-logo-mark-only-ribbon-light_caf897c8.webm"
        >
          {/* Reduced Motion Fast Crossfade */}
          {shouldReduceMotion ? (
            <div className="w-full h-full flex flex-col items-center justify-center bg-[#FAFAFA] px-6 text-center gap-5">
              <AuraArchSvg className="w-24 h-24" animated={false} />
              <div
                dir="ltr"
                className="text-xs font-medium tracking-[0.28em] uppercase text-[#515154]"
              >
                built with <strong className="text-[#1D1D1F]">{companyName}</strong>
              </div>
              <div
                dir="ltr"
                className="text-3xl font-bold tracking-tight text-[#1D1D1F]"
              >
                {appName}
              </div>
            </div>
          ) : (
            <>
              {/* STAGE 1: Light Minimal #FAFAFA Aura Arch Self-Draw */}
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#FAFAFA] px-6">
                {/* Soft Aura #0075EB radial glow */}
                <motion.div
                  aria-hidden="true"
                  initial={{ scale: 0.72, opacity: 0 }}
                  animate={{
                    scale: [0.78, 1.08, 1],
                    opacity: [0, 0.9, 0.65],
                  }}
                  transition={{ delay: 0.72, duration: 1.2, ease: 'easeOut' }}
                  className="pointer-events-none absolute w-[360px] h-[360px] rounded-full bg-[radial-gradient(circle,rgba(0,117,235,0.16)_0%,rgba(0,117,235,0.04)_48%,transparent_72%)]"
                />

                <div className="relative z-10 flex flex-col items-center">
                  {/* Inline SVG Aura Arch with stroke-dashoffset + spring dot */}
                  <motion.div
                    initial={{ scale: 0.96 }}
                    animate={{ scale: phase === 'morph' ? 1.15 : 1 }}
                    transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <AuraArchSvg className="w-28 h-28 sm:w-32 sm:h-32" animated />
                  </motion.div>

                  {/* "built with AURA" fade-in under arch */}
                  <motion.div
                    dir="ltr"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.98, duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-6 text-[11px] sm:text-xs font-medium tracking-[0.3em] uppercase text-[#515154]"
                  >
                    built with{' '}
                    <span className="font-bold text-[#1D1D1F] tracking-[0.28em]">
                      {companyName}
                    </span>
                  </motion.div>
                </div>
              </div>

              {/* STAGE 2: Expanding Portal Reveal into Luminous Daylight CV (or Dark when dark mode on) */}
              {phase === 'morph' && (
                <motion.div
                  initial={{ clipPath: 'circle(4% at 50% 46%)' }}
                  animate={{ clipPath: 'circle(145% at 50% 46%)' }}
                  transition={{ duration: 0.68, ease: [0.16, 1, 0.3, 1] }}
                  className={`absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center ${stage2Bg}`}
                >
                  {/* Mint + Sky/Iris soft ambient aura */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 ${
                      dark
                        ? 'bg-[radial-gradient(circle_at_50%_46%,rgba(0,229,176,0.16),rgba(124,58,237,0.09)_38%,transparent_70%)]'
                        : 'bg-[radial-gradient(circle_at_50%_44%,rgba(16,185,129,0.22),rgba(56,189,248,0.14)_36%,rgba(244,247,251,0.9)_74%)]'
                    }`}
                  />

                  <motion.div
                    initial={{ opacity: 0, scale: 0.86, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ delay: 0.14, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="relative z-10 flex flex-col items-center gap-5"
                  >
                    <div className="relative">
                      <div
                        aria-hidden="true"
                        className={`absolute -inset-6 rounded-full ${
                          dark
                            ? 'bg-[radial-gradient(circle,rgba(0,229,176,0.22),transparent_70%)]'
                            : 'bg-[radial-gradient(circle,rgba(16,185,129,0.25),transparent_70%)]'
                        }`}
                      />
                      <CvBrandMark
                        size={108}
                        forceDark={dark}
                        className="relative drop-shadow-xl"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <div
                        dir="ltr"
                        className={`font-display text-5xl sm:text-6xl font-extrabold tracking-tight ${
                          dark ? 'text-white' : 'text-slate-900'
                        }`}
                      >
                        {appName}
                      </div>
                      <p
                        dir="ltr"
                        className={`text-sm sm:text-base font-semibold tracking-[0.16em] uppercase ${
                          dark ? 'text-[#00E5B0]' : 'text-emerald-700'
                        }`}
                      >
                        {sloganEn}
                      </p>
                      {isAr && sloganAr && (
                        <p className={`text-sm pt-0.5 ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
                          {sloganAr}
                        </p>
                      )}
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
