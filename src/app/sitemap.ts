import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getAllBlogPosts } from "@/lib/blog";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "/",
    "/about/",
    "/services/",
    "/packages/",
    "/therapists/",
    "/gallery/",
    "/testimonials/",
    "/blog/",
    "/faq/",
    "/contact/",
    "/privacy-policy/",
    "/terms/",
    "/hi/",
    "/hi/about/",
    "/hi/services/",
    "/hi/packages/",
    "/hi/contact/",
  ];

  const serviceRoutes = siteConfig.services.map((s) => `/services/${s.slug}/`);
  const blogRoutes = getAllBlogPosts().map((p) => `/blog/${p.slug}/`);

  const now = new Date().toISOString();

  return [...staticRoutes, ...serviceRoutes, ...blogRoutes].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: now,
    changeFrequency: route === "/" || route === "/hi/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route.startsWith("/services/") ? 0.85 : 0.75,
  }));
}
