import type { Metadata } from "next";
import { type Locale, siteConfig } from "@/config/site";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://ayurveda-demo.in").replace(
  /\/$/,
  ""
);

export function buildMetadata({
  title,
  description,
  path,
  locale = "en",
  hiPath,
}: {
  title: string;
  description: string;
  path: string;
  locale?: Locale;
  hiPath?: string;
}): Metadata {
  const canonicalPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${SITE_URL}${canonicalPath}`;
  const alternates: Metadata["alternates"] = {
    canonical: canonicalUrl,
  };

  if (hiPath) {
    const enUrl = `${SITE_URL}${canonicalPath.replace(/^\/hi/, "") || "/"}`;
    const hiUrl = `${SITE_URL}${hiPath.startsWith("/") ? hiPath : `/${hiPath}`}`;
    alternates.languages = {
      "en-IN": enUrl,
      "hi-IN": hiUrl,
      "x-default": enUrl,
    };
  }

  return {
    title,
    description,
    alternates,
    openGraph: {
      type: "website",
      locale: locale === "hi" ? "hi_IN" : "en_IN",
      url: canonicalUrl,
      siteName: siteConfig.brand.name,
      title,
      description,
      images: [
        {
          url: `${SITE_URL}/images/og-default.png`,
          width: 1200,
          height: 630,
          alt: `${siteConfig.brand.name} — ${siteConfig.brand.tagline[locale]}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE_URL}/images/og-default.png`],
    },
  };
}
