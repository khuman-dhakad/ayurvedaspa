import type { Metadata } from "next";
import { ServicesPageContent } from "@/components/pages/ServicesPageContent";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "आयुर्वेदिक सेवाएं एवं केरल मालिश | आयुर्वेद भोपाल",
  description: "एम.पी. नगर, भोपाल में अभ्यंग, शिरोधारा, पंचकर्म और उद्वर्तन चिकित्साएं।",
  path: "/hi/services/",
  locale: "hi",
  hiPath: "/hi/services/",
});

export default function HindiServicesPage() {
  return <ServicesPageContent locale="hi" />;
}
