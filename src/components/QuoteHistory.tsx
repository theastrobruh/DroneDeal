import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Copy,
  Download,
  Search,
  Trash2,
} from 'lucide-react';
import {
  getDateLocale,
  getTranslations,
  type LanguageCode,
} from '../i18n/translations';
import type { QuoteInput, SavedQuote, TariffConfig } from '../types/quote';
import {
  calculateQuote,
  formatMoney,
  generateQuotePDF,
  generateWhatsAppMessage,
} from '../utils/pricing';

interface QuoteHistoryProps {
  quotes: SavedQuote[];
  tariffs: TariffConfig;
  lang: LanguageCode;
  onLoadQuote: (input: QuoteInput) => void;
  onDeleteQuote: (id: string) => void;
  onGoToCalculator: () => void;
}

const historyContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.055,
      delayChildren: 0.02,
    },
  },
};

const historyItemVariants = {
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

export const QuoteHistory: React.FC<QuoteHistoryProps> = ({
  quotes,
  tariffs,
  lang,
  onLoadQuote,
  onDeleteQuote,
  onGoToCalculator,
}) => {
  const t = getTranslations(lang);
  const dateLocale = getDateLocale(lang);
  const [search, setSearch] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return quotes;
    return quotes.filter(
      (item) =>
        item.input.clientName.toLowerCase().includes(q) ||
        item.input.projectTitle.toLowerCase().includes(q) ||
        item.input.folio.toLowerCase().includes(q) ||
        item.input.locationName.toLowerCase().includes(q)
    );
  }, [quotes, search]);

  const handleCopy = async (saved: SavedQuote) => {
    const activeTariffs = { ...tariffs, currency: saved.currency };
    const breakdown = calculateQuote(saved.input, activeTariffs, lang);
    const msg = generateWhatsAppMessage(
      saved.input,
      breakdown,
      activeTariffs,
      lang
    );
    await navigator.clipboard.writeText(msg);
    setCopiedId(saved.id);
    window.setTimeout(() => setCopiedId(null), 2000);
  };

  const handlePdf = (saved: SavedQuote) => {
    const activeTariffs = { ...tariffs, currency: saved.currency };
    const breakdown = calculateQuote(saved.input, activeTariffs, lang);
    generateQuotePDF(saved.input, breakdown, activeTariffs, lang);
  };

  return (
    <motion.div
      variants={historyContainerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-[1120px] mx-auto space-y-5 sm:space-y-6"
    >
      <motion.div
        variants={historyItemVariants}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-xl sm:text-2xl font-display font-bold text-slate-50">
            {t.history.title}
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-400">
            {t.history.subtitle}
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder={t.history.searchPlaceholder}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2.5 sm:py-2 text-base sm:text-sm bg-[#0F1624] border border-slate-800 rounded-lg text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-400"
          />
        </div>
      </motion.div>

      {quotes.length === 0 ? (
        <motion.div
          variants={historyItemVariants}
          className="bg-[#0F1624] border border-slate-800 rounded-2xl p-8 sm:p-12 text-center"
        >
          <h2 className="text-base font-display font-semibold text-slate-100">
            {t.history.emptyTitle}
          </h2>
          <p className="mt-1.5 text-sm text-slate-400 max-w-md mx-auto">
            {t.history.emptySub}
          </p>
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={onGoToCalculator}
            className="mt-5 px-4 py-2.5 text-sm font-semibold text-slate-950 bg-sky-400 hover:bg-sky-300 rounded-lg transition-colors cursor-pointer"
          >
            {t.history.createFirst}
          </motion.button>
        </motion.div>
      ) : filtered.length === 0 ? (
        <motion.div
          variants={historyItemVariants}
          className="bg-[#0F1624] border border-slate-800 rounded-2xl p-10 text-center text-sm text-slate-400"
        >
          {t.history.noMatches} "{search}".
        </motion.div>
      ) : (
        <>
          {/* Mobile Card List (< md) */}
          <div className="md:hidden space-y-3">
            {filtered.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.3,
                  delay: Math.min(idx * 0.045, 0.25),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="bg-[#0F1624] border border-slate-800 rounded-2xl p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono text-sky-400 tabular-nums">
                      {item.input.folio} ·{' '}
                      {new Date(item.createdAt).toLocaleDateString(dateLocale, {
                        day: '2-digit',
                        month: 'short',
                      })}
                    </div>
                    <div className="font-semibold text-slate-100 mt-0.5 truncate">
                      {item.input.clientName.trim() || t.history.unnamedClient}
                    </div>
                    <div className="text-xs text-slate-400 truncate">
                      {item.input.projectTitle || t.history.defaultWork}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-mono text-base font-bold text-slate-100 tabular-nums">
                      {formatMoney(item.total, item.currency)}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      {item.input.batteries}{' '}
                      {item.input.batteries === 1
                        ? t.builder.batSingular
                        : t.builder.batPlural}{' '}
                      ·{' '}
                      {item.input.deliveryType === 'raw'
                        ? 'RAW'
                        : item.input.deliveryType === 'basic_edit'
                        ? t.builder.reelTitle
                        : t.builder.proTitle}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-2 pt-2 border-t border-slate-800/80">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => onLoadQuote(item.input)}
                    className="col-span-2 min-h-[40px] inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-slate-950 bg-sky-400 rounded-lg cursor-pointer"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5" />
                    {t.history.load}
                  </motion.button>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => handleCopy(item)}
                    className="min-h-[40px] inline-flex items-center justify-center gap-1 text-xs font-medium text-emerald-400 bg-[#121A2B] border border-slate-800 rounded-lg cursor-pointer"
                  >
                    {copiedId === item.id ? (
                      'OK'
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        WA
                      </>
                    )}
                  </motion.button>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => handlePdf(item)}
                      aria-label={t.preview.downloadPdf}
                      className="flex-1 min-h-[40px] inline-flex items-center justify-center text-slate-200 bg-[#121A2B] border border-slate-800 rounded-lg cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteQuote(item.id)}
                      aria-label="Delete"
                      className="flex-1 min-h-[40px] inline-flex items-center justify-center text-rose-400 bg-[#121A2B] border border-slate-800 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Desktop High-Density Table (>= md) */}
          <motion.div
            variants={historyItemVariants}
            className="hidden md:block bg-[#0F1624] border border-slate-800 rounded-2xl overflow-hidden"
          >
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 bg-[#0B101B] text-xs font-medium text-slate-400">
                    <th className="py-3 px-4 whitespace-nowrap">{t.history.colFolio}</th>
                    <th className="py-3 px-4">{t.history.colClient}</th>
                    <th className="py-3 px-4 whitespace-nowrap">{t.history.colScope}</th>
                    <th className="py-3 px-4 whitespace-nowrap">{t.history.colDate}</th>
                    <th className="py-3 px-4 text-right whitespace-nowrap">
                      {t.history.colTotal}
                    </th>
                    <th className="py-3 px-4 text-right whitespace-nowrap">
                      {t.history.colActions}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70 text-sm">
                  {filtered.map((item) => (
                    <tr key={item.id} className="hover:bg-[#121A2B]/60 transition-colors">
                      <td className="py-3.5 px-4 font-mono text-xs font-medium text-sky-400 whitespace-nowrap tabular-nums">
                        {item.input.folio}
                      </td>
                      <td className="py-3.5 px-4 min-w-[220px]">
                        <div className="font-medium text-slate-100">
                          {item.input.clientName.trim() || t.history.unnamedClient}
                        </div>
                        <div className="text-xs text-slate-400 truncate max-w-xs">
                          {item.input.projectTitle || t.history.defaultWork}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-400 whitespace-nowrap">
                        {item.input.batteries}{' '}
                        {item.input.batteries === 1
                          ? t.builder.batSingular
                          : t.builder.batPlural}{' '}
                        ·{' '}
                        {item.input.deliveryType === 'raw'
                          ? 'RAW'
                          : item.input.deliveryType === 'basic_edit'
                          ? t.builder.reelTitle
                          : t.builder.proTitle}
                      </td>
                      <td className="py-3.5 px-4 text-xs font-mono text-slate-400 whitespace-nowrap tabular-nums">
                        {new Date(item.createdAt).toLocaleDateString(dateLocale, {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono font-semibold text-slate-100 whitespace-nowrap tabular-nums">
                        {formatMoney(item.total, item.currency)}
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => onLoadQuote(item.input)}
                            title={t.history.load}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-sky-300 hover:bg-sky-500/15 rounded-md transition-colors cursor-pointer"
                          >
                            <ArrowUpRight className="w-3.5 h-3.5" />
                            {t.history.load}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleCopy(item)}
                            title={t.preview.copyWa}
                            className="px-2 py-1.5 text-xs text-slate-400 hover:text-slate-100 hover:bg-slate-800 rounded-md transition-colors cursor-pointer"
                          >
                            {copiedId === item.id ? (
                              <span className="text-emerald-400 font-medium">
                                {t.history.copiedShort}
                              </span>
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => handlePdf(item)}
                            title={t.preview.downloadPdf}
                            className="p-1.5 text-slate-400 hover:text-slate-100 hover:bg-slate-800 rounded-md transition-colors cursor-pointer"
                          >
                            <Download className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteQuote(item.id)}
                            title="Delete"
                            className="p-1.5 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-md transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </>
      )}
    </motion.div>
  );
};
