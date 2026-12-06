import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { getTranslations, type LanguageCode } from '../i18n/translations';
import { AeroCotizaLogo } from './AeroCotizaLogo';

interface LoadingScreenProps {
  lang: LanguageCode;
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({
  lang,
  onComplete,
}) => {
  const t = getTranslations(lang);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const duration = 850;
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        frameId = requestAnimationFrame(tick);
      } else {
        window.setTimeout(onComplete, 120);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.25, ease: [0.16, 1, 0.3, 1] } }}
      className="fixed inset-0 z-50 bg-[#080B10] flex flex-col items-center justify-center px-6 select-none"
    >
      {/* Subtle atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(56,189,248,0.10),transparent_55%)]"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="relative flex flex-col items-center text-center max-w-xs w-full"
      >
        <AeroCotizaLogo size="lg" />

        <div className="mt-5 text-2xl font-display font-bold tracking-tight text-white">
          Drone<span className="font-normal text-blue-400">Deal</span>
        </div>

        <p className="mt-1.5 text-xs text-slate-400">
          {t.loading}
        </p>

        {/* Progress Bar */}
        <div className="mt-6 w-48 h-1 bg-white/[0.06] rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-sky-400 rounded-full transition-[width] duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>

        <span className="mt-2 font-mono text-[11px] text-slate-500 tabular-nums">
          {progress}%
        </span>
      </motion.div>
    </motion.div>
  );
};
