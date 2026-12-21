import type { Metadata } from "next";
import { ContactPageContent } from "@/components/pages/ContactPageContent";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Book Appointment & Contact | Ayurveda M.P. Nagar, Bhopal",
  description:
    "Book your Ayurvedic therapy in Bhopal via WhatsApp, phone (+91 98765 43210), or our quick booking form. Open 10 AM – 9 PM daily.",
  path: "/contact/",
  hiPath: "/hi/contact/",
});

export default function ContactPage() {
  return <ContactPageContent locale="en" />;
}
