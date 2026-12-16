import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";

import { DictionaryProvider } from "@/context/DictionaryContext";
import {
  DEFAULT_LOCALE,
  getDictionary,
} from "@/data/dictionary";

import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "600", "800"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-body",
  display: "swap",
});

const dictionary = getDictionary(DEFAULT_LOCALE);

export const metadata: Metadata = {
  title: dictionary.meta.title,
  description: dictionary.meta.description,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: LayoutProps<"/">): React.ReactElement {
  const locale = DEFAULT_LOCALE;
  const dir = locale === "ur" ? "rtl" : "ltr";

  return (
    <html
      lang={locale === "ur" ? "ur" : "en-GB"}
      dir={dir}
      className={`${manrope.variable} ${inter.variable} h-full`}
    >
      <body className="min-h-full">
        <DictionaryProvider dictionary={dictionary} locale={locale}>
          {children}
        </DictionaryProvider>
      </body>
    </html>
  );
}
