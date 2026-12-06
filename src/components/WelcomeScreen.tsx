import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  BatteryCharging,
  Send,
  ShieldAlert,
  ShieldCheck,
  X,
} from 'lucide-react';
import { getTranslations, type LanguageCode } from '../i18n/translations';
import { AeroCotizaLogo } from './AeroCotizaLogo';

interface WelcomeScreenProps {
  lang: LanguageCode;
  onClose: () => void;
}

const SLIDE_ICONS = [BatteryCharging, ShieldAlert, Send] as const;

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  lang,
  onClose,
}) => {
  const t = getTranslations(lang);
  const [slideIndex, setSlideIndex] = useState(0);
  const slides = t.tutorial.slides;
  const current = slides[slideIndex] ?? slides[0];
  const Icon = SLIDE_ICONS[slideIndex] ?? BatteryCharging;
  const isLast = slideIndex === slides.length - 1;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.18 } }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="tutorial-title"
      className="fixed inset-0 z-50 bg-[#080B10]/75 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 6 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-[430px] bg-[#0F141E] border border-white/[0.1] rounded-2xl p-5 sm:p-6 shadow-2xl"
      >
        {/* Top Header */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <AeroCotizaLogo size="sm" />
            <span className="text-sm font-display font-bold tracking-tight text-white">
              Drone<span className="font-normal text-blue-400">Deal</span>
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.tutorial.skip}
            className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Animated Slide Content */}
        <div className="mt-5 min-h-[136px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={slideIndex}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.16 }}
              className="space-y-2.5"
            >
              <div className="inline-flex items-center gap-2 text-xs font-mono text-sky-400">
                <Icon className="w-4 h-4" />
                <span>{t.tutorial.stepOf(slideIndex + 1, slides.length)}</span>
              </div>

              <h2
                id="tutorial-title"
                className="text-lg sm:text-xl font-display font-bold text-white leading-snug"
              >
                {current.title}
              </h2>

              <p className="text-sm text-slate-400 leading-relaxed">
                {current.desc}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Local-Only Privacy Notice (No Cloud) */}
        <div className="mt-3 p-3 rounded-xl bg-emerald-500/[0.07] border border-emerald-500/20 flex items-start gap-2.5">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          <div className="min-w-0">
            <div className="text-xs font-semibold text-emerald-300 leading-tight">
              {t.tutorial.localNoticeTitle}
            </div>
            <p className="mt-0.5 text-[11px] text-slate-300/90 leading-snug">
              {t.tutorial.localNoticeDesc}
            </p>
          </div>
        </div>

        {/* Slide Progress Indicators */}
        <div className="mt-4 flex items-center gap-1.5">
          {slides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={t.tutorial.stepOf(idx + 1, slides.length)}
              onClick={() => setSlideIndex(idx)}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                idx === slideIndex
                  ? 'w-7 bg-sky-400'
                  : 'w-2 bg-slate-700 hover:bg-slate-600'
              }`}
            />
          ))}
        </div>

        {/* Footer Controls */}
        <div className="mt-5 pt-4 border-t border-white/[0.07] flex items-center justify-between gap-3">
          {slideIndex === 0 ? (
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-2 text-xs font-medium text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
            >
              {t.tutorial.skip}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setSlideIndex((i) => Math.max(0, i - 1))}
              className="px-3 py-2 text-xs font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              {t.tutorial.back}
            </button>
          )}

          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => {
              if (isLast) {
                onClose();
              } else {
                setSlideIndex((i) => i + 1);
              }
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-slate-950 bg-sky-400 hover:bg-sky-300 rounded-xl transition-colors cursor-pointer"
          >
            {isLast ? t.tutorial.finish : t.tutorial.next}
            <ArrowRight className="w-3.5 h-3.5" />
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
};
