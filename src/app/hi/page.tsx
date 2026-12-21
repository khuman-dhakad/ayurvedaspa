import type { Metadata } from "next";
import { HomePageContent } from "@/components/sections/HomePageContent";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "आयुर्वेद स्पा एवं केरल मालिश भोपाल | एम.पी. नगर",
  description:
    "एम.पी. नगर, भोपाल में प्रामाणिक केरल अभ्यंग, शिरोधारा और पंचकर्म चिकित्सा। व्हाट्सएप या कॉल द्वारा तुरंत अपॉइंटमेंट बुक करें।",
  path: "/hi/",
  locale: "hi",
  hiPath: "/hi/",
});

export default function HindiHomePage() {
  return <HomePageContent locale="hi" />;
}
