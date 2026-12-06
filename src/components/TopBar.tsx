import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Coins, Languages, Plus, Settings2 } from 'lucide-react';
import {
  LANGUAGES,
  getTranslations,
  type LanguageCode,
} from '../i18n/translations';
import type { CurrencyCode } from '../types/quote';
import { CURRENCY_META } from '../utils/pricing';
import { AeroCotizaLogo } from './AeroCotizaLogo';
import { EcosystemLinks } from './EcosystemLinks';

export type ActiveTab = 'calculator' | 'tariffs' | 'history';

interface TopBarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  onNewQuote: () => void;
  historyCount: number;
  currency: CurrencyCode;
  onCurrencyChange: (currency: CurrencyCode) => void;
  lang: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  onShowWelcome: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeTab,
  onSelectTab,
  onNewQuote,
  historyCount,
  currency,
  onCurrencyChange,
  lang,
  onLanguageChange,
  onShowWelcome,
}) => {
  const t = getTranslations(lang);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const settingsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!settingsOpen) return;

    const handlePointerDown = (e: MouseEvent) => {
      if (
        settingsRef.current &&
        !settingsRef.current.contains(e.target as Node)
      ) {
        setSettingsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSettingsOpen(false);
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [settingsOpen]);

  const navItems: { id: ActiveTab; label: string }[] = [
    { id: 'calculator', label: t.nav.calculator },
    { id: 'tariffs', label: t.nav.tariffs },
    {
      id: 'history',
      label: historyCount > 0 ? `${t.nav.history} (${historyCount})` : t.nav.history,
    },
  ];

  const currencies = Object.keys(CURRENCY_META) as CurrencyCode[];

  return (
    <header className="lg:sticky lg:top-0 z-30 bg-[#080B10]/90 backdrop-blur-md border-b border-white/[0.06]">
      <div className="max-w-[1360px] mx-auto px-3 sm:px-6 lg:px-8 h-14 lg:h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Zone 1: Living Brand Lockup + Ecosystem Links (Astro.Studio signature) */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={onShowWelcome}
            title={t.nav.quickGuide}
            className="flex items-center gap-1.5 sm:gap-2 text-sm sm:text-base font-display font-bold tracking-tight text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg"
          >
            <AeroCotizaLogo size="sm" />
            <span>
              Drone<span className="font-normal text-blue-400">Deal</span>
            </span>
          </button>

          <EcosystemLinks compact />
        </div>

        {/* Zone 2: Desktop inline nav links (>= lg) */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-8"
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative py-5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                  isActive
                    ? 'text-slate-50'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="topbar-underline"
                    transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                    className="absolute bottom-0 inset-x-0 h-0.5 bg-blue-400 rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Unified Settings Popover + New Quote CTA */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <div ref={settingsRef} className="relative">
            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={() => setSettingsOpen((v) => !v)}
              aria-label={t.nav.settingsLabel}
              aria-expanded={settingsOpen}
              title={t.nav.settingsLabel}
              className={`h-8 lg:h-9 px-2.5 lg:px-3 inline-flex items-center gap-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                settingsOpen
                  ? 'bg-[#172238] border-sky-400/50 text-sky-300'
                  : 'bg-[#151A23] border-white/[0.08] text-slate-300 hover:text-white hover:border-white/[0.16]'
              }`}
            >
              <Settings2 className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-wide text-slate-300">
                {lang} · {currency}
              </span>
            </motion.button>

            <AnimatePresence>
              {settingsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.97 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  role="dialog"
                  aria-label={t.nav.settingsLabel}
                  className="absolute right-0 mt-2 w-[276px] sm:w-[300px] bg-[#0F1624] border border-white/[0.1] rounded-2xl p-4 shadow-2xl z-50 space-y-4"
                >
                  <div className="flex items-center justify-between pb-2 border-b border-white/[0.07]">
                    <span className="text-xs font-display font-semibold text-slate-100">
                      {t.nav.settingsLabel}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">
                      {lang.toUpperCase()} · {currency}
                    </span>
                  </div>

                  {/* Language Section with Languages icon */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-slate-300">
                      <Languages className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                      <span>{t.nav.languageLabel}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {LANGUAGES.map((item) => {
                        const active = lang === item.code;
                        return (
                          <motion.button
                            key={item.code}
                            type="button"
                            whileTap={{ scale: 0.96 }}
                            onClick={() => onLanguageChange(item.code)}
                            className={`px-2.5 py-2 rounded-lg border text-xs font-medium flex items-center justify-between gap-1.5 transition-colors cursor-pointer ${
                              active
                                ? 'bg-sky-400/15 border-sky-400/60 text-sky-300 font-semibold'
                                : 'bg-[#0B101B] border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
                            }`}
                          >
                            <span className="truncate">{item.nativeName}</span>
                            {active ? (
                              <Check className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                            ) : (
                              <span className="font-mono text-[10px] text-slate-500">
                                {item.shortLabel}
                              </span>
                            )}
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Currency Section with Coins icon */}
                  <div className="space-y-2 pt-1 border-t border-white/[0.06]">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-slate-300 pt-2">
                      <Coins className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{t.nav.currencyLabel.replace(/[:：]\s*$/, '')}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      {currencies.map((code) => {
                        const active = currency === code;
                        return (
                          <motion.button
                            key={code}
                            type="button"
                            whileTap={{ scale: 0.95 }}
                            onClick={() => onCurrencyChange(code)}
                            className={`py-2 px-2 rounded-lg border text-xs font-mono font-medium transition-colors cursor-pointer ${
                              active
                                ? 'bg-emerald-400/15 border-emerald-400/60 text-emerald-300 font-semibold'
                                : 'bg-[#0B101B] border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
                            }`}
                          >
                            {code}
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={onNewQuote}
            aria-label={t.nav.newQuote}
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 lg:px-4 py-1.5 lg:py-2 text-xs lg:text-sm font-semibold text-slate-950 bg-sky-400 hover:bg-sky-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span className="hidden lg:inline">{t.nav.newQuote}</span>
            <span className="hidden min-[400px]:inline lg:hidden">
              {t.nav.newShort}
            </span>
          </motion.button>
        </div>
      </div>
    </header>
  );
};
