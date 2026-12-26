import de from "./messages/de";
import en, { type Messages } from "./messages/en";
import es from "./messages/es";
import fr from "./messages/fr";
import pt from "./messages/pt";

export const locales = ["en", "pt", "es", "fr", "de"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** Language names in their own language, for the language menu. */
export const localeNames: Record<Locale, string> = {
  en: "English",
  pt: "Português",
  es: "Español",
  fr: "Français",
  de: "Deutsch",
};

export const messages: Record<Locale, Messages> = { en, pt, es, fr, de };

/** Path of a language's page: "/" for the default one, "/pt/" for others. */
export function localePath(locale: Locale): string {
  return locale === defaultLocale ? "/" : `/${locale}/`;
}

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && locales.includes(value as Locale);
}

/** Picks the first supported language from a list such as navigator.languages. */
export function matchLocale(preferred: readonly string[]): Locale {
  for (const tag of preferred) {
    const base = tag.toLowerCase().split("-")[0];
    if (isLocale(base)) return base;
  }
  return defaultLocale;
}

/** Replaces {name} placeholders with the given values. */
export function format(
  template: string,
  params: Record<string, string | number> = {},
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in params ? String(params[key]) : match,
  );
}
