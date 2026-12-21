import { describe, expect, it } from "vitest";
import { bookingSchema, buildBookingWhatsAppLink, sanitizePlainText } from "@/lib/booking";
import { siteConfig } from "@/config/site";

describe("bookingSchema", () => {
  it("accepts a valid booking payload with DPDP consent", () => {
    const result = bookingSchema.safeParse({
      name: "Ananya Deshmukh",
      phone: "+91 98765 43210",
      service: "Abhyanga Full-Body Oil Massage",
      preferredDate: "2026-12-25",
      preferredTime: "10:00 AM – 11:30 AM",
      notes: "Prefer female therapist",
      consent: true,
      website: "",
    });
    expect(result.success).toBe(true);
  });

  it("rejects missing DPDP consent and invalid phone numbers", () => {
    const result = bookingSchema.safeParse({
      name: "A",
      phone: "123",
      service: "Abhyanga",
      preferredDate: "",
      preferredTime: "10:00 AM – 11:30 AM",
      consent: false,
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      const fields = result.error.issues.map((i) => i.path[0]);
      expect(fields).toContain("name");
      expect(fields).toContain("phone");
      expect(fields).toContain("preferredDate");
      expect(fields).toContain("consent");
    }
  });

  it("rejects non-empty honeypot field", () => {
    const result = bookingSchema.safeParse({
      name: "Bot User",
      phone: "9876543210",
      service: "Abhyanga",
      preferredDate: "2026-12-25",
      preferredTime: "10:00 AM – 11:30 AM",
      consent: true,
      website: "https://spam.example",
    });
    expect(result.success).toBe(false);
  });
});

describe("sanitizePlainText & buildBookingWhatsAppLink", () => {
  it("strips angle brackets from user input", () => {
    expect(sanitizePlainText("  <script>Ananya</script>  ")).toBe("scriptAnanya/script");
  });

  it("builds a wa.me deep link containing filled-in booking fields", () => {
    const url = buildBookingWhatsAppLink(
      {
        name: "Ananya Deshmukh",
        phone: "+91 98765 43210",
        service: "Shirodhara Mind-Calming Ritual",
        preferredDate: "2026-12-25",
        preferredTime: "5:30 PM – 7:30 PM",
        notes: "Quiet room",
      },
      "en"
    );
    expect(url.startsWith(`https://wa.me/${siteConfig.contact.whatsappNumber}?text=`)).toBe(true);
    const decoded = decodeURIComponent(url.split("?text=")[1] || "");
    expect(decoded).toContain("Ananya Deshmukh");
    expect(decoded).toContain("Shirodhara Mind-Calming Ritual");
    expect(decoded).toContain("2026-12-25");
  });
});
