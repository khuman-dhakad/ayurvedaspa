import type { Metadata } from "next";
import { ServicesPageContent } from "@/components/pages/ServicesPageContent";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Ayurvedic Therapies & Kerala Massage in Bhopal",
  description:
    "Explore Abhyanga, Shirodhara, Panchakarma, Kerala Massage, Udvartana, and Kansa Foot Reflexology at Ayurveda, M.P. Nagar, Bhopal.",
  path: "/services/",
  hiPath: "/hi/services/",
});

export default function ServicesPage() {
  return <ServicesPageContent locale="en" />;
}
