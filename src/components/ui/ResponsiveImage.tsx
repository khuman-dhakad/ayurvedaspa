import React from "react";
import manifest from "@/config/image-manifest.json";

type ImageManifestEntry = {
  width: number;
  height: number;
  widths: number[];
  avif: Record<string, string>;
  webp: Record<string, string>;
  fallback: string;
  blurDataURL: string;
};

const typedManifest = manifest as Record<string, ImageManifestEntry>;

export interface ResponsiveImageProps {
  imageKey: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
}

export function ResponsiveImage({
  imageKey,
  alt,
  sizes,
  priority = false,
  className = "",
  imgClassName = "",
}: ResponsiveImageProps) {
  const entry = typedManifest[imageKey];
  if (!entry) {
    return null;
  }

  const avifSrcSet = entry.widths.map((w) => `${entry.avif[String(w)]} ${w}w`).join(", ");
  const webpSrcSet = entry.widths.map((w) => `${entry.webp[String(w)]} ${w}w`).join(", ");

  return (
    <picture
      className={`block overflow-hidden bg-forest/10 ${className}`}
      style={{
        backgroundImage: `url(${entry.blurDataURL})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />
      <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
      <img
        src={entry.fallback}
        alt={alt}
        width={entry.width}
        height={entry.height}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "auto"}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </picture>
  );
}
