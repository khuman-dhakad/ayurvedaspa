import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/blog";
import { siteConfig, buildWhatsAppUrl } from "@/config/site";
import { buildMetadata, SITE_URL } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteShell } from "@/components/layout/SiteShell";
import { Container, Section } from "@/components/ui/Section";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import { Button } from "@/components/ui/Button";

export function generateStaticParams() {
  return getAllBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};
  return buildMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}/`,
  });
}

export default async function BlogArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  return (
    <SiteShell locale="en" currentPath={`/blog/${post.slug}/`}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.title,
          description: post.description,
          datePublished: post.publishedAt,
          author: { "@type": "Person", name: post.author },
          publisher: { "@id": `${SITE_URL}/#business` },
        }}
      />
      <Section tone="forest" className="py-12 sm:py-16">
        <Container>
          <Link
            href="/blog/"
            className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-gold hover:text-ivory"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Journal</span>
          </Link>
          <p className="mt-4 text-xs uppercase tracking-[0.18em] text-gold">
            {post.category} · {post.readingTime}
          </p>
          <h1 className="mt-2 max-w-3xl font-display-xl font-medium text-ivory">{post.title}</h1>
          <p className="mt-4 text-sm text-ivory/80">
            By {post.author} · {post.publishedAt}
          </p>
        </Container>
      </Section>

      <Section tone="ivory">
        <Container>
          <article className="mx-auto max-w-3xl min-w-0">
            <div className="aspect-[4/3] overflow-hidden rounded-sm border border-gold/40">
              <ResponsiveImage
                imageKey={post.imageKey}
                alt={post.title}
                sizes="(max-width: 768px) 100vw, 768px"
                className="h-full w-full"
              />
            </div>

            <div className="mt-8 space-y-5 text-base leading-relaxed text-charcoal [&_h2]:mt-8 [&_h2]:font-heading [&_h2]:text-2xl [&_h2]:font-medium [&_h2]:text-forest [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:space-y-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_strong]:font-semibold [&_strong]:text-forest">
              <MDXRemote source={post.content} />
            </div>

            <div className="mt-10 rounded-sm border border-gold/40 bg-sand/60 p-6 space-y-4">
              <h2 className="font-display-md font-medium text-forest">
                Experience authentic Kerala Ayurveda in Bhopal
              </h2>
              <p className="text-sm text-muted">{siteConfig.disclaimer.en}</p>
              <div className="flex flex-wrap gap-3">
                <Button
                  variant="forest"
                  href={buildWhatsAppUrl(
                    `Hello Ayurveda Bhopal, I just read "${post.title}" and would like to book a session.`
                  )}
                  external
                >
                  Book on WhatsApp
                </Button>
                <Button variant="outline" href="/services/">
                  Explore Therapies
                </Button>
              </div>
            </div>
          </article>
        </Container>
      </Section>
    </SiteShell>
  );
}
