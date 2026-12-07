import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface PreloaderProps {
  onComplete: () => void;
}

const PRELOADER_DURATION_MS = 10000;

export function Preloader({ onComplete }: PreloaderProps) {
  const shouldReduceMotion = useReducedMotion();
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    document.body.classList.add('overflow-hidden');

    const startTime = performance.now();
    const interval = window.setInterval(() => {
      const elapsed = performance.now() - startTime;
      const next = Math.min(100, Math.round((elapsed / PRELOADER_DURATION_MS) * 100));
      setPercent(next);
    }, 200);

    const timer = window.setTimeout(() => {
      setPercent(100);
      onComplete();
    }, PRELOADER_DURATION_MS);

    return () => {
      document.body.classList.remove('overflow-hidden');
      window.clearInterval(interval);
      window.clearTimeout(timer);
    };
  }, [onComplete]);

  return (
    <motion.div
      role="status"
      aria-label="Loading Elixy Town, powered by Elysium"
      initial={{ opacity: 1 }}
      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.985 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 bg-gradient-to-b from-fur-ink via-fur-deep to-canopy-dark flex flex-col items-center justify-between py-12 sm:py-16 px-6 overflow-hidden select-none"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pixel-grid-bg opacity-45 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[280px] rounded-full bg-canopy/40 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[140px] rounded-full bg-lava/20 blur-2xl pointer-events-none"
      />

      {/* Top spacer to keep the character + ELIXY TOWN lockup centered visually */}
      <div aria-hidden="true" className="h-8 sm:h-10" />

      {/* Centerpiece: Settler character on left + Glowing ELIXY TOWN & 10-second line loader */}
      <motion.div
        initial={
          shouldReduceMotion
            ? { opacity: 0 }
            : { opacity: 0, scale: 1.18, y: -6 }
        }
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col sm:flex-row items-center gap-5 sm:gap-7 text-center sm:text-left"
      >
        <img
          src="/assets/settler-sprite.png"
          alt="Elixy Town settler holding a glowing lantern"
          className="w-24 sm:w-28 md:w-32 h-auto drop-shadow-[0_0_24px_rgba(242,125,22,0.42)] shrink-0 block"
        />

        <div className="flex flex-col items-center sm:items-start gap-5">
          <h1 className="font-logo text-4xl sm:text-5xl md:text-6xl tracking-tight text-on-surface elixy-title-glow">
            ELIXY TOWN
          </h1>

          <div
            role="progressbar"
            aria-label="Loading progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent}
            className="w-56 sm:w-full max-w-[340px] h-1 rounded-full bg-fur-ink/90 border border-moss/45 overflow-hidden"
          >
            <div className="preloader-line-progress w-full h-full rounded-full bg-gradient-to-r from-canopy via-moss-bright to-lava shadow-[0_0_12px_rgba(242,125,22,0.6)]" />
          </div>
        </div>
      </motion.div>

      {/* Pushed lower attribution: Powered by Elysium */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center gap-2.5 text-center pt-4"
      >
        <span className="font-logo text-[10px] sm:text-[11px] tracking-[0.26em] uppercase text-lava-soft">
          POWERED BY
        </span>

        <img
          src="/assets/aistudio/elysium-logomark-wordmark-dark_9bdf3937.png"
          alt="Elysium"
          className="w-36 sm:w-44 h-auto brightness-0 invert opacity-90 drop-shadow-[0_4px_16px_rgba(38,74,49,0.55)] block"
        />
      </motion.div>
    </motion.div>
  );
}
