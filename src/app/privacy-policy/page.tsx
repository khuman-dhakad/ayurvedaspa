import { siteConfig } from "@/config/site";
import { SiteShell } from "@/components/layout/SiteShell";
import { Container, Section } from "@/components/ui/Section";

export default function PrivacyPolicyPage() {
  return (
    <SiteShell locale="en" currentPath="/privacy-policy/">
      <Section tone="forest" className="py-12 sm:py-16">
        <Container>
          <h1 className="font-display-xl font-medium text-ivory">Privacy Policy</h1>
          <p className="mt-3 text-sm text-ivory/80">
            Last updated: December 2026 · Aligned with India&apos;s Digital Personal Data Protection
            (DPDP) Act, 2023
          </p>
        </Container>
      </Section>

      <Section tone="ivory">
        <Container>
          <div className="mx-auto max-w-3xl space-y-6 text-base leading-relaxed text-charcoal">
            <h2 className="font-display-md font-medium text-forest">1. Who We Are</h2>
            <p>
              {siteConfig.brand.name} operates at {siteConfig.contact.address.en}. You can reach us
              at{" "}
              <a href={`mailto:${siteConfig.contact.email}`} className="underline">
                {siteConfig.contact.email}
              </a>{" "}
              or{" "}
              <a href={siteConfig.contact.phoneHref} className="underline">
                {siteConfig.contact.phoneDisplay}
              </a>
              .
            </p>

            <h2 className="font-display-md font-medium text-forest">
              2. Static Website & Data Minimization
            </h2>
            <p>
              This website is served as a 100% static site with no user accounts, no advertising
              cookies, and no hidden tracking pixels. We collect only the contact details you
              voluntarily enter in our booking form (name, phone number, preferred service, date,
              time, and optional wellness notes).
            </p>

            <h2 className="font-display-md font-medium text-forest">3. Third-Party Processors</h2>
            <p>Depending on how you choose to contact us:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>WhatsApp (Meta Platforms):</strong> Clicking a WhatsApp booking link opens
                WhatsApp with your pre-filled appointment details, governed by WhatsApp&apos;s
                privacy policy.
              </li>
              <li>
                <strong>Optional Static Form Endpoint (Web3Forms / Formspree):</strong> When
                configured by the site owner via <code>NEXT_PUBLIC_FORM_ENDPOINT</code>, form
                submissions are transmitted directly over HTTPS to that third-party form processor
                solely to deliver your booking enquiry to our reception desk.
              </li>
              <li>
                <strong>Cloudflare Turnstile & Hosting:</strong> If enabled, Cloudflare Turnstile
                protects the booking form against automated spam without tracking you across sites.
              </li>
            </ul>

            <h2 className="font-display-md font-medium text-forest">
              4. Your Rights Under the DPDP Act
            </h2>
            <p>
              You may request access to, correction of, or deletion of any appointment enquiry data
              you have shared with us at any time by emailing{" "}
              <a href={`mailto:${siteConfig.contact.email}`} className="underline">
                {siteConfig.contact.email}
              </a>
              .
            </p>
          </div>
        </Container>
      </Section>
    </SiteShell>
  );
}
