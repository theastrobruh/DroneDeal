import React from 'react';
import { motion } from 'motion/react';
import { RotateCcw } from 'lucide-react';
import {
  LANGUAGES,
  getTranslations,
  type LanguageCode,
} from '../i18n/translations';
import type { CurrencyCode, TariffConfig } from '../types/quote';
import { CURRENCY_META, getDefaultTariffsForCurrency } from '../utils/pricing';

interface TariffSettingsProps {
  tariffs: TariffConfig;
  lang: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  onChange: (updated: TariffConfig) => void;
  onBackToCalculator: () => void;
}

const CURRENCIES: CurrencyCode[] = ['USD', 'EUR', 'MXN', 'COP', 'ARS', 'CLP'];

const settingsContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.02,
    },
  },
};

const settingsSectionVariants = {
  hidden: { opacity: 0, y: 14, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.34,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

const TARIFF_FIELD_KEYS = [
  'ratePerBattery',
  'ratePerSiteHour',
  'batteryWearCost',
  'rawHandlingFee',
  'basicEditFee',
  'proEditFee',
  'photoUnitFee',
  'panorama360Fee',
  'ratePerKm',
  'vehicleWearPerKm',
  'airspacePermitFee',
  'spotterFee',
  'goldenHourFee',
] as const;

export const TariffSettings: React.FC<TariffSettingsProps> = ({
  tariffs,
  lang,
  onLanguageChange,
  onChange,
  onBackToCalculator,
}) => {
  const t = getTranslations(lang);

  const handleNumberChange = (field: keyof TariffConfig, raw: string) => {
    const val = Math.max(0, parseFloat(raw || '0'));
    onChange({ ...tariffs, [field]: val });
  };

  const handleCurrencyChange = (currency: CurrencyCode) => {
    const preset = getDefaultTariffsForCurrency(currency);
    onChange({
      ...preset,
      pilotName: tariffs.pilotName,
      pilotBrand: tariffs.pilotBrand,
      pilotPhone: tariffs.pilotPhone,
      droneModel: tariffs.droneModel,
    });
  };

  const handleReset = () => {
    const defaults = getDefaultTariffsForCurrency(tariffs.currency);
    onChange({
      ...defaults,
      pilotName: tariffs.pilotName,
      pilotBrand: tariffs.pilotBrand,
      pilotPhone: tariffs.pilotPhone,
      droneModel: tariffs.droneModel,
    });
  };

  return (
    <motion.div
      variants={settingsContainerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-[920px] mx-auto space-y-5 sm:space-y-6"
    >
      <motion.div
        variants={settingsSectionVariants}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-xl sm:text-2xl font-display font-bold text-slate-50">
            {t.tariffs.title}
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-400">
            {t.tariffs.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 sm:py-2 text-xs font-medium text-slate-300 bg-[#121A2B] border border-slate-800 hover:border-slate-700 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {t.tariffs.reset}
          </button>
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={onBackToCalculator}
            className="px-4 py-2.5 sm:py-2 text-xs font-semibold text-slate-950 bg-sky-400 hover:bg-sky-300 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            {t.tariffs.backToCalc}
          </motion.button>
        </div>
      </motion.div>

      {/* Currency, Language & Pilot Identity */}
      <motion.section
        variants={settingsSectionVariants}
        className="bg-[#0F1624] border border-slate-800/90 rounded-2xl p-4 sm:p-6 space-y-5 sm:space-y-6"
      >
        <div className="pb-3 border-b border-slate-800">
          <h2 className="text-sm sm:text-base font-display font-semibold text-slate-100">
            {t.tariffs.identityHeading}
          </h2>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-400 mb-2">
            {t.tariffs.languageDefault}
          </label>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {LANGUAGES.map((item) => (
              <motion.button
                key={item.code}
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={() => onLanguageChange(item.code)}
                className={`min-h-[40px] px-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer truncate ${
                  lang === item.code
                    ? 'bg-sky-400 text-slate-950 border-sky-400 font-semibold'
                    : 'bg-[#121A2B] text-slate-300 border-slate-800 hover:border-slate-700'
                }`}
              >
                {item.nativeName}
              </motion.button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-400 mb-2">
            {t.tariffs.currencyDefault}
          </label>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {CURRENCIES.map((code) => (
              <motion.button
                key={code}
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={() => handleCurrencyChange(code)}
                className={`min-h-[40px] px-2 text-xs font-mono font-medium rounded-lg border transition-colors cursor-pointer ${
                  tariffs.currency === code
                    ? 'bg-sky-400 text-slate-950 border-sky-400 font-semibold'
                    : 'bg-[#121A2B] text-slate-300 border-slate-800 hover:border-slate-700'
                }`}
              >
                {CURRENCY_META[code].label}
              </motion.button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1.5">
              {t.tariffs.brandLabel}
            </label>
            <input
              type="text"
              value={tariffs.pilotBrand}
              onChange={(e) => onChange({ ...tariffs, pilotBrand: e.target.value })}
              className="w-full px-3 py-2.5 sm:py-2 text-base sm:text-sm bg-[#080C14] border border-slate-800 rounded-lg text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-400"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1.5">
              {t.tariffs.pilotLabel}
            </label>
            <input
              type="text"
              value={tariffs.pilotName}
              onChange={(e) => onChange({ ...tariffs, pilotName: e.target.value })}
              className="w-full px-3 py-2.5 sm:py-2 text-base sm:text-sm bg-[#080C14] border border-slate-800 rounded-lg text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-400"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1.5">
              {t.tariffs.droneLabel}
            </label>
            <input
              type="text"
              value={tariffs.droneModel}
              onChange={(e) => onChange({ ...tariffs, droneModel: e.target.value })}
              className="w-full px-3 py-2.5 sm:py-2 text-base sm:text-sm bg-[#080C14] border border-slate-800 rounded-lg text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-400"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1.5">
              {t.tariffs.phoneLabel}
            </label>
            <input
              type="tel"
              placeholder="+1 305..."
              value={tariffs.pilotPhone}
              onChange={(e) => onChange({ ...tariffs, pilotPhone: e.target.value })}
              className="w-full px-3 py-2.5 sm:py-2 text-base sm:text-sm bg-[#080C14] border border-slate-800 rounded-lg text-slate-100 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-sky-400"
            />
          </div>
        </div>
      </motion.section>

      {/* Rate Grid */}
      <motion.section
        variants={settingsSectionVariants}
        className="bg-[#0F1624] border border-slate-800/90 rounded-2xl p-4 sm:p-6 space-y-5 sm:space-y-6"
      >
        <div className="pb-3 border-b border-slate-800">
          <h2 className="text-sm sm:text-base font-display font-semibold text-slate-100">
            {t.tariffs.ratesHeading} ({tariffs.currency})
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
          {TARIFF_FIELD_KEYS.map((key) => (
            <div key={key}>
              <label className="block text-xs font-medium text-slate-400 mb-1">
                {t.tariffs.fields[key]}
              </label>
              <input
                type="number"
                min={0}
                step="any"
                inputMode="decimal"
                value={tariffs[key]}
                onChange={(e) => handleNumberChange(key, e.target.value)}
                className="w-full px-3 py-2.5 sm:py-2 font-mono text-base sm:text-sm bg-[#080C14] border border-slate-800 rounded-lg text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-400 tabular-nums"
              />
            </div>
          ))}
        </div>
      </motion.section>
    </motion.div>
  );
};
