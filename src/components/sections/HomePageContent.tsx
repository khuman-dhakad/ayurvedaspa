import React from "react";
import Link from "next/link";
import { ArrowRight, Check, Clock, MapPin, MessageCircle, Phone, Star } from "lucide-react";
import { type Locale, buildWhatsAppUrl, siteConfig } from "@/config/site";
import { SiteShell } from "@/components/layout/SiteShell";
import { Container, Section, SectionHeader } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { ServiceCard } from "@/components/ui/Card";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import { Accordion } from "@/components/ui/Accordion";
import { MandalaCorner } from "@/components/ui/Ornaments";
import { GallerySection } from "@/components/sections/GallerySection";
import { LazyMap } from "@/components/sections/LazyMap";

export function HomePageContent({ locale }: { locale: Locale }) {
  const isHi = locale === "hi";
  const prefix = isHi ? "/hi" : "";
  const featuredServices = siteConfig.services.filter((s) => s.featured);
  const heroWhatsapp = buildWhatsAppUrl(
    isHi
      ? "नमस्ते आयुर्वेद भोपाल, मुझे एक उपचार सत्र बुक करना है।"
      : "Hello Ayurveda Bhopal, I would like to book an Ayurvedic therapy session."
  );

  const faqItems = siteConfig.faqs.map((f) => ({
    id: f.id,
    question: f.question[locale],
    answer: f.answer[locale],
  }));

  return (
    <SiteShell locale={locale} currentPath={isHi ? "/hi/" : "/"} transparentHeader>
      {/* 1 & 2. Full-bleed Hero + Trust Strip */}
      <section className="relative -mt-16 sm:-mt-20 flex min-h-[86svh] items-end bg-forest-deep pt-28 pb-12 sm:pt-36 sm:pb-16 text-ivory overflow-hidden">
        <div className="absolute inset-0">
          <ResponsiveImage
            imageKey="hero"
            alt={
              isHi
                ? "आयुर्वेद भोपाल का शांत केरल शैली उपचार कक्ष"
                : "Serene Kerala-style Ayurvedic treatment suite at Ayurveda Bhopal"
            }
            sizes="100vw"
            priority
            className="h-full w-full"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-forest-deep/95 via-forest-deep/75 to-forest-deep/55"
            aria-hidden="true"
          />
        </div>
        <MandalaCorner className="absolute right-0 top-16 text-gold opacity-40" />

        <Container className="relative z-10">
          <div className="max-w-3xl min-w-0">
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-gold-light">
              {isHi ? "एम.पी. नगर, ज़ोन-2 · भोपाल" : "M.P. Nagar, Zone-II · Bhopal"}
            </p>
            <h1 className="mt-4 font-display-xl font-medium text-ivory">
              {siteConfig.brand.tagline[locale]}
            </h1>
            <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-ivory/90">
              {isHi
                ? "भोपाल के दिल में प्रामाणिक केरल आयुर्वेद। गुनगुने औषधीय तेल और प्रशिक्षित थेरेपिस्ट के साथ शांत और निजी माहौल में उपचार का अनुभव।"
                : "Authentic Kerala Ayurveda in the heart of Bhopal—warm herb-infused oils, unhurried Abhyanga & Shirodhara rituals, and Kerala-trained practitioners."}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <Button variant="terracotta" href={heroWhatsapp} external>
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{isHi ? "WhatsApp पर बुक करें" : "Book on WhatsApp"}</span>
              </Button>
              <Button variant="outlineLight" href={siteConfig.contact.phoneHref}>
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>
                  {isHi ? "कॉल करें: " : "Call "}
                  {siteConfig.contact.phoneDisplay}
                </span>
              </Button>
            </div>
          </div>

          {/* Trust strip */}
          <dl className="mt-12 grid grid-cols-1 gap-4 border-t border-ivory/20 pt-6 sm:grid-cols-3 sm:gap-8">
            {siteConfig.trustMetrics.map((item) => (
              <div key={item.value.en} className="min-w-0">
                <dt className="text-xs uppercase tracking-[0.16em] text-ivory/75">
                  {item.label[locale]}
                </dt>
                <dd className="mt-1 font-heading text-2xl sm:text-3xl font-semibold text-gold">
                  {item.value[locale]}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* 3. Signature Treatments */}
      <Section id="treatments" tone="ivory" ariaLabelledBy="treatments-heading">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              id="treatments-heading"
              eyebrow={isHi ? "हमारे प्रमुख उपचार" : "Signature Treatments"}
              title={isHi ? "केरल के पारंपरिक आयुर्वेदिक उपचार" : "Classical Kerala & Ayurvedic Rituals"}
              subtitle={
                isHi
                  ? "आपकी सेहत के हिसाब से गुनगुने औषधीय तेल से किए जाने वाले आरामदायक उपचार।"
                  : "Unhurried, Prakriti-aware therapies using warm small-batch herbal Tailam."
              }
            />
            <Link
              href={`${prefix}/services/`}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 text-sm font-medium text-forest hover:text-terracotta-aa transition-colors"
            >
              <span>{isHi ? "सभी 8 सेवाएं देखें" : "View all 8 therapies"}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredServices.map((service) => (
              <ServiceCard key={service.slug} service={service} locale={locale} />
            ))}
          </div>
        </Container>
      </Section>

      {/* 4. Why Choose Us (Asymmetric editorial layout) */}
      <Section id="why-us" tone="sand" hairlineTop ariaLabelledBy="why-heading">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="min-w-0 lg:col-span-5">
              <div className="aspect-[4/3] overflow-hidden rounded-sm border border-gold/40">
                <ResponsiveImage
                  imageKey="about-sanctuary"
                  alt={
                    isHi
                      ? "आयुर्वेद भोपाल का शांत स्वागत कक्ष"
                      : "Tranquil reception and herbal apothecary at Ayurveda Bhopal"
                  }
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="h-full w-full"
                />
              </div>
              <p className="mt-3 text-xs uppercase tracking-[0.16em] text-gold-aa">
                {isHi
                  ? "प्लॉट 12, ज़ोन-2, एम.पी. नगर · रोज़ाना खुला"
                  : "Plot 12, Zone-II, M.P. Nagar · Open 7 Days"}
              </p>
            </div>

            <div className="min-w-0 lg:col-span-7">
              <SectionHeader
                id="why-heading"
                eyebrow={isHi ? "हमारी खासियत" : "Why Ayurveda Bhopal"}
                title={
                  isHi
                    ? "यहाँ मिलता है शांत आयुर्वेदिक माहौल, जल्दबाज़ी वाला सैलून नहीं"
                    : "A quiet healing sanctuary, not a hurried salon"
                }
              />
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                {siteConfig.whyChooseUs.map((pillar, index) => (
                  <div key={pillar.id} className="min-w-0 border-t border-gold/40 pt-4">
                    <span className="font-heading text-sm font-semibold tracking-widest text-gold-aa">
                      0{index + 1}
                    </span>
                    <h3 className="mt-1 font-display-md font-medium text-forest">
                      {pillar.title[locale]}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {pillar.description[locale]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* 5. Process / What to Expect */}
      <Section id="process" tone="ivory" ariaLabelledBy="process-heading">
        <Container>
          <SectionHeader
            id="process-heading"
            eyebrow={isHi ? "कैसा अनुभव रहेगा" : "What to Expect"}
            title={isHi ? "आने से लेकर आराम तक चार आसान चरण" : "Four calm steps from arrival to rest"}
            subtitle={
              isHi
                ? "हर सत्र बिना किसी जल्दबाज़ी के आपकी सुविधा और ज़रूरत के अनुसार चलता है।"
                : "Every appointment follows a calm, predictable rhythm designed around your comfort."
            }
          />
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.processSteps.map((item) => (
              <li
                key={item.step}
                className="min-w-0 rounded-sm border border-gold/30 bg-sand/40 p-6"
              >
                <span className="inline-block font-heading text-2xl font-semibold text-gold-aa">
                  {item.step}
                </span>
                <h3 className="mt-2 font-display-md font-medium text-forest">
                  {item.title[locale]}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {item.description[locale]}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* 6. Packages & Memberships */}
      <Section id="packages" tone="forest" ariaLabelledBy="packages-heading">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              id="packages-heading"
              light
              eyebrow={isHi ? "पैकेज और मेंबरशिप" : "Packages & Memberships"}
              title={isHi ? "गहरे आराम और मासिक देखभाल के पैकेज" : "Curated Retreats & Monthly Care"}
              subtitle={
                isHi
                  ? "नियमित सेहत देखभाल या खास अवसरों के लिए तैयार किए गए आयुर्वेदिक पैकेज।"
                  : "Thoughtfully combined therapies for deeper restoration and steady monthly wellbeing."
              }
            />
            <Link
              href={`${prefix}/packages/`}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 text-sm font-medium text-gold-light hover:text-ivory transition-colors"
            >
              <span>{isHi ? "सभी पैकेज देखें" : "Compare all packages"}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {siteConfig.packages.map((pkg) => (
              <article
                key={pkg.id}
                className={`flex min-w-0 flex-col rounded-sm border p-6 sm:p-8 ${
                  pkg.featured
                    ? "border-gold bg-forest-soft/80"
                    : "border-ivory/20 bg-forest-deep/60"
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs uppercase tracking-[0.16em] text-gold-light">
                  <span>{pkg.duration[locale]}</span>
                  {pkg.featured && (
                    <span className="rounded-sm border border-gold-light/60 px-2 py-0.5 text-[11px] text-gold-light">
                      {isHi ? "सबसे लोकप्रिय" : "Most Chosen"}
                    </span>
                  )}
                </div>
                <h3 className="mt-3 font-display-md font-medium text-ivory">{pkg.name[locale]}</h3>
                <p className="mt-1 text-sm text-ivory/80">{pkg.subtitle[locale]}</p>

                <div className="mt-5 flex items-baseline gap-2.5 border-y border-ivory/15 py-4">
                  <span className="font-heading text-3xl font-semibold text-gold-light">
                    {pkg.priceDisplay[locale]}
                  </span>
                  {pkg.originalPriceDisplay && (
                    <span className="text-sm text-ivory/80 line-through">
                      {pkg.originalPriceDisplay[locale]}
                    </span>
                  )}
                </div>

                <ul className="mt-5 flex-1 space-y-2.5 text-sm text-ivory/85">
                  {pkg.includes[locale].map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <Button
                    variant={pkg.featured ? "terracotta" : "outlineLight"}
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

      {/* 7. Testimonials */}
      <Section id="testimonials" tone="sand" ariaLabelledBy="testimonials-heading">
        <Container>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              id="testimonials-heading"
              eyebrow={isHi ? "मेहमानों के रिव्यू" : "Guest Stories"}
              title={
                isHi ? "भोपाल के मेहमानों का भरोसा" : "Trusted across Bhopal for calm, authentic care"
              }
            />
            <div className="inline-flex shrink-0 items-center gap-3 rounded-sm border border-gold/45 bg-ivory px-4 py-2.5">
              <div className="flex items-center gap-0.5 text-terracotta-aa" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <span className="text-sm font-medium text-forest">
                {isHi ? "4.9 / 5 · Google (420+ रिव्यू)" : "4.9 / 5 · Google (420+)"}
              </span>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {siteConfig.testimonials.map((t) => (
              <blockquote
                key={t.id}
                className="flex min-w-0 flex-col justify-between rounded-sm border border-gold/30 bg-ivory p-6 sm:p-7"
              >
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-gold-aa">
                    {t.service[locale]}
                  </p>
                  <p className="mt-3 text-base leading-relaxed text-charcoal">
                    “{t.quote[locale]}”
                  </p>
                </div>
                <footer className="mt-5 flex items-center justify-between gap-2 border-t border-gold/25 pt-4 text-sm">
                  <div>
                    <cite className="not-italic font-medium text-forest">{t.name[locale]}</cite>
                    <span className="block text-xs text-muted">{t.area[locale]}</span>
                  </div>
                  <span className="text-xs text-muted">{t.dateLabel[locale]}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </Container>
      </Section>

      {/* 8. Therapists */}
      <Section id="therapists" tone="ivory" hairlineTop ariaLabelledBy="therapists-heading">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              id="therapists-heading"
              eyebrow={isHi ? "हमारी थेरेपिस्ट टीम" : "Our Practitioners"}
              title={
                isHi
                  ? "केरल से प्रशिक्षित वैद्य और अनुभवी थेरेपिस्ट"
                  : "Kerala-trained Vaidya & senior therapists"
              }
            />
            <Link
              href="/therapists/"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 text-sm font-medium text-forest hover:text-terracotta-aa transition-colors"
            >
              <span>{isHi ? "पूरी टीम देखें" : "Meet the full team"}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.therapists.map((person) => (
              <article
                key={person.id}
                className="flex min-w-0 flex-col overflow-hidden rounded-sm border border-gold/30 bg-sand/30"
              >
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <ResponsiveImage
                    imageKey={person.imageKey}
                    alt={`${isHi ? person.nameHi : person.name} — ${person.role[locale]}`}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="h-full w-full"
                  />
                </div>
                <div className="min-w-0 flex-1 p-5">
                  <h3 className="font-display-md font-medium text-forest">
                    {isHi ? person.nameHi : person.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-terracotta-aa">
                    {person.role[locale]}
                  </p>
                  <p className="mt-2 text-xs text-muted">{person.credentials[locale]}</p>
                  <p className="mt-1 text-xs text-muted">
                    {person.experienceYears}+ {isHi ? "वर्ष का अनुभव" : "yrs experience"} ·{" "}
                    {person.lineage[locale]}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      {/* 9. Gallery (Masonry + Lazy Lightbox) */}
      <Section id="gallery" tone="sand" ariaLabelledBy="gallery-heading">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              id="gallery-heading"
              eyebrow={isHi ? "स्पा की झलक" : "Inside the Sanctuary"}
              title={
                isHi
                  ? "सागौन के कमरे, तांबे के बर्तन और शांत कोने"
                  : "Teakwood suites, copper vessels & calm corners"
              }
            />
            <Link
              href="/gallery/"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 text-sm font-medium text-forest hover:text-terracotta-aa transition-colors"
            >
              <span>{isHi ? "पूरी गैलरी देखें" : "Open full gallery"}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10">
            <GallerySection items={siteConfig.gallery} locale={locale} />
          </div>
        </Container>
      </Section>

      {/* 10. FAQ Accordion */}
      <Section id="faq" tone="ivory" ariaLabelledBy="faq-heading">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-4">
              <SectionHeader
                id="faq-heading"
                eyebrow={isHi ? "सवाल-जवाब" : "Questions & Etiquette"}
                title={isHi ? "आने से पहले जरूरी बातें" : "Preparing for your session"}
                subtitle={
                  isHi
                    ? "बुकिंग, पार्किंग, साफ-सफाई और मालिश से जुड़े आम सवालों के जवाब।"
                    : "Everything first-time guests in Bhopal ask before arriving."
                }
              />
              <div className="mt-6">
                <Button variant="outline" href="/faq/">
                  {isHi ? "सभी सवाल पढ़ें" : "Read all FAQs"}
                </Button>
              </div>
            </div>
            <div className="min-w-0 lg:col-span-8">
              <Accordion items={faqItems} />
            </div>
          </div>
        </Container>
      </Section>

      {/* 11. Final Booking CTA + Map + Hours */}
      <Section id="visit" tone="forest" ariaLabelledBy="visit-heading">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 lg:col-span-6 space-y-6">
              <SectionHeader
                id="visit-heading"
                light
                eyebrow={isHi ? "पता और बुकिंग" : "Visit & Book"}
                title={
                  isHi
                    ? "एम.पी. नगर में आज ही अपना स्लॉट बुक करें"
                    : "Reserve your quiet hour in M.P. Nagar"
                }
                subtitle={
                  isHi
                    ? "तुरंत समय जानने के लिए WhatsApp करें या हमारे रिसेप्शन पर कॉल करें।"
                    : "Message us on WhatsApp for instant slot availability, or call our front desk."
                }
              />

              <div className="space-y-3 text-sm text-ivory/90">
                <p className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                  <span>{siteConfig.contact.address[locale]}</span>
                </p>
                <p className="flex items-center gap-3">
                  <Clock className="h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                  <span>{siteConfig.contact.hours[locale]}</span>
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button variant="terracotta" href={heroWhatsapp} external>
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{isHi ? "WhatsApp पर बुक करें" : "Book on WhatsApp"}</span>
                </Button>
                <Button variant="outlineLight" href={`${prefix}/contact/`}>
                  {isHi ? "बुकिंग फॉर्म खोलें" : "Open Booking Form"}
                </Button>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-6">
              <LazyMap locale={locale} />
            </div>
          </div>
        </Container>
      </Section>
    </SiteShell>
  );
}
