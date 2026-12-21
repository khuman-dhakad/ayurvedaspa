import React from "react";
import { type Locale, buildWhatsAppUrl, siteConfig } from "@/config/site";
import { SiteShell } from "@/components/layout/SiteShell";
import { Container, Section, SectionHeader } from "@/components/ui/Section";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import { Button } from "@/components/ui/Button";

export function AboutPageContent({ locale }: { locale: Locale }) {
  const isHi = locale === "hi";
  const prefix = isHi ? "/hi" : "";

  return (
    <SiteShell locale={locale} currentPath={`${prefix}/about/`}>
      <Section tone="forest" className="py-14 sm:py-20">
        <Container>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold">
            {isHi ? "हमारी कहानी · 2016 से भोपाल में" : "Our Story · Bhopal Since 2016"}
          </p>
          <h1 className="mt-3 max-w-3xl font-display-xl font-medium text-ivory">
            {isHi
              ? "केरल की प्रामाणिक आयुर्वेदिक परंपरा, भोपाल में"
              : "Classical Kerala Ayurveda in the heart of Bhopal"}
          </h1>
          <p className="mt-5 max-w-2xl text-base sm:text-lg text-ivory/85">
            {siteConfig.brand.tagline[locale]} — {siteConfig.brand.subBrand[locale]}.
          </p>
        </Container>
      </Section>

      <Section tone="ivory">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 lg:col-span-6 space-y-5 text-base leading-relaxed text-charcoal">
              <SectionHeader
                eyebrow={isHi ? "हमारा दृष्टिकोण" : "Philosophy"}
                title={
                  isHi
                    ? "जल्दबाज़ी से दूर, प्रकृति के अनुरूप उपचार"
                    : "Unhurried healing tailored to your Prakriti"
                }
              />
              <p>
                {isHi
                  ? "2016 में एम.पी. नगर ज़ोन-II में स्थापित आयुर्वेद का उद्देश्य भोपाल के निवासियों को एक ऐसा शांत आश्रय देना था जहाँ केरल की शास्त्रीय चिकित्साएं बिना किसी दिखावे या जल्दबाज़ी के उपलब्ध हों।"
                  : "Founded in 2016 in M.P. Nagar Zone-II, Ayurveda was created as a quiet antidote to noisy urban schedules—bringing Kottakkal-trained therapists, carved teakwood dronis, and small-batch herbal oils to Bhopal."}
              </p>
              <p>
                {isHi
                  ? "हमारे सभी तैलम और हर्बल चूर्ण पारंपरिक विधियों से तैयार किए जाते हैं और प्रत्येक अतिथि का सत्र एक संक्षिप्त वैद्य परामर्श से शुरू होता है।"
                  : "Every session begins with a warm tulsi-ginger infusion and a brief Dosha check so pressure, oil warmth, and post-care guidance align with how you feel that day."}
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Button
                  variant="forest"
                  href={buildWhatsAppUrl(
                    "Hello Ayurveda Bhopal, I would like to visit and book a consultation."
                  )}
                  external
                >
                  {isHi ? "परामर्श बुक करें" : "Book a Consultation"}
                </Button>
                <Button variant="outline" href="/therapists/">
                  {isHi ? "चिकित्सकों से मिलें" : "Meet Our Therapists"}
                </Button>
              </div>
            </div>
            <div className="min-w-0 lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden rounded-sm border border-gold/40">
                <ResponsiveImage
                  imageKey="about-sanctuary"
                  alt={isHi ? "आयुर्वेद भोपाल केंद्र" : "Ayurveda Bhopal sanctuary interior"}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="h-full w-full"
                />
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="sand" hairlineTop>
        <Container>
          <SectionHeader
            eyebrow={isHi ? "चार आधार स्तंभ" : "Four Pillars"}
            title={isHi ? "हमारी गुणवत्ता के मानक" : "Standards we never compromise on"}
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.whyChooseUs.map((item, idx) => (
              <div key={item.id} className="min-w-0 rounded-sm border border-gold/30 bg-ivory p-6">
                <span className="font-heading text-xl font-semibold text-gold-aa">0{idx + 1}</span>
                <h3 className="mt-2 font-display-md font-medium text-forest">
                  {item.title[locale]}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.description[locale]}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </SiteShell>
  );
}
