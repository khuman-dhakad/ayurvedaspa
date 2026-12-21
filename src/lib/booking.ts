import { z } from "zod";
import { type Locale, buildWhatsAppUrl } from "@/config/site";

export const bookingSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name (at least 2 characters)."),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+\s-]{10,15}$/, "Please enter a valid 10-digit Indian phone or WhatsApp number."),
  service: z.string().min(1, "Please select a therapy or package."),
  preferredDate: z.string().min(1, "Please choose a preferred date."),
  preferredTime: z.string().min(1, "Please choose a preferred time slot."),
  notes: z.string().max(400).optional(),
  consent: z.literal(true, {
    error: "Please accept the DPDP privacy consent to continue.",
  }),
  website: z.string().max(0).optional(), // honeypot
});

export type BookingInput = z.infer<typeof bookingSchema>;
export type BookingFormErrors = Partial<Record<keyof BookingInput, string>>;

export function sanitizePlainText(input: string): string {
  return input.replace(/[<>]/g, "").trim();
}

export function buildBookingWhatsAppLink(
  data: Pick<
    BookingInput,
    "name" | "phone" | "service" | "preferredDate" | "preferredTime" | "notes"
  >,
  locale: Locale
): string {
  const isHi = locale === "hi";
  const lines = [
    isHi
      ? "नमस्ते आयुर्वेद भोपाल, कृपया मेरा अपॉइंटमेंट बुक करें:"
      : "Hello Ayurveda Bhopal, I would like to book:",
    `• ${isHi ? "नाम" : "Name"}: ${sanitizePlainText(data.name) || "-"}`,
    `• ${isHi ? "फ़ोन" : "Phone"}: ${sanitizePlainText(data.phone) || "-"}`,
    `• ${isHi ? "सेवा" : "Service"}: ${sanitizePlainText(data.service)}`,
    `• ${isHi ? "तारीख" : "Date"}: ${data.preferredDate || "-"}`,
    `• ${isHi ? "समय" : "Time"}: ${data.preferredTime}`,
    data.notes?.trim() ? `• ${isHi ? "नोट्स" : "Notes"}: ${sanitizePlainText(data.notes)}` : "",
  ].filter(Boolean);

  return buildWhatsAppUrl(lines.join("\n"));
}
