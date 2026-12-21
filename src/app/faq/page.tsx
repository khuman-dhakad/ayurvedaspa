import type { Metadata } from "next";
import { siteConfig, buildWhatsAppUrl } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteShell } from "@/components/layout/SiteShell";
import { Container, Section } from "@/components/ui/Section";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = buildMetadata({
  title: "Frequently Asked Questions | Ayurveda Bhopal",
  description:
    "Answers about booking, male & female therapists, hygiene, parking in M.P. Nagar, and preparing for Ayurvedic massage in Bhopal.",
  path: "/faq/",
});

export default function FaqPage() {
  const items = siteConfig.faqs.map((f) => ({
    id: f.id,
    question: f.question.en,
    answer: f.answer.en,
  }));

  return (
    <SiteShell locale="en" currentPath="/faq/">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: siteConfig.faqs.map((f) => ({
            "@type": "Question",
            name: f.question.en,
            acceptedAnswer: { "@type": "Answer", text: f.answer.en },
          })),
        }}
      />
      <Section tone="forest" className="py-14 sm:py-20">
        <Container>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold">Guest Guide</p>
          <h1 className="mt-3 max-w-3xl font-display-xl font-medium text-ivory">
            Frequently Asked Questions
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-ivory/85">
            Practical answers on booking, therapist etiquette, hygiene, parking in M.P. Nagar, and
            preparing for your Ayurvedic therapy.
          </p>
        </Container>
      </Section>

      <Section tone="ivory">
        <Container>
          <div className="mx-auto max-w-3xl">
            <Accordion items={items} />
            <div className="mt-10 rounded-sm border border-gold/40 bg-sand/50 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h2 className="font-display-md font-medium text-forest">Still have a question?</h2>
                <p className="mt-1 text-sm text-muted">
                  Message our M.P. Nagar front desk directly on WhatsApp.
                </p>
              </div>
              <Button
                variant="forest"
                href={buildWhatsAppUrl(
                  "Hello Ayurveda Bhopal, I have a quick question before booking."
                )}
                external
              >
                Ask on WhatsApp
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </SiteShell>
  );
}
