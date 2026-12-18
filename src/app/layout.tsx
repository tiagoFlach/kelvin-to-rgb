import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./components/navbar";
import { ThemeProvider } from "./components/theme-provider";
import { I18nProvider } from "@/i18n/i18n-provider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kelvin to RGB",
  description: "Convert Kelvin color temperature to RGB",
  keywords: ["kelvin", "rgb", "color", "temperature"],
  formatDetection: { telephone: false },
  authors: {
    name: "Tiago Lucas Flach",
    url: "https://github.com/tiagoFlach",
  },
};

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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <I18nProvider>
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
              </div>
            </div>
          </ThemeProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
