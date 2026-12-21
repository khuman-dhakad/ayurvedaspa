"use client";

import React, { useCallback, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryItem, Locale } from "@/config/site";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

interface LightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  locale: Locale;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export default function Lightbox({
  items,
  activeIndex,
  locale,
  onClose,
  onChangeIndex,
}: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStartX = useRef<number | null>(null);

  const goPrev = useCallback(() => {
    if (activeIndex === null) return;
    onChangeIndex((activeIndex - 1 + items.length) % items.length);
  }, [activeIndex, items.length, onChangeIndex]);

  const goNext = useCallback(() => {
    if (activeIndex === null) return;
    onChangeIndex((activeIndex + 1) % items.length);
  }, [activeIndex, items.length, onChangeIndex]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeIndex !== null && !dialog.open) {
      dialog.showModal();
    } else if (activeIndex === null && dialog.open) {
      dialog.close();
    }
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, goPrev, goNext]);

  if (activeIndex === null) return null;
  const current = items[activeIndex];
  if (!current) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-label={locale === "hi" ? "गैलरी लाइटबॉक्स" : "Gallery lightbox"}
      className="fixed inset-0 m-auto max-h-[92dvh] w-[min(94vw,64rem)] rounded-sm border border-gold/40 bg-forest-deep p-4 sm:p-6 text-ivory backdrop:bg-forest-deep/85"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const endX = e.changedTouches[0]?.clientX;
        if (typeof endX !== "number") return;
        const diff = touchStartX.current - endX;
        if (Math.abs(diff) > 45) {
          if (diff > 0) goNext();
          else goPrev();
        }
        touchStartX.current = null;
      }}
    >
      <div className="flex items-center justify-between gap-4 pb-3 border-b border-ivory/15">
        <p className="text-xs uppercase tracking-[0.18em] text-gold">
          {current.category[locale]} · {activeIndex + 1} / {items.length}
        </p>
        <button
          type="button"
          onClick={onClose}
          autoFocus
          aria-label={locale === "hi" ? "बंद करें" : "Close lightbox"}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm text-ivory hover:bg-ivory/10"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="relative mt-4 flex items-center justify-center">
        <button
          type="button"
          onClick={goPrev}
          aria-label={locale === "hi" ? "पिछली तस्वीर" : "Previous image"}
          className="absolute left-1 sm:left-3 z-10 inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-full bg-forest/85 text-ivory border border-gold/40 hover:bg-forest"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="max-h-[68dvh] w-full overflow-hidden rounded-sm">
          <ResponsiveImage
            imageKey={current.imageKey}
            alt={current.alt[locale]}
            sizes="(max-width: 768px) 92vw, 900px"
            className="mx-auto max-h-[68dvh] w-full"
            imgClassName="max-h-[68dvh] w-full object-contain"
          />
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label={locale === "hi" ? "अगली तस्वीर" : "Next image"}
          className="absolute right-1 sm:right-3 z-10 inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-full bg-forest/85 text-ivory border border-gold/40 hover:bg-forest"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <p className="mt-4 text-center text-sm text-ivory/85">{current.caption[locale]}</p>
    </dialog>
  );
}
