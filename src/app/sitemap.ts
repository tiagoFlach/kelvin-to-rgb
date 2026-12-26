import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { languageUrls, localeUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.map((locale) => ({
    url: localeUrl(locale),
    alternates: { languages: languageUrls },
  }));
}
