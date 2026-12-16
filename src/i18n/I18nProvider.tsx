import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  DEFAULT_LANGUAGE,
  STORAGE_KEY,
  detectLanguage,
  translate,
  withLangInHash,
  type MissingKeyHandler,
  type TranslateOptions,
} from './core';
import type { Language } from './types';

export interface I18nContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (namespace: string, key: string, options?: TranslateOptions) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

const reportMissing: MissingKeyHandler = (language, namespace, key) => {
  if (import.meta.env.DEV) {
    console.warn(`[i18n] Missing key "${namespace}:${key}" for language "${language}"`);
  }
};

export interface I18nProviderProps {
  children: ReactNode;
  /** Override initial detection (useful for tests). */
  initialLanguage?: Language;
}

export function I18nProvider({ children, initialLanguage }: I18nProviderProps) {
  const [language, setLanguageState] = useState<Language>(
    () => initialLanguage ?? detectLanguage(),
  );

  // Keep the URL `lang` param and persisted preference in sync with state.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore storage failures.
    }
    if (typeof window !== 'undefined') {
      const nextHash = withLangInHash(window.location.hash, language);
      if (nextHash !== window.location.hash) {
        window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}${nextHash}`);
      }
    }
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next);
  }, []);

  const t = useCallback(
    (namespace: string, key: string, options?: TranslateOptions) =>
      translate(language, namespace, key, options, reportMissing),
    [language],
  );

  const value = useMemo<I18nContextValue>(
    () => ({ language, setLanguage, t }),
    [language, setLanguage, t],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

/** Fallback value used when a component is rendered outside an I18nProvider
 * (e.g. isolated unit tests). It never persists or changes language. */
const FALLBACK_VALUE: I18nContextValue = {
  language: DEFAULT_LANGUAGE,
  setLanguage: () => undefined,
  t: (namespace, key, options) => translate(DEFAULT_LANGUAGE, namespace, key, options, reportMissing),
};

/** Access the i18n context. Falls back to English defaults outside an I18nProvider. */
export function useI18n(): I18nContextValue {
  return useContext(I18nContext) ?? FALLBACK_VALUE;
}

/** Convenience: translate from a namespace with a single call. */
export function useT(namespace: string) {
  const { t, language, setLanguage } = useI18n();
  const scoped = useCallback(
    (key: string, options?: TranslateOptions) => t(namespace, key, options),
    [t, namespace],
  );
  return { t: scoped, language, setLanguage };
}

/** Convenience: translate common strings (buttons like Close/Cancel/Save). */
export function useCommonT() {
  return useT('common');
}

export { DEFAULT_LANGUAGE };
