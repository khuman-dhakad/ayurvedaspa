import React from "react";
import Link from "next/link";
import { Calendar, MessageCircle, Phone } from "lucide-react";
import { type Locale, buildWhatsAppUrl, siteConfig } from "@/config/site";

export function MobileActionBar({ locale }: { locale: Locale }) {
  const whatsappUrl = buildWhatsAppUrl(
    locale === "hi"
      ? "नमस्ते आयुर्वेद भोपाल, मुझे अपॉइंटमेंट बुक करना है।"
      : "Hello Ayurveda Bhopal, I would like to book a therapy session."
  );

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/40 bg-forest text-ivory shadow-lg md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      role="region"
      aria-label={locale === "hi" ? "त्वरित बुकिंग विकल्प" : "Quick booking actions"}
    >
      <div className="grid grid-cols-3 divide-x divide-ivory/15">
        <a
          href={siteConfig.contact.phoneHref}
          className="flex min-h-[52px] flex-col items-center justify-center gap-0.5 px-2 py-2 text-xs font-medium text-ivory hover:bg-forest-soft"
        >
          <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
          <span>{locale === "hi" ? "कॉल करें" : "Call"}</span>
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[52px] flex-col items-center justify-center gap-0.5 bg-terracotta-aa px-2 py-2 text-xs font-medium text-ivory hover:bg-terracotta"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>{locale === "hi" ? "व्हाट्सएप" : "WhatsApp"}</span>
        </a>
        <Link
          href={locale === "hi" ? "/hi/contact/" : "/contact/"}
          className="flex min-h-[52px] flex-col items-center justify-center gap-0.5 px-2 py-2 text-xs font-medium text-ivory hover:bg-forest-soft"
        >
          <Calendar className="h-4 w-4 text-gold" aria-hidden="true" />
          <span>{locale === "hi" ? "बुक करें" : "Book Now"}</span>
        </Link>
      </div>
    </div>
  );
}
