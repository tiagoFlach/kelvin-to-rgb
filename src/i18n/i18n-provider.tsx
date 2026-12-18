"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { Messages } from "./messages/en";
import {
  defaultLocale,
  format,
  isLocale,
  type Locale,
  matchLocale,
  messages,
} from "./config";

const storageKey = "locale";

type I18nContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  messages: Messages;
  format: typeof format;
};

const I18nContext = createContext<I18nContextValue | null>(null);

/**
 * Client-side translations. The site is a static export, so the language is
 * chosen in the browser: the saved choice, otherwise the browser language.
 */
export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(defaultLocale);

  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read browser-only settings after hydration
    setLocaleState(isLocale(saved) ? saved : matchLocale(navigator.languages));
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = (next: Locale) => {
    localStorage.setItem(storageKey, next);
    setLocaleState(next);
  };

  return (
    <I18nContext.Provider
      value={{ locale, setLocale, messages: messages[locale], format }}
    >
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n(): I18nContextValue {
  const context = useContext(I18nContext);
  if (!context) throw new Error("useI18n must be used inside I18nProvider");
  return context;
}
