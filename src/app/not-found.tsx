import { SiteShell } from "@/components/layout/SiteShell";
import { Container, Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <SiteShell locale="en" currentPath="/">
      <Section tone="ivory" className="py-24 sm:py-32">
        <Container>
          <div className="mx-auto max-w-xl text-center space-y-5">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-gold-aa">
              404 · Page Not Found
            </p>
            <h1 className="font-display-xl font-medium text-forest">
              This quiet path leads elsewhere
            </h1>
            <p className="text-base text-muted">
              The page you are looking for may have moved. Explore our Ayurvedic therapies or return
              home.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Button variant="forest" href="/">
                Return Home
              </Button>
              <Button variant="outline" href="/services/">
                Browse Therapies
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </SiteShell>
  );
}
