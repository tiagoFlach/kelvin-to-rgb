import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "../globals.css";
import Footer from "../components/footer";
import { LanguageSuggestion } from "../components/language-suggestion";
import Navbar from "../components/navbar";
import { ThemeProvider } from "../components/theme-provider";
import { defaultLocale, locales, messages } from "@/i18n/config";
import { getContent } from "@/i18n/content";
import { I18nProvider } from "@/i18n/i18n-provider";
import { type LocaleParams, localeFromParams } from "@/i18n/params";
import {
  googleVerification,
  languageUrls,
  localeUrl,
  siteUrl,
} from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// Only the languages below exist; any other path is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({
    locale: locale === defaultLocale ? [] : [locale],
  }));
}

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const locale = localeFromParams(await params);
  const { title, description } = getContent(locale).meta;
  const url = localeUrl(locale);

  return {
    title,
    description,
    alternates: { canonical: url, languages: languageUrls },
    openGraph: {
      type: "website",
      siteName: messages[locale].siteName,
      title,
      description,
      url,
      locale,
      images: [{ url: `${siteUrl}/og.png`, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image" },
    verification: { google: googleVerification || undefined },
    formatDetection: { telephone: false },
    authors: {
      name: "Tiago Lucas Flach",
      url: "https://github.com/tiagoFlach",
    },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Use the whole screen of notched iPhones; the header, the content and the
  // full-screen preview add the safe-area insets themselves.
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export default async function RootLayout({
  children,
  params,
}: LocaleParams & { children: React.ReactNode }) {
  const locale = localeFromParams(await params);

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <I18nProvider locale={locale}>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <Navbar />
            <div className="safe-x safe-bottom">
              <div className="mx-auto mb-16 max-w-5xl px-3 sm:px-4">
                <main>{children}</main>
                <Footer locale={locale} />
              </div>
            </div>
            <LanguageSuggestion />
          </ThemeProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
