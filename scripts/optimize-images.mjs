import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const SOURCE_DIR = path.join(process.cwd(), "src", "assets", "placeholders", "sources");
const PUBLIC_OUT = path.join(process.cwd(), "public", "images", "optimized");
const MANIFEST_PATH = path.join(process.cwd(), "src", "config", "image-manifest.json");

const WIDTHS = [480, 960, 1440];

async function optimizeAll() {
  if (!fs.existsSync(SOURCE_DIR)) {
    console.error(`Source directory missing: ${SOURCE_DIR}`);
    process.exit(1);
  }

  fs.mkdirSync(PUBLIC_OUT, { recursive: true });
  fs.mkdirSync(path.dirname(MANIFEST_PATH), { recursive: true });

  const files = fs
    .readdirSync(SOURCE_DIR)
    .filter((f) => /\.(png|jpe?g|webp)$/i.test(f))
    .sort();

  const manifest = {};

  for (const file of files) {
    const key = path.basename(file, path.extname(file));
    const inputPath = path.join(SOURCE_DIR, file);
    const meta = await sharp(inputPath).metadata();
    const origWidth = meta.width || 1200;
    const origHeight = meta.height || 900;

    const targetWidths = key === "hero" ? [...WIDTHS, 1920] : WIDTHS;
    const usableWidths = targetWidths.filter((w) => w <= origWidth);
    if (usableWidths.length === 0) usableWidths.push(origWidth);

    const avif = {};
    const webp = {};

    for (const w of usableWidths) {
      const avifFile = `${key}-${w}.avif`;
      const webpFile = `${key}-${w}.webp`;

      await sharp(inputPath)
        .resize({ width: w, withoutEnlargement: true })
        .avif({ quality: 55, effort: 4 })
        .toFile(path.join(PUBLIC_OUT, avifFile));

      await sharp(inputPath)
        .resize({ width: w, withoutEnlargement: true })
        .webp({ quality: 78 })
        .toFile(path.join(PUBLIC_OUT, webpFile));

      avif[w] = `/images/optimized/${avifFile}`;
      webp[w] = `/images/optimized/${webpFile}`;
    }

    const blurBuf = await sharp(inputPath).resize({ width: 16 }).webp({ quality: 30 }).toBuffer();

    manifest[key] = {
      width: origWidth,
      height: origHeight,
      widths: usableWidths,
      avif,
      webp,
      fallback: webp[usableWidths[usableWidths.length - 1]],
      blurDataURL: `data:image/webp;base64,${blurBuf.toString("base64")}`,
    };
  }

  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + "\n", "utf8");

  // Generate static 1200x630 Open Graph image from hero source
  const heroSource = path.join(SOURCE_DIR, "hero.png");
  if (fs.existsSync(heroSource)) {
    const ogDest = path.join(process.cwd(), "public", "images", "og-default.png");
    await sharp(heroSource).resize(1200, 630, { fit: "cover" }).png().toFile(ogDest);
  }

  console.log(`Optimized ${files.length} images -> ${PUBLIC_OUT} and ${MANIFEST_PATH}`);
}

optimizeAll().catch((err) => {
  console.error(err);
  process.exit(1);
});
