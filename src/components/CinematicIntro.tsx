import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { DotMatrixName } from './DotMatrixName';
import { PortraitFrame } from './PortraitFrame';

interface CinematicIntroProps {
  onComplete: () => void;
}

export function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const [phase, setPhase] = useState<'idle' | 'greeting' | 'exit'>('idle');

  const triggerEnter = useCallback(() => {
    if (phase !== 'idle') return;
    setPhase('greeting');
  }, [phase]);

  useEffect(() => {
    if (phase === 'greeting') {
      const exitTimer = window.setTimeout(() => {
        setPhase('exit');
      }, 950);
      return () => window.clearTimeout(exitTimer);
    }
    if (phase === 'exit') {
      const doneTimer = window.setTimeout(() => {
        onComplete();
      }, 520);
      return () => window.clearTimeout(doneTimer);
    }
  }, [phase, onComplete]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (phase === 'idle' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        triggerEnter();
      } else if (phase === 'greeting' && (e.key === 'Enter' || e.key === 'Escape')) {
        e.preventDefault();
        setPhase('exit');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [phase, triggerEnter]);

  const handleScreenClick = () => {
    if (phase === 'idle') {
      triggerEnter();
    } else if (phase === 'greeting') {
      setPhase('exit');
    }
  };

  return (
    <motion.div
      role="button"
      tabIndex={0}
      aria-label="Touch or click anywhere to enter Sneha R's portfolio"
      onClick={handleScreenClick}
      initial={{ opacity: 1 }}
      animate={{
        opacity: phase === 'exit' ? 0 : 1,
        y: phase === 'exit' ? -24 : 0,
      }}
      transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 bg-[#050505] text-[#FAFAFA] flex flex-col justify-between overflow-hidden cursor-pointer select-none"
    >
      {/* Film grain overlay */}
      <div className="pointer-events-none absolute inset-0 film-grain opacity-45" />

      {/* Subtle architectural corner markers */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={phase !== 'idle' ? { opacity: 0, y: -8 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pt-6 sm:pt-8 flex items-center justify-between text-xs text-zinc-400"
      >
        <span className="font-mono tracking-wider text-zinc-300">
          {PROFILE.location}
        </span>
        <span className="font-mono tracking-wider text-zinc-400 hidden sm:inline">
          Portfolio Edition
        </span>
      </motion.div>

      {/* Main split cinematic stage */}
      <div className="relative z-10 flex-1 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-4 sm:py-6 flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center">
          {/* Left column: Giant dotted SNEHA R + tagline + supporting description */}
          <motion.div
            animate={
              phase !== 'idle'
                ? { opacity: 0, y: -24, scale: 0.98 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center space-y-5 sm:space-y-7"
          >
            <div className="max-w-[680px]">
              <DotMatrixName
                text={PROFILE.displayNameUpper}
                exiting={phase !== 'idle'}
                className="w-full"
              />
            </div>

            <div className="space-y-3 sm:space-y-4 max-w-xl pt-1 sm:pt-2">
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.42, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="text-sm sm:text-base lg:text-lg font-medium tracking-[0.06em] text-zinc-100 leading-snug"
              >
                {PROFILE.introTagline}
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.58, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="text-sm sm:text-base text-zinc-400 font-light leading-relaxed max-w-lg"
              >
                {PROFILE.introSupporting}
              </motion.p>
            </div>
          </motion.div>

          {/* Right column: Dramatic monochrome portrait with smooth fade-up and blur-to-sharp reveal */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.97, filter: 'blur(12px)' }}
            animate={
              phase !== 'idle'
                ? { opacity: 0, y: -12, scale: 1.03, filter: 'blur(6px)' }
                : { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }
            }
            transition={{
              duration: phase !== 'idle' ? 0.5 : 0.95,
              delay: phase !== 'idle' ? 0 : 0.22,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="lg:col-span-5 flex items-center justify-center lg:justify-end"
          >
            <div className="w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[500px] aspect-[4/5]">
              <PortraitFrame
                variant="cinematic"
                src={PROFILE.portraitUrl}
                className="w-full h-full"
                allowUpload={false}
              />
            </div>
          </motion.div>
        </div>

        {/* Centered Greeting Reveal Overlay on Touch / Click */}
        <AnimatePresence>
          {phase === 'greeting' && (
            <motion.div
              key="greeting-overlay"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pointer-events-none"
            >
              <p className="font-serif italic text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-tight max-w-3xl">
                {PROFILE.introGreeting}
              </p>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
                className="mt-8 h-px w-28 bg-white/40 origin-left"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Interactive Prompt Bar */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={phase !== 'idle' ? { opacity: 0, y: 12 } : { opacity: 1, y: 0 }}
        transition={{
          duration: phase !== 'idle' ? 0.35 : 0.6,
          delay: phase !== 'idle' ? 0 : 0.7,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pb-6 sm:pb-9 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-5"
      >
        <div className="text-xs text-zinc-400 tracking-wide text-center sm:text-left">
          <span>Software Development</span>
          <span className="mx-2 text-zinc-600" aria-hidden="true">·</span>
          <span>AI &amp; ML</span>
          <span className="mx-2 text-zinc-600" aria-hidden="true">·</span>
          <span>IoT Systems</span>
        </div>

        <div className="inline-flex items-center gap-3 text-xs sm:text-sm tracking-[0.18em] text-zinc-100 font-medium">
          <span className="relative flex items-center justify-center w-5 h-5" aria-hidden="true">
            <span className="absolute inset-0 rounded-full border border-white/45 animate-subtle-ring" />
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
          </span>
          <span>TOUCH ANYWHERE TO ENTER</span>
          <ArrowUpRight className="w-4 h-4 text-zinc-400" aria-hidden="true" />
        </div>
      </motion.div>
    </motion.div>
  );
}
