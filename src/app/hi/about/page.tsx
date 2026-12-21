import type { Metadata } from "next";
import { AboutPageContent } from "@/components/pages/AboutPageContent";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "हमारे बारे में | आयुर्वेद भोपाल",
  description: "2016 से एम.पी. नगर, भोपाल में प्रामाणिक केरल आयुर्वेद और पंचकर्म केंद्र।",
  path: "/hi/about/",
  locale: "hi",
  hiPath: "/hi/about/",
});

export default function HindiAboutPage() {
  return <AboutPageContent locale="hi" />;
}
