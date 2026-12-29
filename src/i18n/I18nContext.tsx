import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { Locale } from '../types/game';
import { TRANSLATIONS, type Translations } from './translations';

const STORAGE_KEY_INTERFACE = 'oddly:interface_locale';
const STORAGE_KEY_CONTENT = 'oddly:content_locale';
const STORAGE_KEY_CHOSEN = 'oddly:locale_chosen';

interface I18nContextValue {
  interfaceLocale: Locale;
  contentLocale: Locale;
  hasChosenLocale: boolean;
  t: Translations;
  setInitialLocale: (locale: Locale) => void;
  setInterfaceLocale: (locale: Locale) => void;
  setContentLocale: (locale: Locale) => void;
  suggestedLocale: Locale;
}

const I18nContext = createContext<I18nContextValue | null>(null);

function detectBrowserLocale(): Locale {
  if (typeof navigator === 'undefined') return 'en';
  const lang = (navigator.language || 'en').toLowerCase();
  return lang.startsWith('es') ? 'es' : 'en';
}

function readStoredLocale(key: string, fallback: Locale): Locale {
  try {
    const val = localStorage.getItem(key);
    return val === 'es' || val === 'en' ? val : fallback;
  } catch {
    return fallback;
  }
}

function readHasChosen(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY_CHOSEN) === '1';
  } catch {
    return false;
  }
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const suggestedLocale = useMemo(() => detectBrowserLocale(), []);
  const [interfaceLocale, setInterfaceState] = useState<Locale>(() =>
    readStoredLocale(STORAGE_KEY_INTERFACE, suggestedLocale)
  );
  const [contentLocale, setContentState] = useState<Locale>(() =>
    readStoredLocale(STORAGE_KEY_CONTENT, suggestedLocale)
  );
  const [hasChosenLocale, setHasChosenLocale] = useState<boolean>(() => readHasChosen());

  useEffect(() => {
    document.documentElement.lang = interfaceLocale;
  }, [interfaceLocale]);

  const setInterfaceLocale = useCallback((locale: Locale) => {
    setInterfaceState(locale);
    try {
      localStorage.setItem(STORAGE_KEY_INTERFACE, locale);
    } catch {
      // Storage unavailable (private mode)
    }
  }, []);

  const setContentLocale = useCallback((locale: Locale) => {
    setContentState(locale);
    try {
      localStorage.setItem(STORAGE_KEY_CONTENT, locale);
    } catch {
      // Storage unavailable
    }
  }, []);

  const setInitialLocale = useCallback(
    (locale: Locale) => {
      setInterfaceLocale(locale);
      setContentLocale(locale);
      setHasChosenLocale(true);
      try {
        localStorage.setItem(STORAGE_KEY_CHOSEN, '1');
      } catch {
        // Storage unavailable
      }
    },
    [setInterfaceLocale, setContentLocale]
  );

  const value = useMemo<I18nContextValue>(
    () => ({
      interfaceLocale,
      contentLocale,
      hasChosenLocale,
      t: TRANSLATIONS[interfaceLocale],
      setInitialLocale,
      setInterfaceLocale,
      setContentLocale,
      suggestedLocale,
    }),
    [
      interfaceLocale,
      contentLocale,
      hasChosenLocale,
      setInitialLocale,
      setInterfaceLocale,
      setContentLocale,
      suggestedLocale,
    ]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used inside I18nProvider');
  }
  return ctx;
}
