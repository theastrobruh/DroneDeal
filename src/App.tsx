/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import {
  LANGUAGES,
  getTranslations,
  type LanguageCode,
} from './i18n/translations';
import { LoadingScreen } from './components/LoadingScreen';
import { WelcomeScreen } from './components/WelcomeScreen';
import { TopBar, type ActiveTab } from './components/TopBar';
import { MobileBottomNav } from './components/MobileBottomNav';
import { MissionBuilder } from './components/MissionBuilder';
import { QuotePreview } from './components/QuotePreview';
import { TariffSettings } from './components/TariffSettings';
import { QuoteHistory } from './components/QuoteHistory';
import type {
  CurrencyCode,
  ProjectCategory,
  QuoteInput,
  SavedQuote,
  TariffConfig,
} from './types/quote';
import {
  CURRENCY_META,
  calculateQuote,
  createInitialQuoteInput,
  getDefaultTariffsForCurrency,
  getProjectPresets,
} from './utils/pricing';

const STORAGE_TARIFFS_KEY = 'aerocotiza_tariffs_v3';
const STORAGE_HISTORY_KEY = 'aerocotiza_history_v1';
const STORAGE_FOLIO_COUNTER_KEY = 'aerocotiza_folio_counter_v1';
const STORAGE_TUTORIAL_SEEN_KEY = 'aerocotiza_tutorial_seen_v1';
const STORAGE_LANG_KEY = 'aerocotiza_lang_v1';

const VALID_LANG_CODES = new Set<LanguageCode>(LANGUAGES.map((l) => l.code));

function loadStoredLang(): LanguageCode {
  try {
    const raw = localStorage.getItem(STORAGE_LANG_KEY) as LanguageCode | null;
    if (raw && VALID_LANG_CODES.has(raw)) {
      return raw;
    }
  } catch {
    // ignore storage errors
  }
  return 'es';
}

function loadStoredTariffs(): TariffConfig {
  try {
    localStorage.removeItem('aerocotiza_tariffs_v1');
    localStorage.removeItem('aerocotiza_tariffs_v2');
    const raw = localStorage.getItem(STORAGE_TARIFFS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as TariffConfig;
      if (parsed && parsed.currency && CURRENCY_META[parsed.currency]) {
        return parsed;
      }
    }
  } catch {
    // ignore storage errors
  }
  return getDefaultTariffsForCurrency('USD');
}

function loadStoredHistory(): SavedQuote[] {
  try {
    const raw = localStorage.getItem(STORAGE_HISTORY_KEY);
    if (raw) {
      return JSON.parse(raw) as SavedQuote[];
    }
  } catch {
    // ignore storage errors
  }
  return [];
}

function loadNextFolioCounter(): number {
  try {
    const raw = localStorage.getItem(STORAGE_FOLIO_COUNTER_KEY);
    if (raw) {
      const n = parseInt(raw, 10);
      if (!Number.isNaN(n) && n > 0) return n;
    }
  } catch {
    // ignore
  }
  return 1;
}

function loadShouldShowTutorial(): boolean {
  try {
    return localStorage.getItem(STORAGE_TUTORIAL_SEEN_KEY) !== '1';
  } catch {
    return true;
  }
}

export default function App() {
  const [lang, setLang] = useState<LanguageCode>(loadStoredLang);
  const [isLoading, setIsLoading] = useState(true);
  const [showTutorial, setShowTutorial] = useState<boolean>(loadShouldShowTutorial);
  const [activeTab, setActiveTab] = useState<ActiveTab>('calculator');
  const [mobilePane, setMobilePane] = useState<'builder' | 'ticket'>('builder');
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 1024px)').matches
      : true
  );
  const [tariffs, setTariffs] = useState<TariffConfig>(loadStoredTariffs);
  const [history, setHistory] = useState<SavedQuote[]>(loadStoredHistory);
  const [folioCounter, setFolioCounter] = useState<number>(loadNextFolioCounter);
  const [quoteInput, setQuoteInput] = useState<QuoteInput>(() =>
    createInitialQuoteInput(loadNextFolioCounter(), loadStoredLang())
  );
  const [justSaved, setJustSaved] = useState(false);

  const t = getTranslations(lang);

  useEffect(() => {
    const mql = window.matchMedia('(min-width: 1024px)');
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    setIsDesktop(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_TARIFFS_KEY, JSON.stringify(tariffs));
    } catch {
      // ignore
    }
  }, [tariffs]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(history));
    } catch {
      // ignore
    }
  }, [history]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_FOLIO_COUNTER_KEY, String(folioCounter));
    } catch {
      // ignore
    }
  }, [folioCounter]);

  const breakdown = useMemo(
    () => calculateQuote(quoteInput, tariffs, lang),
    [quoteInput, tariffs, lang]
  );

  const handleLanguageChange = (nextLang: LanguageCode) => {
    const prevPresets = getProjectPresets(lang);
    const nextPresets = getProjectPresets(nextLang);
    const prevPreset = prevPresets.find(
      (p) => p.id === quoteInput.projectCategory
    );
    const nextPreset = nextPresets.find(
      (p) => p.id === quoteInput.projectCategory
    );

    setLang(nextLang);

    if (
      prevPreset &&
      nextPreset &&
      quoteInput.projectTitle.trim() === prevPreset.defaultProjectTitle
    ) {
      setQuoteInput((prev) => ({
        ...prev,
        projectTitle: nextPreset.defaultProjectTitle,
      }));
    }
  };

  const handleInputChange = (patch: Partial<QuoteInput>) => {
    setQuoteInput((prev) => ({ ...prev, ...patch }));
  };

  const handleApplyPreset = (category: ProjectCategory) => {
    const presets = getProjectPresets(lang);
    const preset = presets.find((p) => p.id === category);
    if (!preset) return;
    setQuoteInput((prev) => ({
      ...prev,
      projectCategory: category,
      projectTitle: preset.defaultProjectTitle,
      batteries: preset.batteries,
      extraSiteHours: preset.extraSiteHours,
      deliveryType: preset.deliveryType,
      editedPhotos: preset.editedPhotos,
      include360Panorama: preset.include360Panorama,
      zoneRisk: preset.zoneRisk,
    }));
  };

  const handleQuickCurrencySwitch = (currency: CurrencyCode) => {
    const preset = getDefaultTariffsForCurrency(currency);
    setTariffs((prev) => ({
      ...preset,
      pilotName: prev.pilotName,
      pilotBrand: prev.pilotBrand,
      pilotPhone: prev.pilotPhone,
      droneModel: prev.droneModel,
    }));
  };

  const handleNewQuote = () => {
    const nextCounter = folioCounter + 1;
    setFolioCounter(nextCounter);
    setQuoteInput(createInitialQuoteInput(nextCounter, lang));
    setActiveTab('calculator');
    setMobilePane('builder');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveToHistory = () => {
    const existingIdx = history.findIndex(
      (item) => item.input.folio === quoteInput.folio
    );
    const entry: SavedQuote = {
      id: existingIdx >= 0 ? history[existingIdx].id : `${Date.now()}`,
      createdAt: new Date().toISOString(),
      input: quoteInput,
      total: breakdown.total,
      currency: tariffs.currency,
    };

    if (existingIdx >= 0) {
      const updated = [...history];
      updated[existingIdx] = entry;
      setHistory(updated);
    } else {
      setHistory([entry, ...history]);
    }

    setJustSaved(true);
    window.setTimeout(() => setJustSaved(false), 2000);
  };

  const handleLoadFromHistory = (loadedInput: QuoteInput) => {
    setQuoteInput(loadedInput);
    setActiveTab('calculator');
    setMobilePane('builder');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteFromHistory = (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  };

  const handleMobileNavigate = (
    tab: ActiveTab,
    pane?: 'builder' | 'ticket'
  ) => {
    setActiveTab(tab);
    if (pane) {
      setMobilePane(pane);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCloseTutorial = () => {
    setShowTutorial(false);
    try {
      localStorage.setItem(STORAGE_TUTORIAL_SEEN_KEY, '1');
    } catch {
      // ignore
    }
  };

  const mobileScreenKey =
    activeTab === 'calculator' ? mobilePane : activeTab;

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {isLoading && (
          <LoadingScreen
            lang={lang}
            onComplete={() => setIsLoading(false)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!isLoading && showTutorial && (
          <WelcomeScreen lang={lang} onClose={handleCloseTutorial} />
        )}
      </AnimatePresence>

      <div className="min-h-screen flex flex-col bg-[#080B10] text-slate-100">
        <TopBar
          activeTab={activeTab}
          onSelectTab={(tab) => handleMobileNavigate(tab)}
          onNewQuote={handleNewQuote}
          historyCount={history.length}
          currency={tariffs.currency}
          onCurrencyChange={handleQuickCurrencySwitch}
          lang={lang}
          onLanguageChange={handleLanguageChange}
          onShowWelcome={() => setShowTutorial(true)}
        />

        <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-24 lg:py-9">
          {isDesktop ? (
            <AnimatePresence mode="wait">
              {activeTab === 'calculator' && (
                <motion.div
                  key="desktop-calculator"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-7"
                >
                  <div>
                    <h1 className="text-3xl font-display font-bold tracking-tight text-slate-50 text-balance">
                      {t.hero.title}
                    </h1>
                    <p className="mt-1 text-sm text-slate-400 max-w-2xl">
                      {t.hero.subtitle}
                    </p>
                  </div>

                  <div className="grid grid-cols-12 gap-8 items-start">
                    <div className="col-span-7">
                      <MissionBuilder
                        input={quoteInput}
                        onChange={handleInputChange}
                        onApplyPreset={handleApplyPreset}
                        tariffs={tariffs}
                        breakdown={breakdown}
                        lang={lang}
                      />
                    </div>

                    <div className="col-span-5">
                      <QuotePreview
                        input={quoteInput}
                        breakdown={breakdown}
                        tariffs={tariffs}
                        lang={lang}
                        onSaveToHistory={handleSaveToHistory}
                        justSaved={justSaved}
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'tariffs' && (
                <motion.div
                  key="desktop-tariffs"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                >
                  <TariffSettings
                    tariffs={tariffs}
                    lang={lang}
                    onLanguageChange={handleLanguageChange}
                    onChange={setTariffs}
                    onBackToCalculator={() =>
                      handleMobileNavigate('calculator', 'builder')
                    }
                  />
                </motion.div>
              )}

              {activeTab === 'history' && (
                <motion.div
                  key="desktop-history"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                >
                  <QuoteHistory
                    quotes={history}
                    tariffs={tariffs}
                    lang={lang}
                    onLoadQuote={handleLoadFromHistory}
                    onDeleteQuote={handleDeleteFromHistory}
                    onGoToCalculator={() =>
                      handleMobileNavigate('calculator', 'builder')
                    }
                  />
                </motion.div>
              )}
            </AnimatePresence>
          ) : (
            <AnimatePresence mode="wait">
              {mobileScreenKey === 'builder' && (
                <motion.div
                  key={`mobile-builder-${lang}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8, transition: { duration: 0.13 } }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-4"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <h1 className="text-xl sm:text-2xl font-display font-bold tracking-tight text-slate-50 text-balance">
                      {t.hero.title}
                    </h1>
                    <p className="mt-1 text-xs sm:text-sm text-slate-400">
                      {t.hero.subtitle}
                    </p>
                  </motion.div>

                  <MissionBuilder
                    input={quoteInput}
                    onChange={handleInputChange}
                    onApplyPreset={handleApplyPreset}
                    tariffs={tariffs}
                    breakdown={breakdown}
                    lang={lang}
                  />
                </motion.div>
              )}

              {mobileScreenKey === 'ticket' && (
                <motion.div
                  key={`mobile-ticket-${lang}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8, transition: { duration: 0.13 } }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-4"
                >
                  <motion.button
                    type="button"
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => handleMobileNavigate('calculator', 'builder')}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-400 hover:text-sky-300 cursor-pointer py-1"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    {t.hero.backToEdit}
                  </motion.button>

                  <QuotePreview
                    input={quoteInput}
                    breakdown={breakdown}
                    tariffs={tariffs}
                    lang={lang}
                    onSaveToHistory={handleSaveToHistory}
                    justSaved={justSaved}
                  />
                </motion.div>
              )}

              {mobileScreenKey === 'tariffs' && (
                <motion.div
                  key={`mobile-tariffs-${lang}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8, transition: { duration: 0.13 } }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                >
                  <TariffSettings
                    tariffs={tariffs}
                    lang={lang}
                    onLanguageChange={handleLanguageChange}
                    onChange={setTariffs}
                    onBackToCalculator={() =>
                      handleMobileNavigate('calculator', 'builder')
                    }
                  />
                </motion.div>
              )}

              {mobileScreenKey === 'history' && (
                <motion.div
                  key={`mobile-history-${lang}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8, transition: { duration: 0.13 } }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                >
                  <QuoteHistory
                    quotes={history}
                    tariffs={tariffs}
                    lang={lang}
                    onLoadQuote={handleLoadFromHistory}
                    onDeleteQuote={handleDeleteFromHistory}
                    onGoToCalculator={() =>
                      handleMobileNavigate('calculator', 'builder')
                    }
                  />
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </main>

        {/* Unified Mobile Thumb-Zone Bottom Navigation (< lg) */}
        <MobileBottomNav
          activeTab={activeTab}
          mobilePane={mobilePane}
          totalAmount={breakdown.total}
          currency={tariffs.currency}
          historyCount={history.length}
          lang={lang}
          onNavigate={handleMobileNavigate}
        />

        <footer className="hidden lg:block border-t border-white/[0.06] bg-[#080B10] py-5">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
            <span>{t.hero.footerLeft}</span>
            <span>{t.hero.footerRight}</span>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
