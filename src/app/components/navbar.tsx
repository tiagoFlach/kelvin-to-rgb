"use client";

import Link from "next/link";
import { Button } from "../../components/ui/button";
import { SiGithub } from "react-icons/si";
import { ModeToggle } from "./mode-toggle";
import { LanguageToggle } from "./language-toggle";
import { useI18n } from "@/i18n/i18n-provider";

const Navbar = () => {
  const { messages } = useI18n();
  const t = messages.nav;

  return (
    <header className="safe-x bg-background/80 supports-[backdrop-filter]:bg-background/60 sticky inset-x-0 top-0 isolate z-10 mb-6 flex shrink-0 items-center gap-2 border-b backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-5xl items-center px-3 sm:px-4">
        <div className="flex w-full items-center justify-between">
          <h1 className="my-auto font-bold">{messages.siteName}</h1>

          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" asChild>
              <Link
                href="https://github.com/tiagoFlach/kelvin-to-rgb"
                title={t.github}
              >
                <SiGithub />
                <span className="sr-only">{t.github}</span>
              </Link>
            </Button>

            <LanguageToggle />

            <ModeToggle />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
