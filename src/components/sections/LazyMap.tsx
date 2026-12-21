"use client";

import React, { useEffect, useRef, useState } from "react";
import { MapPin } from "lucide-react";
import { type Locale, siteConfig } from "@/config/site";

export function LazyMap({ locale }: { locale: Locale }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || shouldLoad) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "240px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoad]);

  return (
    <div
      ref={containerRef}
      className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-gold/40 bg-forest-soft/30"
    >
      {shouldLoad ? (
        <iframe
          title={
            locale === "hi" ? "आयुर्वेद भोपाल का गूगल मैप स्थान" : "Ayurveda Bhopal Google Map location"
          }
          src={siteConfig.contact.googleMapsEmbedUrl}
          className="h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          sandbox="allow-scripts allow-same-origin allow-popups"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center text-ivory/85">
          <MapPin className="h-7 w-7 text-gold" aria-hidden="true" />
          <p className="text-sm">{siteConfig.contact.address[locale]}</p>
          <button
            type="button"
            onClick={() => setShouldLoad(true)}
            className="min-h-[44px] rounded-sm border border-gold-light/60 px-4 py-2 text-xs font-medium uppercase tracking-wider text-gold-light hover:bg-ivory/10"
          >
            {locale === "hi" ? "मानचित्र लोड करें" : "Load Interactive Map"}
          </button>
        </div>
      )}
    </div>
  );
}
