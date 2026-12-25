"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { type Locale, siteConfig, buildWhatsAppUrl } from "@/config/site";
import { LeafAccent } from "@/components/ui/Ornaments";

interface HeaderProps {
  locale: Locale;
  currentPath: string;
  transparentOnTop?: boolean;
}

const HI_SUPPORTED_PATHS = new Set(["/", "/services/", "/packages/", "/contact/", "/about/"]);

function getCounterpartHref(currentPath: string, targetLocale: Locale): string {
  const normalized = currentPath.endsWith("/") ? currentPath : `${currentPath}/`;
  if (targetLocale === "hi") {
    if (normalized === "/") return "/hi/";
    if (HI_SUPPORTED_PATHS.has(normalized)) return `/hi${normalized}`;
    return "/hi/";
  }
  if (normalized.startsWith("/hi/")) {
    const stripped = normalized.replace(/^\/hi/, "") || "/";
    return stripped;
  }
  return normalized;
}

export function Header({ locale, currentPath, transparentOnTop = false }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = Math.max(
        window.scrollY || 0,
        document.documentElement.scrollTop || 0,
        document.body.scrollTop || 0
      );
      setScrolled(y > 32);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("scroll", onScroll, { passive: true, capture: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("scroll", onScroll, { capture: true });
    };
  }, []);

  const openDrawer = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
    setDrawerOpen(false);
  };

  const isTransparent = transparentOnTop && !scrolled;
  const headerClasses = isTransparent
    ? "bg-transparent text-ivory border-b border-ivory/15"
    : "bg-ivory/95 text-forest border-b border-gold/30 backdrop-blur-sm shadow-xs";

  const enHref = getCounterpartHref(currentPath, "en");
  const hiHref = getCounterpartHref(currentPath, "hi");
  const bookWhatsapp = buildWhatsAppUrl(
    locale === "hi"
      ? "नमस्ते आयुर्वेद भोपाल, मैं अपॉइंटमेंट बुक करना चाहता/चाहती हूँ।"
      : "Hello Ayurveda Bhopal, I would like to book an appointment."
  );

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-colors duration-300 ${headerClasses}`}
      >
        <div className="mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link
            href={locale === "hi" ? "/hi/" : "/"}
            className="flex min-w-0 items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-gold"
          >
            <LeafAccent className={isTransparent ? "text-gold" : "text-forest"} />
            <div className="min-w-0">
              <span className="block font-heading text-xl sm:text-2xl font-semibold tracking-wide leading-none">
                {locale === "hi" ? siteConfig.brand.nameHi : siteConfig.brand.name}
              </span>
              <span
                className={`hidden sm:block text-[11px] uppercase tracking-[0.18em] ${
                  isTransparent ? "text-ivory/80" : "text-gold-aa"
                }`}
              >
                {locale === "hi" ? "एम.पी. नगर · भोपाल" : "M.P. Nagar · Bhopal"}
              </span>
            </div>
          </Link>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
            {siteConfig.nav.map((item) => {
              const href = locale === "hi" ? item.hiHref : item.href;
              const isActive = currentPath === href;
              return (
                <Link
                  key={item.href}
                  href={href}
                  aria-current={isActive ? "page" : undefined}
                  className={`text-sm font-medium tracking-wide transition-colors ${
                    isActive
                      ? isTransparent
                        ? "text-gold underline underline-offset-8"
                        : "text-terracotta-aa underline underline-offset-8"
                      : isTransparent
                        ? "text-ivory/90 hover:text-gold"
                        : "text-forest/85 hover:text-terracotta-aa"
                  }`}
                >
                  {item.label[locale]}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Language switcher */}
            <div
              className={`inline-flex items-center rounded-sm border text-xs font-medium ${
                isTransparent ? "border-ivory/35" : "border-gold/45"
              }`}
              role="group"
              aria-label="Language toggle"
            >
              <Link
                href={enHref}
                lang="en"
                aria-current={locale === "en" ? "true" : undefined}
                className={`px-2.5 py-1.5 min-h-[36px] inline-flex items-center transition-colors ${
                  locale === "en"
                    ? isTransparent
                      ? "bg-gold text-forest-deep font-semibold"
                      : "bg-forest text-ivory"
                    : isTransparent
                      ? "text-ivory/85 hover:text-ivory"
                      : "text-forest/80 hover:text-forest"
                }`}
              >
                EN
              </Link>
              <Link
                href={hiHref}
                lang="hi"
                aria-current={locale === "hi" ? "true" : undefined}
                className={`px-2.5 py-1.5 min-h-[36px] inline-flex items-center transition-colors ${
                  locale === "hi"
                    ? isTransparent
                      ? "bg-gold text-forest-deep font-semibold"
                      : "bg-forest text-ivory"
                    : isTransparent
                      ? "text-ivory/85 hover:text-ivory"
                      : "text-forest/80 hover:text-forest"
                }`}
              >
                हिं
              </Link>
            </div>

            <a
              href={siteConfig.contact.phoneHref}
              className={`hidden md:inline-flex min-h-[44px] items-center gap-1.5 rounded-sm px-3 text-sm font-medium transition-colors ${
                isTransparent
                  ? "text-ivory hover:text-gold"
                  : "text-forest hover:text-terracotta-aa"
              }`}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{siteConfig.contact.phoneDisplay}</span>
            </a>

            <a
              href={bookWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden sm:inline-flex min-h-[44px] items-center rounded-sm px-4 text-sm font-medium transition-colors ${
                isTransparent
                  ? "bg-ivory text-forest hover:bg-sand"
                  : "bg-forest text-ivory hover:bg-forest-soft"
              }`}
            >
              {locale === "hi" ? "WhatsApp बुकिंग" : "Book on WhatsApp"}
            </a>

            <button
              type="button"
              onClick={openDrawer}
              aria-label={locale === "hi" ? "मेनू खोलें" : "Open navigation menu"}
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-sm lg:hidden focus-visible:outline-2 focus-visible:outline-gold"
            >
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={dialogRef}
        id="mobile-nav-drawer"
        aria-label={locale === "hi" ? "मोबाइल नेविगेशन" : "Mobile navigation"}
        className="ayur-drawer"
        onCancel={(e) => {
          e.preventDefault();
          closeDrawer();
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeDrawer();
        }}
      >
        <div className="flex h-full flex-col justify-between p-6">
          <div>
            <div className="flex items-center justify-between border-b border-gold/30 pb-4">
              <div className="flex items-center gap-2">
                <LeafAccent className="text-gold" />
                <span className="font-heading text-2xl font-semibold text-ivory">
                  {locale === "hi" ? siteConfig.brand.nameHi : siteConfig.brand.name}
                </span>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                autoFocus
                aria-label={locale === "hi" ? "मेनू बंद करें" : "Close navigation menu"}
                className="inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-sm text-ivory hover:bg-ivory/10"
              >
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile menu" className="mt-6 flex flex-col gap-1">
              {siteConfig.nav.map((item) => {
                const href = locale === "hi" ? item.hiHref : item.href;
                return (
                  <Link
                    key={item.href}
                    href={href}
                    onClick={closeDrawer}
                    className="flex min-h-[48px] items-center border-b border-ivory/10 px-2 text-lg font-medium text-ivory/90 hover:text-gold"
                  >
                    {item.label[locale]}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="space-y-3 border-t border-gold/30 pt-5">
            <a
              href={bookWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[48px] w-full items-center justify-center rounded-sm bg-ivory px-4 text-sm font-medium text-forest"
            >
              {locale === "hi" ? "WhatsApp पर बुक करें" : "Book on WhatsApp"}
            </a>
            <a
              href={siteConfig.contact.phoneHref}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm border border-ivory/40 px-4 text-sm font-medium text-ivory"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{siteConfig.contact.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
