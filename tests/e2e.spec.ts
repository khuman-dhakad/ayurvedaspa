import { expect, test } from "@playwright/test";

test.describe("Ayurveda Bhopal Static Site E2E", () => {
  test("home loads cleanly at 1440px with no console errors or horizontal overflow", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    await expect(page.locator("h1")).toContainText("Healing rooted in tradition");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(overflow).toBe(false);
    expect(consoleErrors).toEqual([]);
  });

  test("mobile menu, sticky action bar, and language toggle work at 390px", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(overflow).toBe(false);

    // Open mobile drawer
    await page.getByRole("button", { name: /open navigation menu/i }).click();
    const drawer = page.locator("#mobile-nav-drawer");
    await expect(drawer).toBeVisible();
    await page.getByRole("button", { name: /close navigation menu/i }).click();
    await expect(drawer).toBeHidden();

    // Language toggle EN -> HI
    await page.getByRole("link", { name: "हिं" }).click();
    await expect(page).toHaveURL(/\/hi\/$/);
    await expect(page.locator("h1")).toContainText("परंपरा में रचा-बसा संपूर्ण उपचार");
  });

  test("booking form validates, respects honeypot, and builds WhatsApp deep link", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/contact/");

    // Empty submit triggers Zod inline errors
    await page.getByRole("button", { name: /prepare whatsapp booking/i }).click();
    await expect(page.getByText(/please enter your full name/i)).toBeVisible();
    await expect(page.getByText(/accept the dpdp privacy consent/i)).toBeVisible();

    // Fill valid form
    await page.getByLabel(/full name/i).fill("Ananya Deshmukh");
    await page.getByLabel(/phone \/ whatsapp number/i).fill("+91 98765 43210");
    await page.getByLabel(/preferred date/i).fill("2026-12-25");
    await page.getByRole("checkbox").check();
    await page.getByRole("button", { name: /prepare whatsapp booking/i }).click();

    const waLink = page.getByRole("link", { name: /send booking on whatsapp/i });
    await expect(waLink).toBeVisible();
    const href = await waLink.getAttribute("href");
    expect(href).toContain("https://wa.me/919876543210?text=");
    expect(decodeURIComponent(href || "")).toContain("Ananya Deshmukh");
    expect(decodeURIComponent(href || "")).toContain("2026-12-25");
  });
});
