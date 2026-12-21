import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const OUT_DIR = path.join(process.cwd(), "src", "assets", "placeholders", "sources");
fs.mkdirSync(OUT_DIR, { recursive: true });

const SLOTS = [
  {
    name: "hero",
    width: 1920,
    height: 1080,
    bg: "#1F3A2E",
    accent: "#B8934A",
    warm: "#2C4D3E",
    pattern: "arch",
  },
  {
    name: "about-sanctuary",
    width: 1200,
    height: 900,
    bg: "#264436",
    accent: "#B8934A",
    warm: "#C2703D",
    pattern: "leaf",
  },
  {
    name: "service-abhyanga",
    width: 1200,
    height: 900,
    bg: "#2B4639",
    accent: "#B8934A",
    warm: "#C2703D",
    pattern: "ripple",
  },
  {
    name: "service-shirodhara",
    width: 1200,
    height: 900,
    bg: "#1F3A2E",
    accent: "#D1AE6C",
    warm: "#8F5A38",
    pattern: "drop",
  },
  {
    name: "service-panchakarma",
    width: 1200,
    height: 900,
    bg: "#284035",
    accent: "#B8934A",
    warm: "#A6623B",
    pattern: "mandala",
  },
  {
    name: "service-kerala",
    width: 1200,
    height: 900,
    bg: "#233F32",
    accent: "#C59F57",
    warm: "#C2703D",
    pattern: "leaf",
  },
  {
    name: "service-udvartana",
    width: 1200,
    height: 900,
    bg: "#3B4A38",
    accent: "#B8934A",
    warm: "#C2703D",
    pattern: "grain",
  },
  {
    name: "service-reflexology",
    width: 1200,
    height: 900,
    bg: "#2A3E34",
    accent: "#B8934A",
    warm: "#B26B41",
    pattern: "ripple",
  },
  {
    name: "service-couple",
    width: 1200,
    height: 900,
    bg: "#1F3A2E",
    accent: "#C8A460",
    warm: "#C2703D",
    pattern: "arch",
  },
  {
    name: "service-membership",
    width: 1200,
    height: 900,
    bg: "#2B4236",
    accent: "#B8934A",
    warm: "#9E5C34",
    pattern: "mandala",
  },
  {
    name: "therapist-1",
    width: 800,
    height: 1000,
    bg: "#2A4337",
    accent: "#B8934A",
    warm: "#EDE3D0",
    pattern: "portrait",
  },
  {
    name: "therapist-2",
    width: 800,
    height: 1000,
    bg: "#233B30",
    accent: "#C2703D",
    warm: "#EDE3D0",
    pattern: "portrait",
  },
  {
    name: "therapist-3",
    width: 800,
    height: 1000,
    bg: "#2F473B",
    accent: "#B8934A",
    warm: "#EDE3D0",
    pattern: "portrait",
  },
  {
    name: "therapist-4",
    width: 800,
    height: 1000,
    bg: "#1F3A2E",
    accent: "#B8934A",
    warm: "#EDE3D0",
    pattern: "portrait",
  },
  {
    name: "gallery-1",
    width: 1200,
    height: 900,
    bg: "#223D31",
    accent: "#B8934A",
    warm: "#C2703D",
    pattern: "arch",
  },
  {
    name: "gallery-2",
    width: 900,
    height: 1200,
    bg: "#2B4639",
    accent: "#D1AE6C",
    warm: "#C2703D",
    pattern: "drop",
  },
  {
    name: "gallery-3",
    width: 1200,
    height: 900,
    bg: "#324436",
    accent: "#B8934A",
    warm: "#A86239",
    pattern: "leaf",
  },
  {
    name: "gallery-4",
    width: 1200,
    height: 900,
    bg: "#1F3A2E",
    accent: "#B8934A",
    warm: "#C2703D",
    pattern: "mandala",
  },
  {
    name: "gallery-5",
    width: 900,
    height: 1200,
    bg: "#273E33",
    accent: "#C59F57",
    warm: "#C2703D",
    pattern: "ripple",
  },
  {
    name: "gallery-6",
    width: 1200,
    height: 900,
    bg: "#2E473A",
    accent: "#B8934A",
    warm: "#B26B41",
    pattern: "grain",
  },
];

function buildSvg({ width, height, bg, accent, warm, pattern }) {
  const cx = width / 2;
  const cy = height / 2;
  const r = Math.min(width, height) * 0.28;

  let motif = "";
  if (pattern === "arch") {
    motif = `
      <path d="M${cx - r * 0.9} ${height * 0.88} V${cy - r * 0.2} A${r * 0.9} ${r * 0.9} 0 0 1 ${cx + r * 0.9} ${cy - r * 0.2} V${height * 0.88}" fill="none" stroke="${accent}" stroke-width="2" opacity="0.55"/>
      <circle cx="${cx}" cy="${cy - r * 0.15}" r="${r * 0.45}" fill="${warm}" opacity="0.22"/>
      <circle cx="${cx}" cy="${cy - r * 0.15}" r="${r * 0.68}" fill="none" stroke="${accent}" stroke-width="1.5" opacity="0.35"/>
    `;
  } else if (pattern === "drop") {
    motif = `
      <path d="M${cx} ${cy - r} C${cx + r * 0.7} ${cy - r * 0.1} ${cx + r * 0.7} ${cy + r * 0.65} ${cx} ${cy + r * 0.95} C${cx - r * 0.7} ${cy + r * 0.65} ${cx - r * 0.7} ${cy - r * 0.1} ${cx} ${cy - r} Z" fill="${warm}" opacity="0.28" stroke="${accent}" stroke-width="2"/>
      <circle cx="${cx}" cy="${cy + r * 0.2}" r="${r * 0.35}" fill="none" stroke="${accent}" stroke-width="1.5" opacity="0.45"/>
    `;
  } else if (pattern === "mandala") {
    motif = `
      <circle cx="${cx}" cy="${cy}" r="${r * 1.05}" fill="none" stroke="${accent}" stroke-width="1.5" opacity="0.4"/>
      <circle cx="${cx}" cy="${cy}" r="${r * 0.72}" fill="none" stroke="${accent}" stroke-width="1.5" opacity="0.55"/>
      <circle cx="${cx}" cy="${cy}" r="${r * 0.38}" fill="${warm}" opacity="0.25" stroke="${accent}" stroke-width="1.5"/>
      <path d="M${cx - r * 1.2} ${cy} H${cx + r * 1.2} M${cx} ${cy - r * 1.2} V${cy + r * 1.2}" stroke="${accent}" stroke-width="1" opacity="0.28"/>
    `;
  } else if (pattern === "portrait") {
    motif = `
      <circle cx="${cx}" cy="${cy - r * 0.35}" r="${r * 0.42}" fill="${warm}" opacity="0.16" stroke="${accent}" stroke-width="1.5"/>
      <path d="M${cx - r * 0.75} ${height * 0.9} C${cx - r * 0.7} ${cy + r * 0.25} ${cx + r * 0.7} ${cy + r * 0.25} ${cx + r * 0.75} ${height * 0.9}" fill="${warm}" opacity="0.12" stroke="${accent}" stroke-width="1.5"/>
    `;
  } else {
    motif = `
      <path d="M${cx - r} ${cy + r * 0.6} Q${cx} ${cy - r * 1.1} ${cx + r} ${cy - r * 0.4} Q${cx} ${cy + r * 0.9} ${cx - r} ${cy + r * 0.6} Z" fill="${warm}" opacity="0.24" stroke="${accent}" stroke-width="2"/>
      <path d="M${cx - r * 0.85} ${cy + r * 0.5} Q${cx} ${cy - r * 0.05} ${cx + r * 0.85} ${cy - r * 0.35}" fill="none" stroke="${accent}" stroke-width="1.5" opacity="0.55"/>
    `;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <defs>
      <radialGradient id="g" cx="50%" cy="42%" r="65%">
        <stop offset="0%" stop-color="${warm}" stop-opacity="0.32"/>
        <stop offset="100%" stop-color="${bg}" stop-opacity="1"/>
      </radialGradient>
    </defs>
    <rect width="${width}" height="${height}" fill="${bg}"/>
    <rect width="${width}" height="${height}" fill="url(#g)"/>
    ${motif}
  </svg>`;
}

async function run() {
  for (const slot of SLOTS) {
    const svg = buildSvg(slot);
    const dest = path.join(OUT_DIR, `${slot.name}.png`);
    await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(dest);
  }
  console.log(`Generated ${SLOTS.length} placeholder source images in ${OUT_DIR}`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
