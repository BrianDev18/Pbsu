#!/usr/bin/env node
/**
 * Regenera los íconos PWA del proyecto a partir de un SVG fuente (con sharp).
 * Uso: npm run icons
 */
import { mkdirSync, writeFileSync } from "node:fs";
import sharp from "sharp";

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="96" fill="#0d1424"/>
  <rect x="80" y="112" width="352" height="240" rx="40" fill="#ffd23f"/>
  <rect x="112" y="144" width="96" height="80" rx="12" fill="#0d1424"/>
  <rect x="232" y="144" width="80" height="80" rx="12" fill="#0d1424"/>
  <rect x="336" y="144" width="64" height="80" rx="12" fill="#0d1424"/>
  <rect x="80" y="256" width="352" height="48" fill="#38a9e0"/>
  <circle cx="168" cy="380" r="48" fill="#0d1424" stroke="#e2e8f0" stroke-width="16"/>
  <circle cx="360" cy="380" r="48" fill="#0d1424" stroke="#e2e8f0" stroke-width="16"/>
</svg>
`;

mkdirSync("public", { recursive: true });
const src = Buffer.from(svg);

const targets = [
  ["public/icon-512.png", 512],
  ["public/icon-192.png", 192],
  ["public/apple-touch-icon.png", 180],
];

for (const [out, size] of targets) {
  await sharp(src, { density: 300 }).resize(size, size).png().toFile(out);
  console.log(`✓ ${out}`);
}
console.log("Íconos regenerados.");
