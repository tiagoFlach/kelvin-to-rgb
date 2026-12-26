import { defaultLocale, type Locale, localePath, locales } from "@/i18n/config";

/** Public address of the site. Change it here when using another domain. */
export const siteUrl = "https://tiagoflach.github.io/kelvin-to-rgb";

export function localeUrl(locale: Locale): string {
  return siteUrl + localePath(locale);
}

/** The address of every language, for hreflang links and the sitemap. */
export const languageUrls: Record<string, string> = {
  ...Object.fromEntries(locales.map((locale) => [locale, localeUrl(locale)])),
  "x-default": localeUrl(defaultLocale),
};
