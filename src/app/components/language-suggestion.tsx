"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { type Locale, localePath, matchLocale, messages } from "@/i18n/config";
import { getSavedLocale, saveLocale, useI18n } from "@/i18n/i18n-provider";

/**
 * Offers the visitor's language when the page is in another one. It is a
 * suggestion, not a redirect, so search engines can read every language.
 */
export function LanguageSuggestion() {
  const { locale } = useI18n();
  const [preferred, setPreferred] = useState<Locale>(locale);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read browser-only settings after hydration
    setPreferred(getSavedLocale() ?? matchLocale(navigator.languages));
  }, []);

  if (preferred === locale) return null;

  const t = messages[preferred].suggestion;

  return (
    <aside
      lang={preferred}
      className="safe-x safe-bottom bg-background fixed inset-x-0 bottom-0 z-20 border-t"
    >
      <div className="mx-auto flex max-w-5xl items-center gap-2 px-3 py-2 text-sm sm:px-4">
        <p className="flex-1">{t.available}</p>
        <Button size="sm" asChild>
          <Link
            href={localePath(preferred)}
            hrefLang={preferred}
            onClick={() => saveLocale(preferred)}
          >
            {t.view}
          </Link>
        </Button>
        <Button
          variant="ghost"
          size="icon"
          title={t.close}
          onClick={() => {
            saveLocale(locale);
            setPreferred(locale);
          }}
        >
          <X />
          <span className="sr-only">{t.close}</span>
        </Button>
      </div>
    </aside>
  );
}
