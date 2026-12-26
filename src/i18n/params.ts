import { defaultLocale, isLocale, type Locale } from "./config";

/** Props of the pages under app/[[...locale]]. */
export type LocaleParams = { params: Promise<{ locale?: string[] }> };

/** "/" is the default language; "/pt/" and the others name theirs. */
export function localeFromParams(params: { locale?: string[] }): Locale {
  const locale = params.locale?.[0];
  return isLocale(locale) ? locale : defaultLocale;
}
