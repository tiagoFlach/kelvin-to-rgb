import Link from "next/link";
import { type Locale, localeNames, localePath, locales } from "@/i18n/config";

/** Plain links to every language, which search engines can follow. */
export default function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="mt-8">
      <ul className="text-muted-foreground flex flex-wrap justify-center gap-x-5 text-sm">
        {locales.map((code) => (
          <li key={code}>
            <Link
              href={localePath(code)}
              lang={code}
              hrefLang={code}
              aria-current={code === locale ? "page" : undefined}
              className="hover:text-foreground aria-[current]:text-foreground inline-block py-2 underline-offset-4 hover:underline"
            >
              {localeNames[code]}
            </Link>
          </li>
        ))}
      </ul>
    </footer>
  );
}
