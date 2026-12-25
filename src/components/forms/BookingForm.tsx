"use client";

import React, { useEffect, useRef, useState } from "react";
import { CheckCircle2, MessageCircle, Phone } from "lucide-react";
import { type Locale, siteConfig } from "@/config/site";
import { type BookingFormErrors, bookingSchema, buildBookingWhatsAppLink } from "@/lib/booking";
import { Button } from "@/components/ui/Button";

const TIME_SLOTS = [
  { en: "10:00 AM – 11:30 AM", hi: "सुबह 10:00 – 11:30" },
  { en: "12:00 PM – 2:00 PM", hi: "दोपहर 12:00 – 2:00" },
  { en: "3:00 PM – 5:00 PM", hi: "दोपहर 3:00 – शाम 5:00" },
  { en: "5:30 PM – 7:30 PM", hi: "शाम 5:30 – 7:30" },
  { en: "7:30 PM – 9:00 PM", hi: "शाम 7:30 – 9:00" },
];

const HI_ERROR_MAP: Partial<Record<keyof BookingFormErrors, string>> = {
  name: "कृपया अपना पूरा नाम लिखें (कम से कम 2 अक्षर)।",
  phone: "कृपया सही 10 अंकों का फोन या WhatsApp नंबर लिखें।",
  service: "कृपया कोई एक उपचार या पैकेज चुनें।",
  preferredDate: "कृपया अपनी पसंदीदा तारीख चुनें।",
  preferredTime: "कृपया पसंदीदा समय चुनें।",
  consent: "आगे बढ़ने के लिए कृपया प्राइवेसी सहमति पर टिक करें।",
};

export function BookingForm({ locale }: { locale: Locale }) {
  const isHi = locale === "hi";
  const formEndpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(siteConfig.services[0]?.name[locale] ?? "Abhyanga");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState(
    TIME_SLOTS[0]?.[locale] ?? "10:00 AM – 11:30 AM"
  );
  const [notes, setNotes] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot

  const [errors, setErrors] = useState<BookingFormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedWhatsappUrl, setSubmittedWhatsappUrl] = useState<string | null>(null);
  const [submitMessage, setSubmitMessage] = useState<string | null>(null);
  const turnstileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!turnstileSiteKey) return;
    if (document.querySelector('script[src*="challenges.cloudflare.com/turnstile"]')) return;
    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);
  }, [turnstileSiteKey]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setSubmitMessage(null);

    const parsed = bookingSchema.safeParse({
      name,
      phone,
      service,
      preferredDate,
      preferredTime,
      notes,
      consent,
      website,
    });

    if (!parsed.success) {
      const nextErrors: BookingFormErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof BookingFormErrors;
        if (key && !nextErrors[key]) {
          nextErrors[key] = (isHi ? HI_ERROR_MAP[key] : undefined) ?? issue.message;
        }
      }
      setErrors(nextErrors);
      return;
    }

    // Honeypot triggered silently
    if (website.trim().length > 0) {
      setSubmitMessage(
        isHi ? "आपका अनुरोध प्राप्त हुआ।" : "Thank you. Your booking request has been received."
      );
      return;
    }

    const waUrl = buildBookingWhatsAppLink(parsed.data, locale);
    setSubmittedWhatsappUrl(waUrl);

    if (formEndpoint) {
      setSubmitting(true);
      try {
        const turnstileToken =
          turnstileRef.current?.querySelector<HTMLInputElement>(
            'input[name="cf-turnstile-response"]'
          )?.value ?? "";
        const res = await fetch(formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            name: parsed.data.name,
            phone: parsed.data.phone,
            service: parsed.data.service,
            preferredDate: parsed.data.preferredDate,
            preferredTime: parsed.data.preferredTime,
            notes: parsed.data.notes ?? "",
            ...(turnstileToken ? { "cf-turnstile-response": turnstileToken } : {}),
          }),
        });
        if (!res.ok) throw new Error("Form endpoint error");
        setSubmitMessage(
          isHi
            ? "आपका अनुरोध सफलतापूर्वक भेज दिया गया है। तुरंत पुष्टि के लिए नीचे दिए WhatsApp बटन पर क्लिक करें।"
            : "Your booking request has been sent. For instant slot confirmation, tap WhatsApp below."
        );
      } catch {
        setSubmitMessage(
          isHi
            ? "सीधे WhatsApp द्वारा अपना स्लॉट कन्फर्म करें।"
            : "Please confirm your slot directly via WhatsApp below."
        );
      } finally {
        setSubmitting(false);
      }
    } else {
      setSubmitMessage(
        isHi
          ? "आपका बुकिंग संदेश तैयार है। WhatsApp खोलने के लिए नीचे क्लिक करें।"
          : "Your booking details are ready. Tap the WhatsApp button below to send directly to our M.P. Nagar desk."
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-sm border border-gold/40 bg-ivory p-6 sm:p-8"
    >
      {/* Honeypot field hidden from screen readers and visual users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="booking-website">Website</label>
        <input
          id="booking-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="min-w-0">
          <label htmlFor="booking-name" className="block text-sm font-medium text-forest">
            {isHi ? "पूरा नाम *" : "Full Name *"}
          </label>
          <input
            id="booking-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "err-name" : undefined}
            className="mt-1.5 min-h-[48px] w-full rounded-sm border border-gold/50 bg-ivory px-3.5 py-2.5 text-base text-charcoal focus:border-forest focus:outline-2 focus:outline-gold"
            placeholder={isHi ? "उदा. अनन्या देशमुख" : "e.g. Ananya Deshmukh"}
          />
          {errors.name && (
            <p id="err-name" role="alert" className="mt-1.5 text-xs font-medium text-terracotta-aa">
              {errors.name}
            </p>
          )}
        </div>

        <div className="min-w-0">
          <label htmlFor="booking-phone" className="block text-sm font-medium text-forest">
            {isHi ? "फ़ोन / WhatsApp नंबर *" : "Phone / WhatsApp Number *"}
          </label>
          <input
            id="booking-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "err-phone" : undefined}
            className="mt-1.5 min-h-[48px] w-full rounded-sm border border-gold/50 bg-ivory px-3.5 py-2.5 text-base text-charcoal focus:border-forest focus:outline-2 focus:outline-gold"
            placeholder="+91 98765 43210"
          />
          {errors.phone && (
            <p
              id="err-phone"
              role="alert"
              className="mt-1.5 text-xs font-medium text-terracotta-aa"
            >
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="min-w-0">
        <label htmlFor="booking-service" className="block text-sm font-medium text-forest">
          {isHi ? "चिकित्सा / पैकेज चुनें *" : "Select Therapy or Package *"}
        </label>
        <select
          id="booking-service"
          name="service"
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="mt-1.5 min-h-[48px] w-full rounded-sm border border-gold/50 bg-ivory px-3.5 py-2.5 text-base text-charcoal focus:border-forest focus:outline-2 focus:outline-gold"
        >
          {siteConfig.services.map((s) => (
            <option key={s.slug} value={s.name[locale]}>
              {s.name[locale]} ({s.duration[locale]} · {s.priceDisplay[locale]})
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="min-w-0">
          <label htmlFor="booking-date" className="block text-sm font-medium text-forest">
            {isHi ? "पसंदीदा तारीख *" : "Preferred Date *"}
          </label>
          <input
            id="booking-date"
            name="preferredDate"
            type="date"
            required
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            aria-invalid={Boolean(errors.preferredDate)}
            aria-describedby={errors.preferredDate ? "err-date" : undefined}
            className="mt-1.5 min-h-[48px] w-full rounded-sm border border-gold/50 bg-ivory px-3.5 py-2.5 text-base text-charcoal focus:border-forest focus:outline-2 focus:outline-gold"
          />
          {errors.preferredDate && (
            <p id="err-date" role="alert" className="mt-1.5 text-xs font-medium text-terracotta-aa">
              {errors.preferredDate}
            </p>
          )}
        </div>

        <div className="min-w-0">
          <label htmlFor="booking-time" className="block text-sm font-medium text-forest">
            {isHi ? "पसंदीदा समय *" : "Preferred Time Slot *"}
          </label>
          <select
            id="booking-time"
            name="preferredTime"
            value={preferredTime}
            onChange={(e) => setPreferredTime(e.target.value)}
            className="mt-1.5 min-h-[48px] w-full rounded-sm border border-gold/50 bg-ivory px-3.5 py-2.5 text-base text-charcoal focus:border-forest focus:outline-2 focus:outline-gold"
          >
            {TIME_SLOTS.map((slot) => (
              <option key={slot.en} value={slot[locale]}>
                {slot[locale]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="min-w-0">
        <label htmlFor="booking-notes" className="block text-sm font-medium text-forest">
          {isHi ? "अतिरिक्त जानकारी (वैकल्पिक)" : "Wellness Notes / Therapist Preference (Optional)"}
        </label>
        <textarea
          id="booking-notes"
          name="notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder={
            isHi
              ? "जैसे: महिला या पुरुष थेरेपिस्ट की पसंद, कमर या गर्दन में जकड़न..."
              : "e.g. Male/female therapist preference, neck stiffness, first visit..."
          }
          className="mt-1.5 w-full rounded-sm border border-gold/50 bg-ivory px-3.5 py-2.5 text-base text-charcoal focus:border-forest focus:outline-2 focus:outline-gold"
        />
      </div>

      {/* DPDP Act Consent Checkbox */}
      <div className="min-w-0">
        <label className="flex cursor-pointer items-start gap-3 text-sm text-muted">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? "err-consent" : undefined}
            className="mt-1 h-5 w-5 shrink-0 accent-forest"
          />
          <span>
            {isHi
              ? "मैं अपॉइंटमेंट बुक करने के लिए अपने फोन और नाम के उपयोग की सहमति देता/देती हूँ (भारत DPDP कानून और हमारी प्राइवेसी पॉलिसी के अनुसार)।"
              : "I consent to Ayurveda Bhopal using my contact details solely to coordinate this appointment in accordance with India's DPDP Act and our Privacy Policy."}
          </span>
        </label>
        {errors.consent && (
          <p
            id="err-consent"
            role="alert"
            className="mt-1.5 text-xs font-medium text-terracotta-aa"
          >
            {errors.consent}
          </p>
        )}
      </div>

      {turnstileSiteKey && (
        <div
          ref={turnstileRef}
          className="cf-turnstile"
          data-sitekey={turnstileSiteKey}
          data-theme="light"
        />
      )}

      {submitMessage && (
        <div
          role="status"
          className="rounded-sm border border-forest/30 bg-sand p-4 text-sm text-forest space-y-3"
        >
          <p className="flex items-start gap-2 font-medium">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
            <span>{submitMessage}</span>
          </p>
          {submittedWhatsappUrl && (
            <Button
              variant="terracotta"
              href={submittedWhatsappUrl}
              external
              className="w-full sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{isHi ? "WhatsApp पर भेजें" : "Send Booking on WhatsApp"}</span>
            </Button>
          )}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <Button type="submit" variant="forest" disabled={submitting} className="w-full sm:w-auto">
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>
            {submitting
              ? isHi
                ? "तैयार हो रहा है..."
                : "Preparing..."
              : isHi
                ? "WhatsApp बुकिंग तैयार करें"
                : "Prepare WhatsApp Booking"}
          </span>
        </Button>
        <Button variant="outline" href={siteConfig.contact.phoneHref} className="w-full sm:w-auto">
          <Phone className="h-4 w-4" aria-hidden="true" />
          <span>{siteConfig.contact.phoneDisplay}</span>
        </Button>
      </div>
    </form>
  );
}
