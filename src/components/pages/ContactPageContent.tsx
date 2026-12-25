import React from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { type Locale, siteConfig } from "@/config/site";
import { SiteShell } from "@/components/layout/SiteShell";
import { Container, Section } from "@/components/ui/Section";
import { BookingForm } from "@/components/forms/BookingForm";
import { LazyMap } from "@/components/sections/LazyMap";

export function ContactPageContent({ locale }: { locale: Locale }) {
  const isHi = locale === "hi";
  const prefix = isHi ? "/hi" : "";

  return (
    <SiteShell locale={locale} currentPath={`${prefix}/contact/`}>
      <Section tone="forest" className="py-14 sm:py-20">
        <Container>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold-light">
            {isHi ? "अपॉइंटमेंट बुकिंग" : "Reservations & Enquiries"}
          </p>
          <h1 className="mt-3 max-w-3xl font-display-xl font-medium text-ivory">
            {isHi ? "एम.पी. नगर, भोपाल में अपना सत्र बुक करें" : "Book your session in M.P. Nagar"}
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-ivory/85">
            {isHi
              ? "नीचे दिया फॉर्म भरें—आपकी जानकारी सीधे WhatsApp संदेश में तैयार हो जाएगी, या आप हमें कॉल कर सकते हैं।"
              : "Fill in your preferred therapy and time below to prepare an instant WhatsApp booking, or call our front desk directly."}
          </p>
        </Container>
      </Section>

      <Section tone="sand">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <BookingForm locale={locale} />
            </div>

            <div className="min-w-0 lg:col-span-5 space-y-6">
              <div className="rounded-sm border border-gold/40 bg-ivory p-6 sm:p-8 space-y-4">
                <h2 className="font-display-md font-medium text-forest">
                  {isHi ? "संपर्क और समय" : "Sanctuary Details"}
                </h2>
                <div className="space-y-3 text-sm text-charcoal">
                  <p className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-terracotta-aa"
                      aria-hidden="true"
                    />
                    <span>{siteConfig.contact.address[locale]}</span>
                  </p>
                  <p className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-terracotta-aa" aria-hidden="true" />
                    <a
                      href={siteConfig.contact.phoneHref}
                      className="font-medium text-forest hover:underline"
                    >
                      {siteConfig.contact.phoneDisplay}
                    </a>
                  </p>
                  <p className="flex items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-terracotta-aa" aria-hidden="true" />
                    <a href={`mailto:${siteConfig.contact.email}`} className="hover:underline">
                      {siteConfig.contact.email}
                    </a>
                  </p>
                  <p className="flex items-center gap-3">
                    <Clock className="h-4 w-4 shrink-0 text-terracotta-aa" aria-hidden="true" />
                    <span>{siteConfig.contact.hours[locale]}</span>
                  </p>
                </div>
              </div>

              <div className="rounded-sm bg-forest p-2">
                <LazyMap locale={locale} />
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </SiteShell>
  );
}
