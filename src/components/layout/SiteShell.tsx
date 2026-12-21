import React from "react";
import type { Locale } from "@/config/site";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { MobileActionBar } from "./MobileActionBar";

export function SiteShell({
  locale,
  currentPath,
  transparentHeader = false,
  children,
}: {
  locale: Locale;
  currentPath: string;
  transparentHeader?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div lang={locale} className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-forest focus:px-4 focus:py-3 focus:text-sm focus:font-medium focus:text-ivory"
      >
        {locale === "hi" ? "मुख्य सामग्री पर जाएं" : "Skip to main content"}
      </a>
      <Header locale={locale} currentPath={currentPath} transparentOnTop={transparentHeader} />
      <main id="main-content" className="min-w-0 flex-1">
        {children}
      </main>
      <Footer locale={locale} />
      <MobileActionBar locale={locale} />
    </div>
  );
}
