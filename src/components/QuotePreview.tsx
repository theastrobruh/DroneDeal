import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BookmarkPlus,
  Check,
  Copy,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  MessageSquare,
} from 'lucide-react';
import {
  getDateLocale,
  getTranslations,
  type LanguageCode,
} from '../i18n/translations';
import type { QuoteBreakdown, QuoteInput, TariffConfig } from '../types/quote';
import {
  formatMoney,
  formatMoneyCompact,
  generateQuotePDF,
  generateWhatsAppMessage,
} from '../utils/pricing';

interface QuotePreviewProps {
  input: QuoteInput;
  breakdown: QuoteBreakdown;
  tariffs: TariffConfig;
  lang: LanguageCode;
  onSaveToHistory: () => void;
  justSaved: boolean;
}

type PreviewMode = 'client' | 'internal' | 'whatsapp';

const previewContainerVariants = {
  hidden: { opacity: 0, y: 12, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.34,
      ease: [0.16, 1, 0.3, 1] as const,
      staggerChildren: 0.055,
      delayChildren: 0.03,
    },
  },
};

const previewBandVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

export const QuotePreview: React.FC<QuotePreviewProps> = ({
  input,
  breakdown,
  tariffs,
  lang,
  onSaveToHistory,
  justSaved,
}) => {
  const t = getTranslations(lang);
  const dateLocale = getDateLocale(lang);
  const [mode, setMode] = useState<PreviewMode>('client');
  const [copied, setCopied] = useState(false);

  const whatsappText = generateWhatsAppMessage(input, breakdown, tariffs, lang);
  const whatsappUrl = `https://wa.me/${input.clientContact.replace(/[^\d]/g, '')}?text=${encodeURIComponent(
    whatsappText
  )}`;

  const handleCopyWhatsApp = async () => {
    try {
      await navigator.clipboard.writeText(whatsappText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const el = document.createElement('textarea');
      el.value = whatsappText;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const todayFormatted = new Date().toLocaleDateString(dateLocale, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const marginRatio = Math.max(
    0,
    Math.min(1, breakdown.hiddenCosts.profitMarginPercent / 100)
  );

  const batUnit =
    input.batteries === 1 ? t.builder.batSingular : t.builder.batPlural;

  return (
    <motion.aside
      variants={previewContainerVariants}
      initial="hidden"
      animate="visible"
      className="bg-[#0F1624] border border-slate-800/90 rounded-2xl overflow-hidden lg:sticky lg:top-24"
    >
      {/* Segmented View Switcher */}
      <motion.div
        variants={previewBandVariants}
        className="px-3.5 sm:px-5 py-3 bg-[#0B101B] border-b border-slate-800/80 flex items-center justify-between gap-2"
      >
        <div className="flex-1 sm:flex-initial grid grid-cols-3 sm:inline-flex items-center p-1 bg-[#121A2B] border border-slate-800 rounded-xl">
          {(
            [
              { id: 'client' as PreviewMode, label: t.preview.tabSummary, icon: Eye },
              { id: 'internal' as PreviewMode, label: t.preview.tabCosts, icon: EyeOff },
              { id: 'whatsapp' as PreviewMode, label: t.preview.tabWhatsapp, icon: MessageSquare },
            ] as const
          ).map((tab) => {
            const active = mode === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMode(tab.id)}
                className={`relative inline-flex items-center justify-center gap-1.5 px-2 sm:px-3 py-1.5 text-[11px] sm:text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active ? 'text-slate-950 font-semibold' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="preview-tab-bg"
                    transition={{ type: 'spring', stiffness: 480, damping: 34 }}
                    className="absolute inset-0 bg-sky-400 rounded-lg"
                  />
                )}
                <Icon className="w-3.5 h-3.5 relative z-10 hidden sm:inline" />
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.95 }}
          onClick={onSaveToHistory}
          className="inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-2 sm:py-1.5 text-xs font-medium text-slate-200 bg-[#121A2B] border border-slate-700 hover:border-slate-600 rounded-xl sm:rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {justSaved ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-300 hidden sm:inline">
                {t.preview.saved}
              </span>
            </>
          ) : (
            <>
              <BookmarkPlus className="w-3.5 h-3.5 text-sky-400" />
              <span className="hidden sm:inline">{t.preview.save}</span>
            </>
          )}
        </motion.button>
      </motion.div>

      {/* Live Total Hero Strip */}
      <motion.div
        variants={previewBandVariants}
        className="px-5 sm:px-6 pt-5 pb-4 border-b border-slate-800/80 flex items-end justify-between gap-4"
      >
        <div className="min-w-0">
          <div className="text-[11px] font-mono text-slate-400 tabular-nums">
            {input.folio} · {todayFormatted}
          </div>
          <h3 className="mt-1 text-base font-display font-semibold text-slate-50 truncate">
            {input.projectTitle.trim() || t.preview.defaultProjectTitle}
          </h3>
          <div className="mt-0.5 text-xs text-slate-400 truncate">
            {input.clientName.trim()
              ? `${t.preview.forClient} ${input.clientName.trim()}`
              : t.preview.clientTbd}
            {input.locationName.trim() ? ` · ${input.locationName.trim()}` : ''}
          </div>
        </div>

        <div className="text-right shrink-0">
          <div className="text-[11px] font-mono text-slate-400">
            {t.preview.totalLabel} ({tariffs.currency})
          </div>
          <motion.div
            key={breakdown.total}
            initial={{ opacity: 0.6, y: -3 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.16 }}
            className="text-2xl sm:text-3xl font-mono font-bold text-sky-300 tabular-nums tracking-tight"
          >
            {formatMoneyCompact(breakdown.total, tariffs.currency)}
          </motion.div>
        </div>
      </motion.div>

      {/* Switchable Body */}
      <motion.div variants={previewBandVariants} className="p-5 sm:p-6">
        <AnimatePresence mode="wait">
          {mode === 'client' && (
            <motion.div
              key="client"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.15 }}
              className="space-y-4"
            >
              {/* Scope Metadata */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-400 font-mono tabular-nums">
                <span className="text-slate-200">
                  {input.batteries} {batUnit}
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  ~{breakdown.estimatedFlightMinutes} min {t.preview.flightShort}
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {t.preview.deliveryShort} {input.deliveryDays}d
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {t.preview.validityShort} {input.validityDays}d
                </span>
              </div>

              {/* Line Items */}
              <div className="divide-y divide-slate-800/80 border-t border-b border-slate-800/80">
                {breakdown.lineItems.map((item, idx) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.24,
                      delay: Math.min(idx * 0.035, 0.22),
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="py-2.5 flex items-start justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-slate-100">
                        {item.label}
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5 line-clamp-2">
                        {item.detail}
                      </div>
                    </div>
                    <div className="font-mono text-sm font-medium text-slate-200 tabular-nums whitespace-nowrap shrink-0">
                      {formatMoneyCompact(item.amount, tariffs.currency)}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Financial Summary */}
              <div className="space-y-1.5 text-xs sm:text-sm">
                <div className="flex items-center justify-between text-slate-400">
                  <span>{t.preview.subtotalService}</span>
                  <span className="font-mono tabular-nums">
                    {formatMoneyCompact(
                      breakdown.subtotalBeforeDiscount,
                      tariffs.currency
                    )}
                  </span>
                </div>

                {breakdown.discountAmount > 0 && (
                  <div className="flex items-center justify-between text-emerald-400">
                    <span>
                      {t.preview.discount} ({input.discountPercent}%)
                    </span>
                    <span className="font-mono tabular-nums">
                      -{formatMoneyCompact(breakdown.discountAmount, tariffs.currency)}
                    </span>
                  </div>
                )}

                {breakdown.taxAmount > 0 && (
                  <div className="flex items-center justify-between text-slate-400">
                    <span>
                      {t.preview.tax} ({input.taxPercent}%)
                    </span>
                    <span className="font-mono tabular-nums">
                      {formatMoneyCompact(breakdown.taxAmount, tariffs.currency)}
                    </span>
                  </div>
                )}

                {input.depositPercent > 0 && input.depositPercent < 100 && (
                  <div className="pt-2 flex items-center justify-between text-xs text-slate-400 font-mono tabular-nums border-t border-slate-800/70">
                    <span>
                      {t.preview.deposit} {input.depositPercent}%:{' '}
                      <strong className="text-slate-200">
                        {formatMoneyCompact(breakdown.depositAmount, tariffs.currency)}
                      </strong>
                    </span>
                    <span>
                      {t.preview.balance}:{' '}
                      <strong className="text-slate-200">
                        {formatMoneyCompact(breakdown.balanceAmount, tariffs.currency)}
                      </strong>
                    </span>
                  </div>
                )}
              </div>

              {/* Margin Gauge Preview */}
              <div className="pt-2 space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-mono tabular-nums">
                  <span className="text-slate-400">{t.preview.marginHealth}</span>
                  <span
                    className={
                      breakdown.hiddenCosts.profitMarginPercent >= 55
                        ? 'text-emerald-400'
                        : breakdown.hiddenCosts.profitMarginPercent >= 40
                        ? 'text-sky-400'
                        : 'text-amber-400'
                    }
                  >
                    {breakdown.hiddenCosts.profitMarginPercent}% {t.preview.netLabel} ·{' '}
                    {formatMoneyCompact(
                      breakdown.hiddenCosts.netHourlyRate,
                      tariffs.currency
                    )}
                    /h
                  </span>
                </div>
                <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <motion.div
                    animate={{ scaleX: marginRatio }}
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    style={{ transformOrigin: 'left' }}
                    className={`h-full w-full ${
                      breakdown.hiddenCosts.profitMarginPercent >= 55
                        ? 'bg-emerald-400'
                        : breakdown.hiddenCosts.profitMarginPercent >= 40
                        ? 'bg-sky-400'
                        : 'bg-amber-400'
                    }`}
                  />
                </div>
              </div>
            </motion.div>
          )}

          {mode === 'internal' && (
            <motion.div
              key="internal"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.15 }}
              className="space-y-5"
            >
              <p className="text-xs text-slate-400">
                {t.preview.costsExplain(breakdown.hiddenCosts.estimatedTotalHours)}
              </p>

              <div className="grid grid-cols-3 gap-3 pb-4 border-b border-slate-800">
                <div>
                  <div className="text-[11px] text-slate-400">
                    {t.preview.freeProfit}
                  </div>
                  <div className="mt-1 font-mono text-lg font-bold text-emerald-400 tabular-nums">
                    {formatMoneyCompact(
                      breakdown.hiddenCosts.netProfit,
                      tariffs.currency
                    )}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-400">
                    {t.preview.netMargin}
                  </div>
                  <div className="mt-1 font-mono text-lg font-bold text-slate-100 tabular-nums">
                    {breakdown.hiddenCosts.profitMarginPercent}%
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-400">
                    {t.preview.hourlyRate}
                  </div>
                  <div className="mt-1 font-mono text-lg font-bold text-sky-400 tabular-nums">
                    {formatMoneyCompact(
                      breakdown.hiddenCosts.netHourlyRate,
                      tariffs.currency
                    )}
                    /h
                  </div>
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between text-slate-400 py-1.5 border-b border-slate-800/70">
                  <span>
                    {t.preview.costBatteries} ({input.batteries} {t.preview.costCycles})
                  </span>
                  <span className="font-mono tabular-nums text-slate-200">
                    {formatMoneyCompact(
                      breakdown.hiddenCosts.batteryDepreciation,
                      tariffs.currency
                    )}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-400 py-1.5 border-b border-slate-800/70">
                  <span>{t.preview.costRiskFund}</span>
                  <span className="font-mono tabular-nums text-slate-200">
                    {formatMoneyCompact(
                      breakdown.hiddenCosts.equipmentInsuranceAndWear,
                      tariffs.currency
                    )}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-400 py-1.5 border-b border-slate-800/70">
                  <span>{t.preview.costFuel}</span>
                  <span className="font-mono tabular-nums text-slate-200">
                    {formatMoneyCompact(
                      breakdown.hiddenCosts.fuelAndVehicleWear,
                      tariffs.currency
                    )}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-400 py-1.5 border-b border-slate-800/70">
                  <span>{t.preview.costStorage}</span>
                  <span className="font-mono tabular-nums text-slate-200">
                    {formatMoneyCompact(
                      breakdown.hiddenCosts.storageAndSoftware,
                      tariffs.currency
                    )}
                  </span>
                </div>
                <div className="pt-2 flex items-center justify-between text-sm font-semibold text-slate-100">
                  <span>{t.preview.minCost}</span>
                  <span className="font-mono tabular-nums text-amber-300">
                    {formatMoney(
                      breakdown.hiddenCosts.totalInternalCost,
                      tariffs.currency
                    )}
                  </span>
                </div>
              </div>
            </motion.div>
          )}

          {mode === 'whatsapp' && (
            <motion.div
              key="whatsapp"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.15 }}
              className="space-y-3"
            >
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>{t.preview.waReady}</span>
                <span className="font-mono tabular-nums">
                  {whatsappText.length} {t.preview.waChars}
                </span>
              </div>
              <pre className="p-4 rounded-xl bg-[#080C14] border border-slate-800 text-xs text-slate-200 whitespace-pre-wrap font-sans leading-relaxed max-h-[380px] overflow-y-auto">
                {whatsappText}
              </pre>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Export Action Bar */}
      <motion.div
        variants={previewBandVariants}
        className="p-4 sm:p-5 bg-[#0B101B] border-t border-slate-800/80 space-y-2.5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={handleCopyWhatsApp}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-xl transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 stroke-[2.5]" />
                {t.preview.copied}
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                {t.preview.copyWa}
              </>
            )}
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => generateQuotePDF(input, breakdown, tariffs, lang)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-950 bg-slate-100 hover:bg-white rounded-xl transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <Download className="w-4 h-4" />
            {t.preview.downloadPdf}
          </motion.button>
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium text-slate-300 hover:text-slate-100 bg-[#121A2B] border border-slate-800 hover:border-slate-700 rounded-xl transition-colors whitespace-nowrap"
        >
          <ExternalLink className="w-3.5 h-3.5 text-emerald-400" />
          {t.preview.openWa}
        </a>
      </motion.div>
    </motion.aside>
  );
};
