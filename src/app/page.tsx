import type { Metadata } from "next";
import { HomePageContent } from "@/components/sections/HomePageContent";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = buildMetadata({
  title: "Ayurvedic Spa & Kerala Massage in Bhopal | Ayurveda M.P. Nagar",
  description:
    "Authentic Kerala Abhyanga, Shirodhara, Panchakarma & Herbal Therapies at Plot 12, Zone-II, M.P. Nagar, Bhopal. Rated 4.9★ on Google. Book on WhatsApp.",
  path: "/",
  locale: "en",
  hiPath: "/hi/",
});

export default function HomePage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: siteConfig.faqs.map((f) => ({
      "@type": "Question",
      name: f.question.en,
      acceptedAnswer: { "@type": "Answer", text: f.answer.en },
    })),
  };

  return (
    <>
      <JsonLd data={faqSchema} />
      <HomePageContent locale="en" />
    </>
  );
}
