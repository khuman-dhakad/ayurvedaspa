import React from "react";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import type { Locale, ServiceItem } from "@/config/site";
import { ResponsiveImage } from "./ResponsiveImage";

export function ServiceCard({ service, locale }: { service: ServiceItem; locale: Locale }) {
  const href = locale === "hi" ? `/services/${service.slug}/` : `/services/${service.slug}/`;
  const exploreLabel = locale === "hi" ? "विस्तार से देखें" : "Explore therapy";

  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-sm border border-gold/30 bg-ivory transition-colors duration-200 hover:border-gold">
      <Link href={href} className="block aspect-[4/3] w-full overflow-hidden">
        <ResponsiveImage
          imageKey={service.imageKey}
          alt={service.name[locale]}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="h-full w-full"
          imgClassName="transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-6">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-gold-aa">
          {service.sanskritSubtitle[locale]}
        </p>
        <h3 className="mt-1.5 font-display-md font-medium text-forest">
          <Link href={href} className="hover:text-terracotta-aa transition-colors">
            {service.name[locale]}
          </Link>
        </h3>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
          {service.shortDescription[locale]}
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-gold/25 pt-4 text-sm">
          <span className="inline-flex items-center gap-1.5 text-muted">
            <Clock className="h-4 w-4 text-gold-aa" aria-hidden="true" />
            {service.duration[locale]}
          </span>
          <span className="font-medium text-forest">{service.priceDisplay[locale]}</span>
        </div>
        <Link
          href={href}
          className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-terracotta-aa hover:text-forest transition-colors"
        >
          <span>{exploreLabel}</span>
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}
