import type { Metadata } from "next";
import { ContactPageContent } from "@/components/pages/ContactPageContent";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "अपॉइंटमेंट बुक करें | आयुर्वेद भोपाल",
  description: "व्हाट्सएप या कॉल (+91 98765 43210) द्वारा एम.पी. नगर, भोपाल में सत्र बुक करें।",
  path: "/hi/contact/",
  locale: "hi",
  hiPath: "/hi/contact/",
});

export default function HindiContactPage() {
  return <ContactPageContent locale="hi" />;
}
