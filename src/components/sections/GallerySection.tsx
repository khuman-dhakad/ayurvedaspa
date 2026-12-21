"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { Maximize2 } from "lucide-react";
import type { GalleryItem, Locale } from "@/config/site";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

const Lightbox = dynamic(() => import("@/components/ui/Lightbox"), { ssr: false });

export function GallerySection({ items, locale }: { items: GalleryItem[]; locale: Locale }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <>
      <div className="columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
        {items.map((item, idx) => (
          <figure
            key={item.id}
            className="group relative break-inside-avoid overflow-hidden rounded-sm border border-gold/30 bg-sand/40"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`${locale === "hi" ? "बड़ा देखें:" : "View larger:"} ${item.caption[locale]}`}
              className="block w-full text-left focus-visible:outline-2 focus-visible:outline-gold"
            >
              <div className={item.aspect === "portrait" ? "aspect-[3/4]" : "aspect-[4/3]"}>
                <ResponsiveImage
                  imageKey={item.imageKey}
                  alt={item.alt[locale]}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="h-full w-full"
                  imgClassName="transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-2 bg-ivory px-4 py-3 text-sm text-forest">
                <span className="min-w-0 truncate font-medium">{item.caption[locale]}</span>
                <Maximize2 className="h-4 w-4 shrink-0 text-gold-aa" aria-hidden="true" />
              </figcaption>
            </button>
          </figure>
        ))}
      </div>

      {activeIndex !== null && (
        <Lightbox
          items={items}
          activeIndex={activeIndex}
          locale={locale}
          onClose={() => setActiveIndex(null)}
          onChangeIndex={setActiveIndex}
        />
      )}
    </>
  );
}
