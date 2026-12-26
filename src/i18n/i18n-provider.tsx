"use client";

import { createContext, useContext } from "react";
import type { Messages } from "./messages/en";
import { format, isLocale, type Locale, messages } from "./config";

const storageKey = "locale";

/** Remembers the language the visitor chose. */
export function saveLocale(locale: Locale) {
  localStorage.setItem(storageKey, locale);
}

export function getSavedLocale(): Locale | null {
  const saved = localStorage.getItem(storageKey);
  return isLocale(saved) ? saved : null;
}

type I18nContextValue = {
  locale: Locale;
  messages: Messages;
  format: typeof format;
};

const I18nContext = createContext<I18nContextValue | null>(null);

/** Gives the client components the texts of the page's language. */
export function I18nProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  return (
    <I18nContext.Provider
      value={{ locale, messages: messages[locale], format }}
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
