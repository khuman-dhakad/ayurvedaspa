import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getAllBlogPosts } from "@/lib/blog";
import { SiteShell } from "@/components/layout/SiteShell";
import { Container, Section } from "@/components/ui/Section";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

export default function BlogPage() {
  const posts = getAllBlogPosts();

  return (
    <SiteShell locale="en" currentPath="/blog/">
      <Section tone="forest" className="py-14 sm:py-20">
        <Container>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold">
            Ayurveda Journal
          </p>
          <h1 className="mt-3 max-w-3xl font-display-xl font-medium text-ivory">
            Notes on Rest, Rhythm & Traditional Care
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-ivory/85">
            Practical, grounded guides from our Vaidya and senior Kerala therapists in Bhopal.
          </p>
        </Container>
      </Section>

      <Section tone="ivory">
        <Container>
          <div className="grid gap-8 md:grid-cols-3">
            {posts.map((post) => (
              <article
                key={post.slug}
                className="group flex min-w-0 flex-col overflow-hidden rounded-sm border border-gold/30 bg-sand/30"
              >
                <Link href={`/blog/${post.slug}/`} className="block aspect-[4/3] overflow-hidden">
                  <ResponsiveImage
                    imageKey={post.imageKey}
                    alt={post.title}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="h-full w-full"
                    imgClassName="transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </Link>
                <div className="flex min-w-0 flex-1 flex-col p-6">
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-gold-aa">
                    {post.category} · {post.readingTime}
                  </p>
                  <h2 className="mt-2 font-display-md font-medium text-forest">
                    <Link href={`/blog/${post.slug}/`} className="hover:text-terracotta-aa">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                    {post.description}
                  </p>
                  <Link
                    href={`/blog/${post.slug}/`}
                    className="mt-5 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-terracotta-aa hover:text-forest"
                  >
                    <span>Read article</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>
    </SiteShell>
  );
}
