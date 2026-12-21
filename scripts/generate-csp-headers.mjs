import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const OUT_DIR = path.join(process.cwd(), "out");
const HEADERS_DEST = path.join(OUT_DIR, "_headers");

function collectHtmlFiles(dir, results = []) {
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectHtmlFiles(full, results);
    } else if (entry.name.endsWith(".html")) {
      results.push(full);
    }
  }
  return results;
}

function extractInlineScriptHashes(htmlFiles) {
  const hashes = new Set();
  const scriptRegex = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;

  for (const file of htmlFiles) {
    const html = fs.readFileSync(file, "utf8");
    let match;
    while ((match = scriptRegex.exec(html)) !== null) {
      const attrs = match[1] || "";
      const body = match[2] || "";
      // Only hash executable inline scripts (without src= and not application/ld+json)
      const isJsonLd = /type\s*=\s*["']application\/ld\+json["']/i.test(attrs);
      if (!/\bsrc\s*=/i.test(attrs) && !isJsonLd && body.trim().length > 0) {
        const hash = crypto.createHash("sha256").update(body, "utf8").digest("base64");
        hashes.add(`'sha256-${hash}'`);
      }
    }
  }

  return Array.from(hashes).sort();
}

function main() {
  if (!fs.existsSync(OUT_DIR)) {
    console.error("Missing out/ directory. Run next build first.");
    process.exit(1);
  }

  const htmlFiles = collectHtmlFiles(OUT_DIR);
  const scriptHashes = extractInlineScriptHashes(htmlFiles);

  let formOrigin = "";
  const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT || "";
  if (endpoint) {
    try {
      formOrigin = new URL(endpoint).origin;
    } catch {
      formOrigin = "";
    }
  }

  const scriptSrc = [
    "'self'",
    ...scriptHashes,
    "https://challenges.cloudflare.com",
    "https://static.cloudflareinsights.com",
  ].join(" ");

  const connectSrc = [
    "'self'",
    "https://api.web3forms.com",
    "https://formspree.io",
    "https://cloudflareinsights.com",
    formOrigin,
  ]
    .filter(Boolean)
    .join(" ");

  const csp = [
    "default-src 'self'",
    `script-src ${scriptSrc}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: https:",
    "font-src 'self' data:",
    `connect-src ${connectSrc}`,
    "frame-src https://www.google.com https://maps.google.com https://challenges.cloudflare.com",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self' https://api.web3forms.com https://formspree.io",
    "object-src 'none'",
    "upgrade-insecure-requests",
  ].join("; ");

  const headersContent = `/*
  Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  Content-Security-Policy: ${csp}

/_next/static/*
  Cache-Control: public, max-age=31536000, immutable

/images/optimized/*
  Cache-Control: public, max-age=31536000, immutable

/*.html
  Cache-Control: public, max-age=0, must-revalidate
`;

  fs.writeFileSync(HEADERS_DEST, headersContent, "utf8");
  console.log(
    `Generated ${HEADERS_DEST} with ${scriptHashes.length} SHA-256 inline script hashes across ${htmlFiles.length} HTML files.`
  );
}

main();
