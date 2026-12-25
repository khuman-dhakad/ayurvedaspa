import { siteConfig, buildWhatsAppUrl } from "@/config/site";
import { SiteShell } from "@/components/layout/SiteShell";
import { Container, Section } from "@/components/ui/Section";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import { Button } from "@/components/ui/Button";

export default function TherapistsPage() {
  return (
    <SiteShell locale="en" currentPath="/therapists/">
      <Section tone="forest" className="py-14 sm:py-20">
        <Container>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold">
            Kerala-Trained Lineage
          </p>
          <h1 className="mt-3 max-w-3xl font-display-xl font-medium text-ivory">
            Our Vaidya & Practitioners
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-ivory/85">
            Every therapy at Ayurveda Bhopal is guided by certified practitioners trained in
            classical Kerala and Rishikesh traditions.
          </p>
        </Container>
      </Section>

      <Section tone="ivory">
        <Container>
          <div className="grid gap-8 md:grid-cols-2">
            {siteConfig.therapists.map((person) => (
              <article
                key={person.id}
                className="grid min-w-0 overflow-hidden rounded-sm border border-gold/35 bg-sand/35 sm:grid-cols-5"
              >
                <div className="aspect-[4/5] sm:col-span-2 sm:aspect-auto">
                  <ResponsiveImage
                    imageKey={person.imageKey}
                    alt={`${person.name} — ${person.role.en}`}
                    sizes="(max-width: 640px) 100vw, 240px"
                    className="h-full w-full"
                  />
                </div>
                <div className="flex min-w-0 flex-col justify-between p-6 sm:col-span-3">
                  <div>
                    <h2 className="font-display-md font-medium text-forest">{person.name}</h2>
                    <p className="mt-1 text-xs font-medium uppercase tracking-wider text-terracotta-aa">
                      {person.role.en}
                    </p>
                    <p className="mt-3 text-sm text-charcoal">{person.credentials.en}</p>
                    <p className="mt-1 text-sm text-muted">
                      {person.experienceYears}+ years experience · {person.lineage.en}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {person.specialties.en.map((spec) => (
                        <li
                          key={spec}
                          className="rounded-sm border border-gold/40 bg-ivory px-2.5 py-1 text-xs text-forest"
                        >
                          {spec}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-6">
                    <Button
                      variant="outline"
                      href={buildWhatsAppUrl(
                        `Hello Ayurveda Bhopal, I would like to book a session with ${person.name}.`
                      )}
                      external
                    >
                      Request Session
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>
    </SiteShell>
  );
}
