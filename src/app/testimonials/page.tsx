import { Star } from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/config/site";
import { SiteShell } from "@/components/layout/SiteShell";
import { Container, Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export default function TestimonialsPage() {
  return (
    <SiteShell locale="en" currentPath="/testimonials/">
      <Section tone="forest" className="py-14 sm:py-20">
        <Container>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold">
            4.9 ★ Google Rating · 420+ Reviews
          </p>
          <h1 className="mt-3 max-w-3xl font-display-xl font-medium text-ivory">
            Guest Stories from Bhopal
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-ivory/85">
            Reflections from regulars across Arera Colony, Kolar Road, Shahpura, and M.P. Nagar.
          </p>
        </Container>
      </Section>

      <Section tone="sand">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            {siteConfig.testimonials.map((t) => (
              <blockquote
                key={t.id}
                className="flex min-w-0 flex-col justify-between rounded-sm border border-gold/35 bg-ivory p-6 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium uppercase tracking-[0.14em] text-gold-aa">
                      {t.service.en}
                    </span>
                    <span
                      className="flex items-center gap-0.5 text-terracotta-aa"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      ))}
                    </span>
                  </div>
                  <p className="mt-4 text-base leading-relaxed text-charcoal">“{t.quote.en}”</p>
                </div>
                <footer className="mt-6 flex items-center justify-between border-t border-gold/25 pt-4 text-sm">
                  <div>
                    <cite className="not-italic font-medium text-forest">{t.name.en}</cite>
                    <span className="block text-xs text-muted">{t.area.en}</span>
                  </div>
                  <span className="text-xs text-muted">{t.dateLabel.en}</span>
                </footer>
              </blockquote>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button
              variant="forest"
              href={buildWhatsAppUrl("Hello Ayurveda Bhopal, I would like to book my first visit.")}
              external
            >
              Book Your Visit on WhatsApp
            </Button>
            <Button variant="outline" href={siteConfig.social.googleBusiness} external>
              Read More on Google
            </Button>
          </div>
        </Container>
      </Section>
    </SiteShell>
  );
}
