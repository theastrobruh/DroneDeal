import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  BatteryCharging,
  Building2,
  Camera,
  ChevronDown,
  Clapperboard,
  Compass,
  Film,
  HardHat,
  MapPin,
  Minus,
  Plus,
  ShieldAlert,
  Store,
  User,
} from 'lucide-react';
import { getTranslations, type LanguageCode } from '../i18n/translations';
import type {
  DeliveryType,
  ProjectCategory,
  QuoteBreakdown,
  QuoteInput,
  TariffConfig,
  ZoneRiskLevel,
} from '../types/quote';
import {
  CURRENCY_META,
  formatMoneyCompact,
  getProjectPresets,
} from '../utils/pricing';

interface MissionBuilderProps {
  input: QuoteInput;
  onChange: (patch: Partial<QuoteInput>) => void;
  onApplyPreset: (category: ProjectCategory) => void;
  tariffs: TariffConfig;
  breakdown: QuoteBreakdown;
  lang: LanguageCode;
}

const builderContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.055,
      delayChildren: 0.02,
    },
  },
};

const builderSectionVariants = {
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

interface SwitchRowProps {
  checked: boolean;
  onToggle: (next: boolean) => void;
  title: string;
  subtitle: string;
  priceLabel: string;
}

const TactileSwitchRow: React.FC<SwitchRowProps> = ({
  checked,
  onToggle,
  title,
  subtitle,
  priceLabel,
}) => {
  return (
    <motion.button
      type="button"
      role="switch"
      aria-checked={checked}
      whileTap={{ scale: 0.985 }}
      onClick={() => onToggle(!checked)}
      className={`w-full text-left p-3.5 min-h-[58px] rounded-xl border transition-colors cursor-pointer flex items-center justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
        checked
          ? 'bg-sky-500/12 border-sky-400/55'
          : 'bg-[#121A2B]/80 border-slate-800 hover:border-slate-700'
      }`}
    >
      <div className="min-w-0">
        <div className="text-sm font-medium text-slate-100 leading-snug">{title}</div>
        <div className="text-xs text-slate-400 mt-0.5 leading-snug">{subtitle}</div>
      </div>

      <div className="flex items-center gap-2.5 shrink-0">
        <span
          className={`font-mono text-xs sm:text-sm font-medium tabular-nums whitespace-nowrap ${
            checked ? 'text-sky-300' : 'text-slate-400'
          }`}
        >
          {priceLabel}
        </span>

        <div
          className={`w-11 h-6 rounded-full p-0.5 transition-colors flex items-center shrink-0 ${
            checked ? 'bg-sky-400 justify-end' : 'bg-slate-700 justify-start'
          }`}
        >
          <motion.span
            layout
            transition={{ type: 'spring', stiffness: 550, damping: 32 }}
            className="w-5 h-5 rounded-full bg-slate-950 shadow-sm block"
          />
        </div>
      </div>
    </motion.button>
  );
};

const PRESET_ICONS: Record<ProjectCategory, React.FC<{ className?: string }>> = {
  inmobiliaria: Compass,
  negocio: Store,
  evento: Building2,
  inspeccion: HardHat,
  personalizado: Compass,
};

export const MissionBuilder: React.FC<MissionBuilderProps> = ({
  input,
  onChange,
  onApplyPreset,
  tariffs,
  breakdown,
  lang,
}) => {
  const t = getTranslations(lang);
  const presets = getProjectPresets(lang);
  const [showExtraTerms, setShowExtraTerms] = useState(false);
  const currencySymbol = CURRENCY_META[tariffs.currency].symbol;

  const riskOptions: {
    id: ZoneRiskLevel;
    shortTitle: string;
    tag: string;
    desc: string;
  }[] = [
    {
      id: 'low',
      shortTitle: t.builder.riskOpen,
      tag: '1.0x',
      desc: t.builder.riskOpenDesc,
    },
    {
      id: 'medium',
      shortTitle: t.builder.riskUrban,
      tag: '+15%',
      desc: t.builder.riskUrbanDesc,
    },
    {
      id: 'high',
      shortTitle: t.builder.riskComplex,
      tag: '+35%',
      desc: t.builder.riskComplexDesc,
    },
  ];

  const riskScale =
    input.zoneRisk === 'low' ? 0.33 : input.zoneRisk === 'medium' ? 0.66 : 1;

  const activeRiskInfo =
    riskOptions.find((r) => r.id === input.zoneRisk) ?? riskOptions[0];

  const [activeSection, setActiveSection] = useState<string>('sec-mision');

  const jumpToSection = (id: string) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const quickSections = [
    { id: 'sec-mision', label: t.builder.jumpMission, icon: Compass },
    { id: 'sec-baterias', label: t.builder.jumpBatteries, icon: BatteryCharging },
    { id: 'sec-entrega', label: t.builder.jumpDelivery, icon: Clapperboard },
    { id: 'sec-riesgo', label: t.builder.jumpRisk, icon: ShieldAlert },
    { id: 'sec-cliente', label: t.builder.jumpClient, icon: User },
  ];

  const batUnit =
    input.batteries === 1 ? t.builder.batSingular : t.builder.batPlural;

  return (
    <motion.div
      variants={builderContainerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-4 sm:space-y-6"
    >
      {/* Symmetrical Minimalist 5-Icon Mobile Jump Bar */}
      <motion.div
        variants={builderSectionVariants}
        role="navigation"
        aria-label="Section quick jump"
        className="lg:hidden grid grid-cols-5 gap-1 p-1 bg-[#0F1624] border border-slate-800/90 rounded-xl"
      >
        {quickSections.map((sec) => {
          const active = activeSection === sec.id;
          const Icon = sec.icon;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => jumpToSection(sec.id)}
              className={`relative flex flex-col items-center justify-center gap-1 py-2 rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                active ? 'text-sky-300' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="mobile-section-pill"
                  transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                  className="absolute inset-0 bg-sky-500/15 border border-sky-400/40 rounded-lg"
                />
              )}
              <Icon className="w-4 h-4 relative z-10" />
              <span className="text-[10px] font-medium leading-none relative z-10 whitespace-nowrap max-w-full px-0.5 truncate">
                {sec.label}
              </span>
            </button>
          );
        })}
      </motion.div>

      {/* 01. Quick Mission Presets */}
      <motion.section
        id="sec-mision"
        variants={builderSectionVariants}
        className="scroll-mt-4 bg-[#0F1624] border border-slate-800/90 rounded-2xl p-4 sm:p-6 space-y-3.5 sm:space-y-4"
      >
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-sm sm:text-base font-display font-semibold text-slate-50">
              {t.builder.missionHeading}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              {t.builder.missionSub}
            </p>
          </div>
          <span className="text-[11px] sm:text-xs font-mono text-sky-400 tabular-nums whitespace-nowrap shrink-0">
            {input.folio}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
          {presets.map((preset) => {
            const selected = input.projectCategory === preset.id;
            const Icon = PRESET_ICONS[preset.id];
            return (
              <motion.button
                key={preset.id}
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => onApplyPreset(preset.id)}
                className={`relative text-left p-3 sm:p-3.5 rounded-xl border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                  selected
                    ? 'bg-sky-500/14 border-sky-400/75 text-slate-50'
                    : 'bg-[#121A2B]/80 border-slate-800 text-slate-300 hover:border-slate-700 hover:text-slate-100'
                }`}
              >
                <div className="flex items-center gap-2 mb-1.5 sm:block sm:mb-0">
                  <Icon
                    className={`w-4 h-4 sm:w-5 sm:h-5 sm:mb-2 shrink-0 ${
                      selected ? 'text-sky-400' : 'text-slate-400'
                    }`}
                  />
                  <div className="text-[13px] sm:text-sm font-semibold leading-tight">
                    {preset.title}
                  </div>
                </div>
                <div className="text-[11px] text-slate-400 mt-1 line-clamp-2 hidden sm:block">
                  {preset.subtitle}
                </div>
              </motion.button>
            );
          })}
        </div>
      </motion.section>

      {/* 02. Tactile Battery Pack Rack & Site Time */}
      <motion.section
        id="sec-baterias"
        variants={builderSectionVariants}
        className="scroll-mt-4 bg-[#0F1624] border border-slate-800/90 rounded-2xl p-4 sm:p-6 space-y-5"
      >
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-sm sm:text-base font-display font-semibold text-slate-50 flex items-center gap-2">
              <BatteryCharging className="w-4 h-4 text-sky-400 shrink-0" />
              {t.builder.batteriesHeading}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              {formatMoneyCompact(tariffs.ratePerBattery, tariffs.currency)}{' '}
              {t.builder.perBattery} · ~22 {t.builder.minEach}
            </p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              aria-label="-"
              disabled={input.batteries <= 1}
              onClick={() =>
                onChange({ batteries: Math.max(1, input.batteries - 1) })
              }
              className="w-10 h-10 sm:w-9 sm:h-9 flex items-center justify-center rounded-lg bg-[#121A2B] border border-slate-700 text-slate-200 hover:border-slate-600 disabled:opacity-35 cursor-pointer"
            >
              <Minus className="w-4 h-4" />
            </motion.button>
            <div className="px-2.5 py-2 sm:py-1.5 rounded-lg bg-[#080C14] border border-slate-800 font-mono text-xs sm:text-sm font-semibold text-sky-300 tabular-nums min-w-[68px] text-center">
              {input.batteries} {batUnit}
            </div>
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              aria-label="+"
              onClick={() =>
                onChange({ batteries: Math.min(12, input.batteries + 1) })
              }
              className="w-10 h-10 sm:w-9 sm:h-9 flex items-center justify-center rounded-lg bg-[#121A2B] border border-slate-700 text-slate-200 hover:border-slate-600 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </motion.button>
          </div>
        </div>

        {/* Interactive Visual Battery Cells (1 to 8) */}
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((slot) => {
            const active = slot <= input.batteries;
            return (
              <motion.button
                key={slot}
                type="button"
                whileTap={{ scale: 0.93 }}
                onClick={() => onChange({ batteries: slot })}
                className={`py-3 px-2 rounded-xl border transition-colors cursor-pointer flex flex-col items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                  active
                    ? 'bg-sky-500/15 border-sky-400/65'
                    : 'bg-[#121A2B]/60 border-slate-800 hover:border-slate-700'
                }`}
              >
                <span
                  className={`w-5 h-1 rounded-t-sm transition-colors ${
                    active ? 'bg-sky-400' : 'bg-slate-700'
                  }`}
                />
                <div className="w-full space-y-1">
                  {[0, 1, 2].map((bar) => (
                    <span
                      key={bar}
                      className={`block h-1.5 rounded-sm transition-colors ${
                        active ? 'bg-sky-400' : 'bg-slate-800'
                      }`}
                    />
                  ))}
                </div>
                <span
                  className={`font-mono text-[11px] font-semibold tabular-nums ${
                    active ? 'text-sky-300' : 'text-slate-500'
                  }`}
                >
                  B{slot}
                </span>
              </motion.button>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-2 text-xs text-slate-400 font-mono tabular-nums">
          <span>
            {t.builder.flightLabel}: ~{breakdown.estimatedFlightMinutes} min
          </span>
          <span>
            {t.builder.subtotalLabel}:{' '}
            <strong className="text-slate-100">
              {formatMoneyCompact(
                input.batteries * tariffs.ratePerBattery,
                tariffs.currency
              )}
            </strong>
          </span>
        </div>

        <div className="h-px bg-slate-800/80" />

        {/* Site hours slider */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="site-hours-slider"
              className="text-xs sm:text-sm font-medium text-slate-200"
            >
              {t.builder.extraHoursLabel}
            </label>
            <span className="font-mono text-xs sm:text-sm font-semibold text-sky-300 tabular-nums whitespace-nowrap">
              +{input.extraSiteHours}h (
              {formatMoneyCompact(
                input.extraSiteHours * tariffs.ratePerSiteHour,
                tariffs.currency
              )}
              )
            </span>
          </div>

          <input
            id="site-hours-slider"
            type="range"
            min={0}
            max={6}
            step={0.5}
            value={input.extraSiteHours}
            onChange={(e) =>
              onChange({ extraSiteHours: parseFloat(e.target.value) })
            }
            className="w-full"
          />

          <div className="grid grid-cols-5 gap-1.5">
            {[0, 0.5, 1, 2, 4].map((hrs) => (
              <motion.button
                key={hrs}
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => onChange({ extraSiteHours: hrs })}
                className={`min-h-[38px] text-xs font-mono rounded-lg transition-colors cursor-pointer tabular-nums whitespace-nowrap ${
                  input.extraSiteHours === hrs
                    ? 'bg-sky-400/20 text-sky-300 border border-sky-400/50 font-semibold'
                    : 'text-slate-400 hover:text-slate-200 bg-[#121A2B] border border-slate-800'
                }`}
              >
                {hrs === 0 ? '0h' : `+${hrs}h`}
              </motion.button>
            ))}
          </div>
        </div>
      </motion.section>

      {/* 03. Material, Editing & Photography */}
      <motion.section
        id="sec-entrega"
        variants={builderSectionVariants}
        className="scroll-mt-4 bg-[#0F1624] border border-slate-800/90 rounded-2xl p-4 sm:p-6 space-y-5"
      >
        <div>
          <h2 className="text-sm sm:text-base font-display font-semibold text-slate-50 flex items-center gap-2">
            <Clapperboard className="w-4 h-4 text-sky-400 shrink-0" />
            {t.builder.deliveryHeading}
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            {t.builder.deliverySub}
          </p>
        </div>

        {/* Deliverable Cards: Compact row cards on mobile, 3-col on sm+ */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
          {(
            [
              {
                id: 'raw' as DeliveryType,
                title: t.builder.rawTitle,
                desc: t.builder.rawDesc,
                price: tariffs.rawHandlingFee,
                icon: Film,
              },
              {
                id: 'basic_edit' as DeliveryType,
                title: t.builder.reelTitle,
                desc: t.builder.reelDesc,
                price: tariffs.basicEditFee,
                icon: Clapperboard,
              },
              {
                id: 'pro_edit' as DeliveryType,
                title: t.builder.proTitle,
                desc: t.builder.proDesc,
                price: tariffs.proEditFee,
                icon: Film,
              },
            ] as const
          ).map((item) => {
            const selected = input.deliveryType === item.id;
            const Icon = item.icon;
            return (
              <motion.button
                key={item.id}
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={() => onChange({ deliveryType: item.id })}
                className={`text-left p-3.5 sm:p-4 rounded-xl border transition-colors cursor-pointer flex sm:flex-col items-center sm:items-stretch justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                  selected
                    ? 'bg-sky-500/14 border-sky-400/75'
                    : 'bg-[#121A2B]/80 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex sm:block items-start gap-3 min-w-0">
                  <div className="flex items-center justify-between gap-2 sm:mb-2 shrink-0 mt-0.5 sm:mt-0">
                    <Icon
                      className={`w-4 h-4 ${
                        selected ? 'text-sky-400' : 'text-slate-400'
                      }`}
                    />
                    <span
                      className={`hidden sm:inline font-mono text-xs font-semibold tabular-nums ${
                        selected ? 'text-sky-300' : 'text-slate-300'
                      }`}
                    >
                      {formatMoneyCompact(item.price, tariffs.currency)}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-slate-100">
                      {item.title}
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5 leading-snug">
                      {item.desc}
                    </p>
                  </div>
                </div>

                <span
                  className={`sm:hidden font-mono text-sm font-semibold tabular-nums shrink-0 ${
                    selected ? 'text-sky-300' : 'text-slate-200'
                  }`}
                >
                  {formatMoneyCompact(item.price, tariffs.currency)}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Aerial Photos Slider */}
        <div className="space-y-2.5 pt-1">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="photos-slider"
              className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-200"
            >
              <Camera className="w-4 h-4 text-sky-400 shrink-0" />
              {t.builder.photosLabel}
            </label>
            <span className="font-mono text-xs sm:text-sm font-semibold text-sky-300 tabular-nums whitespace-nowrap">
              {input.editedPhotos} (
              {formatMoneyCompact(
                input.editedPhotos * tariffs.photoUnitFee,
                tariffs.currency
              )}
              )
            </span>
          </div>

          <input
            id="photos-slider"
            type="range"
            min={0}
            max={40}
            step={1}
            value={input.editedPhotos}
            onChange={(e) =>
              onChange({ editedPhotos: parseInt(e.target.value, 10) })
            }
            className="w-full"
          />

          <div className="grid grid-cols-5 gap-1.5">
            {[0, 5, 10, 20, 30].map((count) => (
              <motion.button
                key={count}
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => onChange({ editedPhotos: count })}
                className={`min-h-[38px] text-xs font-mono rounded-lg transition-colors cursor-pointer tabular-nums whitespace-nowrap ${
                  input.editedPhotos === count
                    ? 'bg-sky-400/20 text-sky-300 border border-sky-400/50 font-semibold'
                    : 'text-slate-400 hover:text-slate-200 bg-[#121A2B] border border-slate-800'
                }`}
              >
                {count}
              </motion.button>
            ))}
          </div>
        </div>

        <TactileSwitchRow
          checked={input.include360Panorama}
          onToggle={(next) => onChange({ include360Panorama: next })}
          title={t.builder.panoTitle}
          subtitle={t.builder.panoSub}
          priceLabel={`+${formatMoneyCompact(tariffs.panorama360Fee, tariffs.currency)}`}
        />

        {/* Delivery Days & Revisions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <span className="block text-xs font-medium text-slate-400 mb-2">
              {t.builder.deliveryTime}
            </span>
            <div className="grid grid-cols-4 gap-1.5">
              {[1, 2, 3, 5].map((d) => (
                <motion.button
                  key={d}
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onChange({ deliveryDays: d })}
                  className={`min-h-[40px] text-xs font-mono font-medium rounded-lg border transition-colors cursor-pointer tabular-nums ${
                    input.deliveryDays === d
                      ? 'bg-slate-100 text-slate-950 border-slate-100 font-semibold'
                      : 'bg-[#121A2B] text-slate-300 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  {d}d
                </motion.button>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-xs font-medium text-slate-400 mb-2">
              {t.builder.revisionsIncluded}
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {[0, 1, 2].map((rev) => (
                <motion.button
                  key={rev}
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  disabled={input.deliveryType === 'raw'}
                  onClick={() => onChange({ revisionsIncluded: rev })}
                  className={`min-h-[40px] text-xs font-medium rounded-lg border transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed ${
                    input.revisionsIncluded === rev
                      ? 'bg-slate-100 text-slate-950 border-slate-100 font-semibold'
                      : 'bg-[#121A2B] text-slate-300 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  {rev === 0
                    ? '0'
                    : `${rev} ${
                        rev === 1
                          ? t.builder.roundSingular
                          : t.builder.roundPlural
                      }`}
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* 04. Travel & Zone Risk */}
      <motion.section
        id="sec-riesgo"
        variants={builderSectionVariants}
        className="scroll-mt-4 bg-[#0F1624] border border-slate-800/90 rounded-2xl p-4 sm:p-6 space-y-5"
      >
        <div>
          <h2 className="text-sm sm:text-base font-display font-semibold text-slate-50 flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0" />
            {t.builder.riskHeading}
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            {t.builder.riskSub}
          </p>
        </div>

        {/* Distance Slider + Tolls */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
          <div className="sm:col-span-2 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="km-slider"
                className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-200"
              >
                <MapPin className="w-4 h-4 text-sky-400 shrink-0" />
                {t.builder.roundTripKm}
              </label>
              <span className="font-mono text-xs sm:text-sm font-semibold text-sky-300 tabular-nums whitespace-nowrap">
                {input.roundTripKm} km (
                {formatMoneyCompact(
                  input.roundTripKm * tariffs.ratePerKm,
                  tariffs.currency
                )}
                )
              </span>
            </div>
            <input
              id="km-slider"
              type="range"
              min={0}
              max={200}
              step={5}
              value={input.roundTripKm}
              onChange={(e) =>
                onChange({ roundTripKm: parseInt(e.target.value, 10) })
              }
              className="w-full"
            />
          </div>

          <div>
            <label
              htmlFor="tolls-dark"
              className="block text-xs font-medium text-slate-400 mb-1.5"
            >
              {t.builder.tollsLabel} ({currencySymbol})
            </label>
            <input
              id="tolls-dark"
              type="number"
              min={0}
              inputMode="decimal"
              value={input.tollsAndParking}
              onChange={(e) =>
                onChange({
                  tollsAndParking: Math.max(0, parseFloat(e.target.value || '0')),
                })
              }
              className="w-full px-3 py-2.5 sm:py-2 font-mono text-base sm:text-sm bg-[#080C14] border border-slate-800 rounded-lg text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-400 tabular-nums"
            />
          </div>
        </div>

        {/* Compact 3-Column Risk Selector + Live Meter */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-slate-300">
              {t.builder.zoneRiskLabel}
            </span>
            <span
              className={`font-mono font-medium ${
                input.zoneRisk === 'low'
                  ? 'text-emerald-400'
                  : input.zoneRisk === 'medium'
                  ? 'text-amber-400'
                  : 'text-rose-400'
              }`}
            >
              {activeRiskInfo.shortTitle} · {activeRiskInfo.tag}
            </span>
          </div>

          <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
            <motion.div
              animate={{ scaleX: riskScale }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              style={{ transformOrigin: 'left' }}
              className={`h-full w-full ${
                input.zoneRisk === 'low'
                  ? 'bg-emerald-400'
                  : input.zoneRisk === 'medium'
                  ? 'bg-amber-400'
                  : 'bg-rose-400'
              }`}
            />
          </div>

          <div className="grid grid-cols-3 gap-2">
            {riskOptions.map((risk) => {
              const selected = input.zoneRisk === risk.id;
              return (
                <motion.button
                  key={risk.id}
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onChange({ zoneRisk: risk.id })}
                  className={`min-h-[48px] px-2.5 py-2 rounded-xl border transition-colors cursor-pointer text-center flex flex-col items-center justify-center ${
                    selected
                      ? 'bg-[#172238] border-sky-400/70 text-slate-50'
                      : 'bg-[#121A2B]/60 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <span className="text-xs font-semibold">{risk.shortTitle}</span>
                  <span className="font-mono text-[11px] text-sky-300 tabular-nums">
                    {risk.tag}
                  </span>
                </motion.button>
              );
            })}
          </div>

          <p className="text-xs text-slate-400 leading-relaxed">
            {activeRiskInfo.desc}
          </p>
        </div>

        {/* Hidden Costs Switches */}
        <div className="space-y-2.5">
          <TactileSwitchRow
            checked={input.includeAirspacePermit}
            onToggle={(next) => onChange({ includeAirspacePermit: next })}
            title={t.builder.permitTitle}
            subtitle={t.builder.permitSub}
            priceLabel={`+${formatMoneyCompact(tariffs.airspacePermitFee, tariffs.currency)}`}
          />
          <TactileSwitchRow
            checked={input.includeSpotter}
            onToggle={(next) => onChange({ includeSpotter: next })}
            title={t.builder.spotterTitle}
            subtitle={t.builder.spotterSub}
            priceLabel={`+${formatMoneyCompact(tariffs.spotterFee, tariffs.currency)}`}
          />
          <TactileSwitchRow
            checked={input.includeGoldenHour}
            onToggle={(next) => onChange({ includeGoldenHour: next })}
            title={t.builder.goldenTitle}
            subtitle={t.builder.goldenSub}
            priceLabel={`+${formatMoneyCompact(tariffs.goldenHourFee, tariffs.currency)}`}
          />
        </div>
      </motion.section>

      {/* 05. Client & Closing Terms */}
      <motion.section
        id="sec-cliente"
        variants={builderSectionVariants}
        className="scroll-mt-4 bg-[#0F1624] border border-slate-800/90 rounded-2xl p-4 sm:p-6 space-y-4"
      >
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-sm sm:text-base font-display font-semibold text-slate-50 flex items-center gap-2">
            <User className="w-4 h-4 text-sky-400 shrink-0" />
            {t.builder.clientHeading}
          </h2>
          <button
            type="button"
            onClick={() => setShowExtraTerms((v) => !v)}
            className="inline-flex items-center gap-1 py-1.5 text-xs font-medium text-sky-400 hover:text-sky-300 cursor-pointer whitespace-nowrap"
          >
            {showExtraTerms ? t.builder.hideExtra : t.builder.toggleExtra}
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform ${
                showExtraTerms ? 'rotate-180' : ''
              }`}
            />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label
              htmlFor="client-name-dark"
              className="block text-xs font-medium text-slate-400 mb-1"
            >
              {t.builder.clientName}
            </label>
            <input
              id="client-name-dark"
              type="text"
              placeholder={t.builder.clientPlaceholder}
              value={input.clientName}
              onChange={(e) => onChange({ clientName: e.target.value })}
              className="w-full px-3 py-2.5 sm:py-2 text-base sm:text-sm bg-[#080C14] border border-slate-800 rounded-lg text-slate-100 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-sky-400"
            />
          </div>
          <div>
            <label
              htmlFor="project-title-dark"
              className="block text-xs font-medium text-slate-400 mb-1"
            >
              {t.builder.projectTitle}
            </label>
            <input
              id="project-title-dark"
              type="text"
              placeholder={t.builder.projectPlaceholder}
              value={input.projectTitle}
              onChange={(e) => onChange({ projectTitle: e.target.value })}
              className="w-full px-3 py-2.5 sm:py-2 text-base sm:text-sm bg-[#080C14] border border-slate-800 rounded-lg text-slate-100 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-sky-400"
            />
          </div>
          <div>
            <label
              htmlFor="location-dark"
              className="block text-xs font-medium text-slate-400 mb-1"
            >
              {t.builder.locationLabel}
            </label>
            <input
              id="location-dark"
              type="text"
              placeholder={t.builder.locationPlaceholder}
              value={input.locationName}
              onChange={(e) => onChange({ locationName: e.target.value })}
              className="w-full px-3 py-2.5 sm:py-2 text-base sm:text-sm bg-[#080C14] border border-slate-800 rounded-lg text-slate-100 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-sky-400"
            />
          </div>
          <div>
            <label
              htmlFor="whatsapp-dark"
              className="block text-xs font-medium text-slate-400 mb-1"
            >
              {t.builder.clientPhone}
            </label>
            <input
              id="whatsapp-dark"
              type="tel"
              placeholder={t.builder.clientPhonePlaceholder}
              value={input.clientContact}
              onChange={(e) => onChange({ clientContact: e.target.value })}
              className="w-full px-3 py-2.5 sm:py-2 text-base sm:text-sm bg-[#080C14] border border-slate-800 rounded-lg text-slate-100 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-sky-400"
            />
          </div>
        </div>

        {showExtraTerms && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.16 }}
            className="pt-4 border-t border-slate-800 space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <span className="block text-xs font-medium text-slate-400 mb-1.5">
                  {t.builder.discountLabel}
                </span>
                <div className="grid grid-cols-4 gap-1.5">
                  {[0, 10, 15, 20].map((pct) => (
                    <button
                      key={pct}
                      type="button"
                      onClick={() => onChange({ discountPercent: pct })}
                      className={`min-h-[40px] text-xs font-mono rounded-lg border transition-colors cursor-pointer tabular-nums ${
                        input.discountPercent === pct
                          ? 'bg-slate-100 text-slate-950 border-slate-100 font-semibold'
                          : 'bg-[#121A2B] text-slate-300 border-slate-800'
                      }`}
                    >
                      {pct}%
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-xs font-medium text-slate-400 mb-1.5">
                  {t.builder.taxLabel}
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {[0, 16, 21].map((tax) => (
                    <button
                      key={tax}
                      type="button"
                      onClick={() => onChange({ taxPercent: tax })}
                      className={`min-h-[40px] text-xs font-mono rounded-lg border transition-colors cursor-pointer tabular-nums ${
                        input.taxPercent === tax
                          ? 'bg-slate-100 text-slate-950 border-slate-100 font-semibold'
                          : 'bg-[#121A2B] text-slate-300 border-slate-800'
                      }`}
                    >
                      {tax === 0 ? '0%' : `${tax}%`}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-xs font-medium text-slate-400 mb-1.5">
                  {t.builder.depositLabel}
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {[0, 50, 100].map((dep) => (
                    <button
                      key={dep}
                      type="button"
                      onClick={() => onChange({ depositPercent: dep })}
                      className={`min-h-[40px] text-xs font-mono rounded-lg border transition-colors cursor-pointer tabular-nums ${
                        input.depositPercent === dep
                          ? 'bg-slate-100 text-slate-950 border-slate-100 font-semibold'
                          : 'bg-[#121A2B] text-slate-300 border-slate-800'
                      }`}
                    >
                      {dep}%
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <TactileSwitchRow
              checked={input.includeWeatherClause}
              onToggle={(next) => onChange({ includeWeatherClause: next })}
              title={t.builder.weatherTitle}
              subtitle={t.builder.weatherSub}
              priceLabel={t.builder.weatherActive}
            />

            <div>
              <label
                htmlFor="notes-dark"
                className="block text-xs font-medium text-slate-400 mb-1.5"
              >
                {t.builder.notesLabel}
              </label>
              <textarea
                id="notes-dark"
                rows={2}
                placeholder={t.builder.notesPlaceholder}
                value={input.notes}
                onChange={(e) => onChange({ notes: e.target.value })}
                className="w-full px-3 py-2 text-base sm:text-sm bg-[#080C14] border border-slate-800 rounded-lg text-slate-100 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-sky-400"
              />
            </div>
          </motion.div>
        )}
      </motion.section>
    </motion.div>
  );
};
