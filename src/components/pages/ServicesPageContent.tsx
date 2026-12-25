import React from "react";
import { type Locale, siteConfig } from "@/config/site";
import { SiteShell } from "@/components/layout/SiteShell";
import { Container, Section } from "@/components/ui/Section";
import { ServiceCard } from "@/components/ui/Card";

export function ServicesPageContent({ locale }: { locale: Locale }) {
  const isHi = locale === "hi";
  const prefix = isHi ? "/hi" : "";

  return (
    <SiteShell locale={locale} currentPath={`${prefix}/services/`}>
      <Section tone="forest" className="py-14 sm:py-20">
        <Container>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold-light">
            {isHi ? "सभी आयुर्वेदिक सेवाएं" : "Complete Therapy Menu"}
          </p>
          <h1 className="mt-3 max-w-3xl font-display-xl font-medium text-ivory">
            {isHi ? "केरल आयुर्वेद और पंचकर्म उपचार" : "Ayurvedic Therapies & Rituals"}
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-ivory/85">
            {isHi
              ? "भोपाल के एम.पी. नगर में अभ्यंग, शिरोधारा, पंचकर्म और कपल रिट्रीट पैकेज की पूरी सूची।"
              : "From classical Abhyanga and Brahmi Shirodhara to multi-day Panchakarma programs in M.P. Nagar, Bhopal."}
          </p>
        </Container>
      </Section>

      <Section tone="ivory">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {siteConfig.services.map((service) => (
              <ServiceCard key={service.slug} service={service} locale={locale} />
            ))}
          </div>
          <p className="mt-10 rounded-sm border border-gold/30 bg-sand/50 p-4 text-xs leading-relaxed text-muted">
            {siteConfig.disclaimer[locale]}
          </p>
        </Container>
      </Section>
    </SiteShell>
  );
}
