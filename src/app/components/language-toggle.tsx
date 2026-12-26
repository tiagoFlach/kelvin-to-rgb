"use client";

import * as React from "react";
import Link from "next/link";
import { Check, Languages } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { localeNames, localePath, locales } from "@/i18n/config";
import { saveLocale, useI18n } from "@/i18n/i18n-provider";

export function LanguageToggle() {
  const { locale, messages } = useI18n();
  const t = messages.nav;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" title={t.changeLanguage}>
          <Languages />
          <span className="sr-only">{t.changeLanguage}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>{t.language}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {locales.map((code) => (
          <DropdownMenuItem key={code} asChild>
            <Link
              href={localePath(code)}
              lang={code}
              hrefLang={code}
              onClick={() => saveLocale(code)}
            >
              {localeNames[code]}
              {locale === code && <Check className="ml-auto" />}
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
