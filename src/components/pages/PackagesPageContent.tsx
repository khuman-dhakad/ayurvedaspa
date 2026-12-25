import React from "react";
import { Check } from "lucide-react";
import { type Locale, buildWhatsAppUrl, siteConfig } from "@/config/site";
import { SiteShell } from "@/components/layout/SiteShell";
import { Container, Section, SectionHeader } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export function PackagesPageContent({ locale }: { locale: Locale }) {
  const isHi = locale === "hi";
  const prefix = isHi ? "/hi" : "";

  return (
    <SiteShell locale={locale} currentPath={`${prefix}/packages/`}>
      <Section tone="forest" className="py-14 sm:py-20">
        <Container>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold-light">
            {isHi ? "पैकेज और मासिक मेंबरशिप" : "Retreats & Memberships"}
          </p>
          <h1 className="mt-3 max-w-3xl font-display-xl font-medium text-ivory">
            {isHi ? "खास पैकेज और मासिक मेंबरशिप" : "Curated Packages & Monthly Care"}
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-ivory/85">
            {isHi
              ? "गहरे आराम के लिए हाफ-डे पैकेज, कपल रिट्रीट पैकेज और नियमित सेहत के लिए मासिक वेलनेस मेंबरशिप।"
              : "Thoughtfully paired rituals and monthly Dinacharya plans with priority booking in M.P. Nagar."}
          </p>
        </Container>
      </Section>

      <Section tone="ivory">
        <Container>
          <div className="grid gap-6 lg:grid-cols-3">
            {siteConfig.packages.map((pkg) => (
              <article
                key={pkg.id}
                className={`flex min-w-0 flex-col rounded-sm border p-6 sm:p-8 ${
                  pkg.featured ? "border-gold bg-sand/70" : "border-gold/35 bg-ivory"
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs uppercase tracking-[0.16em] text-gold-aa">
                  <span>{pkg.duration[locale]}</span>
                  {pkg.featured && (
                    <span className="rounded-sm border border-gold/60 px-2 py-0.5 text-[11px] font-medium text-forest">
                      {isHi ? "सबसे लोकप्रिय" : "Most Chosen"}
                    </span>
                  )}
                </div>
                <h2 className="mt-3 font-display-md font-medium text-forest">{pkg.name[locale]}</h2>
                <p className="mt-1 text-sm text-muted">{pkg.subtitle[locale]}</p>

                <div className="mt-5 flex items-baseline gap-2.5 border-y border-gold/25 py-4">
                  <span className="font-heading text-3xl font-semibold text-forest">
                    {pkg.priceDisplay[locale]}
                  </span>
                  {pkg.originalPriceDisplay && (
                    <span className="text-sm text-muted line-through">
                      {pkg.originalPriceDisplay[locale]}
                    </span>
                  )}
                </div>

                <ul className="mt-5 flex-1 space-y-2.5 text-sm text-charcoal">
                  {pkg.includes[locale].map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-terracotta-aa"
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <Button
                    variant={pkg.featured ? "forest" : "outline"}
                    href={buildWhatsAppUrl(pkg.whatsappMessage)}
                    external
                    className="w-full"
                  >
                    {isHi ? "WhatsApp पर बुक करें" : "Book via WhatsApp"}
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="sand" hairlineTop>
        <Container>
          <SectionHeader
            eyebrow={isHi ? "गिफ्ट वाउचर" : "Gift Wellness"}
            title={isHi ? "अपनों के लिए सेहत और आराम का तोहफा" : "Gifting a calm hour"}
            subtitle={
              isHi
                ? "जन्मदिन, सालगिरह या खास मौकों के लिए हमारे एम.पी. नगर केंद्र या WhatsApp से गिफ्ट वाउचर लें।"
                : "Digital and printed sanctuary gift vouchers are available at our M.P. Nagar reception or via WhatsApp."
            }
          />
          <div className="mt-6">
            <Button
              variant="terracotta"
              href={buildWhatsAppUrl(
                isHi
                  ? "नमस्ते आयुर्वेद भोपाल, मुझे गिफ्ट वाउचर के बारे में जानकारी चाहिए।"
                  : "Hello Ayurveda Bhopal, I would like to enquire about a Gift Voucher."
              )}
              external
            >
              {isHi ? "WhatsApp पर गिफ्ट वाउचर पूछें" : "Request a Gift Voucher on WhatsApp"}
            </Button>
          </div>
        </Container>
      </Section>
    </SiteShell>
  );
}
