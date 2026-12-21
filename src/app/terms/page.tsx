import { siteConfig } from "@/config/site";
import { SiteShell } from "@/components/layout/SiteShell";
import { Container, Section } from "@/components/ui/Section";

export default function TermsPage() {
  return (
    <SiteShell locale="en" currentPath="/terms/">
      <Section tone="forest" className="py-12 sm:py-16">
        <Container>
          <h1 className="font-display-xl font-medium text-ivory">Terms & Sanctuary Etiquette</h1>
          <p className="mt-3 text-sm text-ivory/80">Last updated: December 2026</p>
        </Container>
      </Section>

      <Section tone="ivory">
        <Container>
          <div className="mx-auto max-w-3xl space-y-6 text-base leading-relaxed text-charcoal">
            <h2 className="font-display-md font-medium text-forest">
              1. Wellness & Medical Disclaimer
            </h2>
            <p>{siteConfig.disclaimer.en}</p>

            <h2 className="font-display-md font-medium text-forest">
              2. Appointments & Rescheduling
            </h2>
            <p>
              Please arrive 10 minutes prior to your scheduled session. If you need to reschedule,
              kindly inform us at least 4 hours in advance via WhatsApp or phone so another guest
              may use the suite.
            </p>

            <h2 className="font-display-md font-medium text-forest">3. Health Disclosures</h2>
            <p>
              Guests must inform our Vaidya or therapist of fever, acute inflammation, recent
              surgery, skin infections, allergies, or pregnancy prior to starting any oil, steam, or
              herbal scrub therapy.
            </p>

            <h2 className="font-display-md font-medium text-forest">4. Pricing & Memberships</h2>
            <p>
              All listed prices are in Indian Rupees (INR). Monthly membership sessions are valid
              within the billing cycle with up to one session rollover as noted in the plan.
            </p>
          </div>
        </Container>
      </Section>
    </SiteShell>
  );
}
