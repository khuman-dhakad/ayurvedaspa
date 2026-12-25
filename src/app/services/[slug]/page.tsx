import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Check, Clock, MessageCircle, Phone } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";
import { buildMetadata, SITE_URL } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteShell } from "@/components/layout/SiteShell";
import { Container, Section } from "@/components/ui/Section";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import { Button } from "@/components/ui/Button";

export function generateStaticParams() {
  return siteConfig.services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = siteConfig.services.find((s) => s.slug === slug);
  if (!service) return {};
  return buildMetadata({
    title: `${service.name.en} in Bhopal`,
    description: service.shortDescription.en,
    path: `/services/${service.slug}/`,
  });
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = siteConfig.services.find((s) => s.slug === slug);
  if (!service) notFound();

  const whatsappUrl = buildWhatsAppUrl(
    `Hello Ayurveda Bhopal, I would like to book ${service.name.en} (${service.duration.en}).`
  );

  return (
    <SiteShell locale="en" currentPath={`/services/${service.slug}/`}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.name.en,
          description: service.description.en,
          provider: { "@id": `${SITE_URL}/#business` },
          areaServed: { "@type": "City", name: "Bhopal" },
          offers: {
            "@type": "Offer",
            priceCurrency: "INR",
            price: String(service.priceInr),
          },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services/` },
            {
              "@type": "ListItem",
              position: 3,
              name: service.name.en,
              item: `${SITE_URL}/services/${service.slug}/`,
            },
          ],
        }}
      />
      <Section tone="forest" className="py-12 sm:py-16">
        <Container>
          <Link
            href="/services/"
            className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-gold hover:text-ivory"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>All Therapies</span>
          </Link>
          <p className="mt-4 text-xs font-medium uppercase tracking-[0.2em] text-gold">
            {service.sanskritSubtitle.en}
          </p>
          <h1 className="mt-2 max-w-3xl font-display-xl font-medium text-ivory">
            {service.name.en}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-6 text-sm text-ivory/85">
            <span className="inline-flex items-center gap-2">
              <Clock className="h-4 w-4 text-gold" aria-hidden="true" />
              {service.duration.en}
            </span>
            <span className="font-heading text-2xl font-semibold text-gold">
              {service.priceDisplay.en}
            </span>
          </div>
        </Container>
      </Section>

      <Section tone="ivory">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden rounded-sm border border-gold/40">
                <ResponsiveImage
                  imageKey={service.imageKey}
                  alt={service.name.en}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="h-full w-full"
                />
              </div>
              <p className="mt-6 text-base leading-relaxed text-charcoal">
                {service.description.en}
              </p>
              <div className="mt-6 rounded-sm border border-gold/30 bg-sand/50 p-5">
                <h2 className="font-display-md font-medium text-forest">Who it is suited for</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{service.suitableFor.en}</p>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-6 space-y-8">
              <div>
                <h2 className="font-display-md font-medium text-forest">Traditional Benefits</h2>
                <ul className="mt-4 space-y-3 text-sm sm:text-base text-charcoal">
                  {service.benefits.en.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-terracotta-aa"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-gold/30 pt-6">
                <h2 className="font-display-md font-medium text-forest">What to Expect</h2>
                <ol className="mt-4 space-y-3 text-sm sm:text-base text-charcoal">
                  {service.whatToExpect.en.map((step, idx) => (
                    <li key={step} className="flex items-start gap-3">
                      <span className="font-heading text-base font-semibold text-gold-aa">
                        0{idx + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="flex flex-wrap gap-3 border-t border-gold/30 pt-6">
                <Button variant="terracotta" href={whatsappUrl} external>
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Book on WhatsApp</span>
                </Button>
                <Button variant="outline" href={siteConfig.contact.phoneHref}>
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call {siteConfig.contact.phoneDisplay}</span>
                </Button>
              </div>

              <p className="text-xs leading-relaxed text-muted">{siteConfig.disclaimer.en}</p>
            </div>
          </div>
        </Container>
      </Section>
    </SiteShell>
  );
}
