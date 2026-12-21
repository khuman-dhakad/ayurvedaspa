import type { Metadata } from "next";
import { PackagesPageContent } from "@/components/pages/PackagesPageContent";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Ayurvedic Spa Packages & Monthly Memberships in Bhopal",
  description:
    "Couple Sanctuary Retreat, Prana Restore Half-Day, and Swasthya Monthly Wellness Membership in M.P. Nagar, Bhopal.",
  path: "/packages/",
  hiPath: "/hi/packages/",
});

export default function PackagesPage() {
  return <PackagesPageContent locale="en" />;
}
