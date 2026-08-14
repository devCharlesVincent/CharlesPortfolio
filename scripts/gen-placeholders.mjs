import { writeFileSync, mkdirSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const pub = join(__dirname, "..", "public");

const GRAD_ID = "g";

function card({
  w = 800,
  h = 600,
  label,
  sub,
  seed = 0,
  compact = false,
}) {
  const angle = 120 + (seed % 5) * 15;
  const dotsCount = 22;
  let dots = "";
  for (let i = 0; i < dotsCount; i++) {
    const rx = (Math.sin(i * 12.9898 + seed) * 43758.5453) % 1;
    const ry = (Math.sin(i * 78.233 + seed) * 12543.234) % 1;
    const x = Math.abs(rx) * w;
    const y = Math.abs(ry) * h;
    const r = 1 + (Math.abs(rx * ry) % 1) * 2.2;
    dots += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(
      1
    )}" fill="#ffffff" opacity="${(0.06 + (Math.abs(rx) % 1) * 0.12).toFixed(2)}" />`;
  }

  const fontSize = compact ? 22 : w > 400 ? 34 : 20;
  const subSize = compact ? 12 : 16;

  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="${GRAD_ID}" x1="0%" y1="0%" x2="100%" y2="100%" gradientTransform="rotate(${angle})">
      <stop offset="0%" stop-color="#050505" />
      <stop offset="45%" stop-color="#111027" />
      <stop offset="75%" stop-color="#1c1030" />
      <stop offset="100%" stop-color="#0a0a12" />
    </linearGradient>
    <radialGradient id="glow1" cx="20%" cy="15%" r="60%">
      <stop offset="0%" stop-color="#00D4FF" stop-opacity="0.35" />
      <stop offset="100%" stop-color="#00D4FF" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="glow2" cx="85%" cy="85%" r="55%">
      <stop offset="0%" stop-color="#7F5AF0" stop-opacity="0.4" />
      <stop offset="100%" stop-color="#7F5AF0" stop-opacity="0" />
    </radialGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#${GRAD_ID})" />
  <rect width="${w}" height="${h}" fill="url(#glow1)" />
  <rect width="${w}" height="${h}" fill="url(#glow2)" />
  ${dots}
  <rect x="0" y="0" width="${w}" height="${h}" fill="none" stroke="#ffffff" stroke-opacity="0.06" />
  <text x="${w / 2}" y="${h / 2 - (sub ? 12 : 0)}" font-family="Arial, sans-serif" font-size="${fontSize}" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="middle">${label}</text>
  ${
    sub
      ? `<text x="${w / 2}" y="${h / 2 + 26}" font-family="Arial, sans-serif" font-size="${subSize}" fill="#33F3FF" text-anchor="middle" dominant-baseline="middle" letter-spacing="1">${sub}</text>`
      : ""
  }
</svg>`;
}

function avatarInitials(initials, seed = 0) {
  const angle = 100 + (seed % 4) * 20;
  return `<svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="a" x1="0%" y1="0%" x2="100%" y2="100%" gradientTransform="rotate(${angle})">
      <stop offset="0%" stop-color="#00D4FF" />
      <stop offset="100%" stop-color="#7F5AF0" />
    </linearGradient>
  </defs>
  <rect width="200" height="200" rx="100" fill="#111111" />
  <circle cx="100" cy="100" r="98" fill="none" stroke="url(#a)" stroke-width="2" opacity="0.6" />
  <text x="100" y="108" font-family="Arial, sans-serif" font-size="64" font-weight="700" fill="url(#a)" text-anchor="middle" dominant-baseline="middle">${initials}</text>
</svg>`;
}

const jobs = [
  { file: "avatar-placeholder.svg", svg: bigAvatar() },
  { file: "og-image.svg", svg: ogImage() },
  { file: "favicon.svg", svg: favicon() },
  { file: "projects/risk-ponder/cover.svg", svg: card({ label: "Risk-Ponder", sub: "EMERGENCY RESPONSE SYSTEM", seed: 1 }) },
  { file: "projects/hris/cover.svg", svg: card({ label: "Cross-Platform HRIS", sub: "REACT NATIVE · TYPESCRIPT", seed: 2 }) },
  { file: "projects/placeholder/cover.svg", svg: card({ label: "Your Next Project", sub: "PLACEHOLDER — REPLACE ME", seed: 3 }) },
  { file: "certificates/ra-scholar.svg", svg: card({ w: 500, h: 360, label: "RA Scholar", sub: "URDANETA CITY UNIVERSITY", seed: 4, compact: true }) },
  { file: "certificates/tulong-dunong.svg", svg: card({ w: 500, h: 360, label: "Tulong Dunong Scholar", sub: "CHED", seed: 5, compact: true }) },
  { file: "certificates/it-olympics.svg", svg: card({ w: 500, h: 360, label: "IT Olympics 2025", sub: "PYTHON PROGRAMMER", seed: 6, compact: true }) },
  { file: "blog/offline-first.svg", svg: card({ w: 800, h: 450, label: "Offline-First Sync", sub: "FLUTTER · FIREBASE", seed: 7 }) },
  { file: "blog/figma-to-rn.svg", svg: card({ w: 800, h: 450, label: "Figma → React Native", sub: "ACCESSIBILITY", seed: 8 }) },
  { file: "blog/lead-lessons.svg", svg: card({ w: 800, h: 450, label: "Leading a Capstone Team", sub: "CAREER NOTES", seed: 9 }) },
  { file: "testimonials/avatar-1.svg", svg: avatarInitials("EL", 1) },
  { file: "testimonials/avatar-2.svg", svg: avatarInitials("CA", 2) },
  { file: "testimonials/avatar-3.svg", svg: avatarInitials("PM", 3) },
];

function bigAvatar() {
  return `<svg width="480" height="480" viewBox="0 0 480 480" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#111111" />
      <stop offset="100%" stop-color="#050505" />
    </linearGradient>
    <linearGradient id="ring" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#00D4FF" />
      <stop offset="55%" stop-color="#7F5AF0" />
      <stop offset="100%" stop-color="#33F3FF" />
    </linearGradient>
  </defs>
  <rect width="480" height="480" rx="48" fill="url(#bg)" />
  <circle cx="240" cy="240" r="200" fill="none" stroke="url(#ring)" stroke-width="2" stroke-dasharray="6 10" opacity="0.55" />
  <circle cx="240" cy="190" r="72" fill="none" stroke="url(#ring)" stroke-width="3" />
  <path d="M 120 400 C 120 300 360 300 360 400" fill="none" stroke="url(#ring)" stroke-width="3" />
  <text x="240" y="450" font-family="Arial, sans-serif" font-size="15" fill="#7a7a7a" text-anchor="middle" letter-spacing="2">PHOTO PLACEHOLDER</text>
</svg>`;
}

function ogImage() {
  return card({ w: 1200, h: 630, label: "Charles Vincent Areola", sub: "BS INFORMATION TECHNOLOGY GRADUATE · FULL STACK DEVELOPER", seed: 0 });
}

function favicon() {
  return `<svg width="64" height="64" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="f" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#00D4FF" />
      <stop offset="100%" stop-color="#7F5AF0" />
    </linearGradient>
  </defs>
  <rect width="64" height="64" rx="16" fill="#050505" />
  <text x="32" y="36" font-family="Arial, sans-serif" font-size="26" font-weight="700" fill="url(#f)" text-anchor="middle" dominant-baseline="middle">CV</text>
</svg>`;
}

for (const { file, svg } of jobs) {
  const full = join(pub, file);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, svg, "utf-8");
  console.log("wrote", file);
}
