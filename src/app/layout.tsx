import type { Metadata } from "next";
import { fontVariables } from "@/lib/fonts";
import { siteConfig } from "@/config/site";
import { SITE_URL } from "@/lib/seo";
import { JsonLd, getLocalBusinessSchema } from "@/components/seo/JsonLd";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${siteConfig.brand.name} — ${siteConfig.brand.tagline.en} | Bhopal`,
    template: `%s | ${siteConfig.brand.name} Bhopal`,
  },
  description:
    "Authentic Ayurvedic spa, Kerala massage, Abhyanga, Shirodhara, and Panchakarma in M.P. Nagar, Bhopal. Book via WhatsApp or call +91 98765 43210.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fontVariables} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <JsonLd data={getLocalBusinessSchema()} />
        {children}
      </body>
    </html>
  );
}
