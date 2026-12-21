import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import zlib from "node:zlib";

const OUT_DIR = path.join(process.cwd(), "out");
const HEADERS_FILE = path.join(OUT_DIR, "_headers");
const PORT = Number(process.env.PORT || 3099);

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".ico": "image/x-icon",
};

const COMPRESSIBLE = new Set([".html", ".js", ".css", ".json", ".svg", ".txt", ".xml"]);

function parseHeadersFile() {
  if (!fs.existsSync(HEADERS_FILE)) return [];
  const lines = fs.readFileSync(HEADERS_FILE, "utf8").split(/\r?\n/);
  const rules = [];
  let current = null;
  for (const raw of lines) {
    const line = raw.trimEnd();
    if (!line || line.startsWith("#")) continue;
    if (!line.startsWith(" ") && !line.startsWith("\t")) {
      current = { pattern: line.trim(), headers: [] };
      rules.push(current);
    } else if (current) {
      const idx = line.indexOf(":");
      if (idx > 0) {
        current.headers.push([line.slice(0, idx).trim(), line.slice(idx + 1).trim()]);
      }
    }
  }
  return rules;
}

function matchPattern(pattern, urlPath) {
  if (pattern === "/*") return true;
  if (pattern.endsWith("/*")) {
    const prefix = pattern.slice(0, -1);
    return urlPath.startsWith(prefix);
  }
  if (pattern === "/*.html") {
    return urlPath.endsWith(".html") || urlPath.endsWith("/");
  }
  return pattern === urlPath;
}

const rules = parseHeadersFile();

const server = http.createServer((req, res) => {
  const reqUrl = new URL(req.url || "/", `http://127.0.0.1:${PORT}`);
  const pathname = decodeURIComponent(reqUrl.pathname);

  let filePath = path.join(OUT_DIR, pathname);
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, "index.html");
  } else if (!fs.existsSync(filePath) && !path.extname(filePath)) {
    const htmlTry = `${filePath}.html`;
    if (fs.existsSync(htmlTry)) filePath = htmlTry;
  }

  // Map Next.js 16 static RSC segment requests (__next.seg.__PAGE__.txt -> __next.seg/__PAGE__.txt)
  if (!fs.existsSync(filePath) && pathname.includes("__next.") && pathname.endsWith(".txt")) {
    const parts = pathname.split("/");
    const last = parts.pop() || "";
    const dotIdx = last.lastIndexOf(".__");
    if (dotIdx > 0) {
      const mapped = path.join(OUT_DIR, ...parts, last.slice(0, dotIdx), last.slice(dotIdx + 1));
      if (fs.existsSync(mapped)) filePath = mapped;
    }
  }

  if (!filePath.startsWith(OUT_DIR)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  let status = 200;
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    status = 404;
    filePath = path.join(OUT_DIR, "404.html");
    if (!fs.existsSync(filePath)) {
      res.writeHead(404);
      res.end("Not Found");
      return;
    }
  }

  const ext = path.extname(filePath).toLowerCase();
  const resHeaders = {
    "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
  };

  for (const rule of rules) {
    if (matchPattern(rule.pattern, pathname)) {
      for (const [k, v] of rule.headers) {
        if (k.toLowerCase() === "content-security-policy") {
          resHeaders[k] = v.replace(/;\s*upgrade-insecure-requests/gi, "");
        } else if (k.toLowerCase() !== "strict-transport-security") {
          resHeaders[k] = v;
        }
      }
    }
  }

  const acceptEncoding = String(req.headers["accept-encoding"] || "");
  const useGzip = COMPRESSIBLE.has(ext) && acceptEncoding.includes("gzip") && req.method !== "HEAD";
  if (useGzip) {
    resHeaders["Content-Encoding"] = "gzip";
    resHeaders["Vary"] = "Accept-Encoding";
  }

  res.writeHead(status, resHeaders);
  if (req.method === "HEAD") {
    res.end();
    return;
  }

  const stream = fs.createReadStream(filePath);
  if (useGzip) {
    stream.pipe(zlib.createGzip()).pipe(res);
  } else {
    stream.pipe(res);
  }
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Serving ${OUT_DIR} with _headers + gzip on http://127.0.0.1:${PORT}`);
});
