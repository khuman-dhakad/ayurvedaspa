# Ayurveda — Bhopal Ayurvedic Spa & Wellness Sanctuary

A 100% static, mobile-first Next.js (App Router) website for **Ayurveda** (_"Healing rooted in tradition"_), M.P. Nagar, Bhopal.

## Stack & Architecture

- **Framework:** Next.js 16 (`output: "export"`, `trailingSlash: true`) + TypeScript (`strict: true`) + Tailwind CSS v4
- **Output:** Pure static HTML/CSS/JS in `out/` — zero backend, zero API routes, zero runtime secrets
- **Images:** Pre-optimized at build time via `sharp` (`scripts/optimize-images.mjs`) into responsive AVIF & WebP (`480w`, `960w`, `1440w`, `1920w` hero) + `public/images/og-default.png`
- **Blog:** Static MDX articles in `src/content/blog/` compiled at build time
- **Bilingual:** English at `/` and Hindi key pages at `/hi/`, `/hi/services/`, `/hi/packages/`, `/hi/about/`, `/hi/contact/` with `hreflang` alternates
- **Security:** Post-build SHA-256 hash-based `Content-Security-Policy` (no `'unsafe-inline'` for scripts) written to `out/_headers` for Cloudflare Pages / Netlify, plus `public/.well-known/security.txt` and Dependabot

## Local Setup

```bash
npm ci
npm run dev
```

Build the static export (`out/`):

```bash
npm run build
```

Serve `out/` locally with production `_headers` applied:

```bash
node scripts/serve-with-headers.mjs
```

## Replacing Demo Data, Branding & Colors

- **All business info, NAP, services, prices, packages, therapists, testimonials, gallery, FAQs:** Edit `src/config/site.ts`.
- **Colors & Typography tokens:** Edit CSS custom properties in `src/app/globals.css` (`--bg-ivory`, `--bg-sand`, `--brand-forest`, `--brand-gold`, `--brand-terracotta`).
- **Adding a Service:** Append a `ServiceItem` entry to `siteConfig.services` in `src/config/site.ts` and drop a matching `service-<key>.png` into `src/assets/placeholders/sources/`.
- **Adding a Blog Article:** Add a `.mdx` file in `src/content/blog/` with frontmatter (`title`, `description`, `publishedAt`, `readingTime`, `category`, `author`, `imageKey`).
- **Replacing Placeholder Images:** See [src/assets/placeholders/README.md](src/assets/placeholders/README.md) for exact pixel dimensions and aspect ratios, then run `npm run optimize:images`.

## Environment Variables (`.env.example`)

All variables are public (`NEXT_PUBLIC_*`) and optional:

- `NEXT_PUBLIC_SITE_URL` — Canonical site URL (e.g., `https://ayurveda-bhopal.in`)
- `NEXT_PUBLIC_FORM_ENDPOINT` — Optional Web3Forms / Formspree endpoint. If unset, the booking form prepares a direct WhatsApp message (`wa.me`) without external submission.
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` — Optional Cloudflare Turnstile public site key.
- `NEXT_PUBLIC_CF_ANALYTICS_TOKEN` — Optional Cloudflare Web Analytics token.

## Testing & Verification

```bash
npm run typecheck
npm run lint
npm test              # Vitest unit tests
npx playwright test   # E2E tests (390px & 1440px)
npm audit --audit-level=high
```

## Deployment (Cloudflare Pages / Netlify)

1. Connect the repository to **Cloudflare Pages** (recommended) or **Netlify**.
2. Set build command to `npm run build` and build output directory to `out`.
3. `out/_headers` is automatically generated in `postbuild` with SHA-256 script hashes and immutable asset caching.
