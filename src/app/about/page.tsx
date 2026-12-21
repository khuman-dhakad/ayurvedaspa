import type { Metadata } from "next";
import { AboutPageContent } from "@/components/pages/AboutPageContent";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About Ayurveda Bhopal | Kerala-Trained Sanctuary Since 2016",
  description:
    "Learn about our Kerala-trained Vaidya and therapists, small-batch herbal oils, and tranquil M.P. Nagar sanctuary in Bhopal.",
  path: "/about/",
  hiPath: "/hi/about/",
});

export default function AboutPage() {
  return <AboutPageContent locale="en" />;
}
