import { siteConfig } from "@/config/site";
import { SiteShell } from "@/components/layout/SiteShell";
import { Container, Section } from "@/components/ui/Section";
import { GallerySection } from "@/components/sections/GallerySection";

export default function GalleryPage() {
  return (
    <SiteShell locale="en" currentPath="/gallery/">
      <Section tone="forest" className="py-14 sm:py-20">
        <Container>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold">
            M.P. Nagar Sanctuary
          </p>
          <h1 className="mt-3 max-w-3xl font-display-xl font-medium text-ivory">
            Inside Ayurveda Bhopal
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-ivory/85">
            Teakwood treatment suites, copper Shirodhara vessels, small-batch herbal oils, and calm
            courtyard corners. Tap any image to view larger.
          </p>
        </Container>
      </Section>

      <Section tone="sand">
        <Container>
          <GallerySection items={siteConfig.gallery} locale="en" />
        </Container>
      </Section>
    </SiteShell>
  );
}
