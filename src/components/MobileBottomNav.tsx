import React from 'react';
import { motion } from 'motion/react';
import { Clock, Sliders, SlidersHorizontal } from 'lucide-react';
import { getTranslations, type LanguageCode } from '../i18n/translations';
import type { ActiveTab } from './TopBar';
import type { CurrencyCode } from '../types/quote';
import { formatMoneyCompact } from '../utils/pricing';

interface MobileBottomNavProps {
  activeTab: ActiveTab;
  mobilePane: 'builder' | 'ticket';
  totalAmount: number;
  currency: CurrencyCode;
  historyCount: number;
  lang: LanguageCode;
  onNavigate: (tab: ActiveTab, pane?: 'builder' | 'ticket') => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeTab,
  mobilePane,
  totalAmount,
  currency,
  historyCount,
  lang,
  onNavigate,
}) => {
  const t = getTranslations(lang);
  const activeKey =
    activeTab === 'calculator'
      ? mobilePane === 'builder'
        ? 'builder'
        : 'ticket'
      : activeTab;

  return (
    <nav
      aria-label="Navegación móvil"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#080B10]/95 backdrop-blur-lg border-t border-white/[0.07] px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
    >
      <div className="max-w-[540px] mx-auto grid grid-cols-4 gap-1">
        {/* 1. Build Flight */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.94 }}
          onClick={() => onNavigate('calculator', 'builder')}
          className={`relative flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl transition-colors cursor-pointer ${
            activeKey === 'builder' ? 'text-sky-300' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          {activeKey === 'builder' && (
            <motion.span
              layoutId="mobile-bottom-active"
              transition={{ type: 'spring', stiffness: 460, damping: 34 }}
              className="absolute inset-0 bg-sky-500/14 border border-sky-400/35 rounded-xl"
            />
          )}
          <SlidersHorizontal className="w-[18px] h-[18px] relative z-10" />
          <span className="text-[11px] font-medium relative z-10 whitespace-nowrap">
            {t.nav.mobileBuild}
          </span>
        </motion.button>

        {/* 2. Ticket con Total en Vivo */}
        <button
          type="button"
          onClick={() => onNavigate('calculator', 'ticket')}
          className={`relative flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl transition-colors cursor-pointer ${
            activeKey === 'ticket' ? 'text-emerald-300' : 'text-slate-300 hover:text-slate-100'
          }`}
        >
          {activeKey === 'ticket' && (
            <motion.span
              layoutId="mobile-bottom-active"
              transition={{ type: 'spring', stiffness: 460, damping: 34 }}
              className="absolute inset-0 bg-emerald-500/14 border border-emerald-400/35 rounded-xl"
            />
          )}
          <motion.span
            key={totalAmount}
            initial={{ scale: 0.92, opacity: 0.7 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.16 }}
            className="font-mono text-[12px] font-bold text-emerald-400 tabular-nums leading-[18px] relative z-10 whitespace-nowrap max-w-full px-1 truncate"
          >
            {formatMoneyCompact(totalAmount, currency)}
          </motion.span>
          <span className="text-[11px] font-medium relative z-10 whitespace-nowrap">
            {t.nav.mobileTicket}
          </span>
        </button>

        {/* 3. Tariffs */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.94 }}
          onClick={() => onNavigate('tariffs')}
          className={`relative flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl transition-colors cursor-pointer ${
            activeKey === 'tariffs' ? 'text-sky-300' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          {activeKey === 'tariffs' && (
            <motion.span
              layoutId="mobile-bottom-active"
              transition={{ type: 'spring', stiffness: 460, damping: 34 }}
              className="absolute inset-0 bg-sky-500/14 border border-sky-400/35 rounded-xl"
            />
          )}
          <Sliders className="w-[18px] h-[18px] relative z-10" />
          <span className="text-[11px] font-medium relative z-10 whitespace-nowrap">
            {t.nav.mobileRates}
          </span>
        </motion.button>

        {/* 4. History */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.94 }}
          onClick={() => onNavigate('history')}
          className={`relative flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl transition-colors cursor-pointer ${
            activeKey === 'history' ? 'text-sky-300' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          {activeKey === 'history' && (
            <motion.span
              layoutId="mobile-bottom-active"
              transition={{ type: 'spring', stiffness: 460, damping: 34 }}
              className="absolute inset-0 bg-sky-500/14 border border-sky-400/35 rounded-xl"
            />
          )}
          <Clock className="w-[18px] h-[18px] relative z-10" />
          <span className="text-[11px] font-medium relative z-10 whitespace-nowrap">
            {historyCount > 0
              ? `${t.nav.mobileArchive} (${historyCount})`
              : t.nav.mobileArchive}
          </span>
        </motion.button>
      </div>
    </nav>
  );
};
