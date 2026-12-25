import React from "react";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { type Locale, siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Section";
import { LeafAccent } from "@/components/ui/Ornaments";

export function Footer({ locale }: { locale: Locale }) {
  const isHi = locale === "hi";
  const prefix = isHi ? "/hi" : "";

  return (
    <footer className="bg-forest-deep text-ivory pt-14 pb-24 md:pb-12 border-t border-gold/30">
      <Container>
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand + NAP */}
          <div className="min-w-0 space-y-4">
            <div className="flex items-center gap-2.5">
              <LeafAccent className="text-gold" />
              <span className="font-heading text-2xl font-semibold tracking-wide text-ivory">
                {isHi ? siteConfig.brand.nameHi : siteConfig.brand.name}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-ivory/80">
              {siteConfig.brand.tagline[locale]} — {siteConfig.brand.subBrand[locale]}.
            </p>
            <address className="not-italic space-y-2.5 text-sm text-ivory/85">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>{siteConfig.contact.address[locale]}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <a href={siteConfig.contact.phoneHref} className="hover:text-gold">
                  {siteConfig.contact.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-gold">
                  {siteConfig.contact.email}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>{siteConfig.contact.hours[locale]}</span>
              </p>
            </address>
          </div>

          {/* Therapies */}
          <div className="min-w-0">
            <h2 className="font-heading text-lg font-medium text-gold">
              {isHi ? "हमारे प्रमुख उपचार" : "Signature Therapies"}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/80">
              {siteConfig.services.slice(0, 6).map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}/`}
                    className="hover:text-gold transition-colors"
                  >
                    {service.name[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sanctuary */}
          <div className="min-w-0">
            <h2 className="font-heading text-lg font-medium text-gold">
              {isHi ? "केंद्र और जानकारी" : "Sanctuary"}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/80">
              <li>
                <Link href={`${prefix}/about/`} className="hover:text-gold">
                  {isHi ? "हमारे बारे में" : "About Us"}
                </Link>
              </li>
              <li>
                <Link href={`${prefix}/packages/`} className="hover:text-gold">
                  {isHi ? "पैकेज और मेंबरशिप" : "Packages & Memberships"}
                </Link>
              </li>
              <li>
                <Link href="/therapists/" className="hover:text-gold">
                  {isHi ? "थेरेपिस्ट टीम" : "Our Therapists"}
                </Link>
              </li>
              <li>
                <Link href="/gallery/" className="hover:text-gold">
                  {isHi ? "गैलरी" : "Gallery"}
                </Link>
              </li>
              <li>
                <Link href="/testimonials/" className="hover:text-gold">
                  {isHi ? "मेहमानों के रिव्यू" : "Testimonials"}
                </Link>
              </li>
              <li>
                <Link href="/blog/" className="hover:text-gold">
                  {isHi ? "आयुर्वेद लेख" : "Ayurveda Journal"}
                </Link>
              </li>
              <li>
                <Link href="/faq/" className="hover:text-gold">
                  {isHi ? "सवाल-जवाब" : "FAQ"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect & Legal */}
          <div className="min-w-0">
            <h2 className="font-heading text-lg font-medium text-gold">
              {isHi ? "जुड़ें" : "Connect"}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/80">
              <li>
                <a
                  href={siteConfig.social.googleBusiness}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold"
                >
                  {isHi ? "Google बिजनेस प्रोफाइल" : "Google Business Profile"}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold"
                >
                  {isHi ? "इंस्टाग्राम" : "Instagram"}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold"
                >
                  {isHi ? "फेसबुक" : "Facebook"}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold"
                >
                  {isHi ? "यूट्यूब" : "YouTube"}
                </a>
              </li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-4 border-t border-ivory/15 pt-4 text-xs text-ivory/70">
              <Link href="/privacy-policy/" className="hover:text-gold">
                {isHi ? "प्राइवेसी पॉलिसी" : "Privacy Policy"}
              </Link>
              <Link href="/terms/" className="hover:text-gold">
                {isHi ? "नियम और शर्तें" : "Terms"}
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-ivory/15 pt-6 text-xs leading-relaxed text-ivory/70 space-y-2">
          <p>{siteConfig.disclaimer[locale]}</p>
          <p>
            © {new Date().getFullYear()}{" "}
            {isHi
              ? "आयुर्वेद, एम.पी. नगर, भोपाल। सर्वाधिकार सुरक्षित।"
              : `${siteConfig.brand.name}, M.P. Nagar, Bhopal. All rights reserved.`}
          </p>
        </div>
      </Container>
    </footer>
  );
}
