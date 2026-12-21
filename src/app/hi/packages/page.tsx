import type { Metadata } from "next";
import { PackagesPageContent } from "@/components/pages/PackagesPageContent";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "आयुर्वेदिक पैकेज एवं मासिक सदस्यता | आयुर्वेद भोपाल",
  description: "भोपाल में कपल रिट्रीट, हाफ-डे पैकेज और मासिक वेलनेस सदस्यता।",
  path: "/hi/packages/",
  locale: "hi",
  hiPath: "/hi/packages/",
});

export default function HindiPackagesPage() {
  return <PackagesPageContent locale="hi" />;
}
