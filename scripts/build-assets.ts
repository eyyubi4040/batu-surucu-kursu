/**
 * Logo kaynağından web + PWA varlıklarını üretir.
 * Kullanım: bun run scripts/build-assets.ts
 * Çıktı: assets/ (GCS'e upload-assets.ts ile yüklenir)
 */
import sharp from "sharp";
import { mkdirSync } from "node:fs";

const SRC = "logo-source.png";
mkdirSync("assets/icons", { recursive: true });

// Şeffaf kenarları kırp (düşük alfa gürültüsünü yok say)
const trimmed = await sharp(SRC).trim({ threshold: 10 }).png().toBuffer();
const meta = await sharp(trimmed).metadata();
console.log("trimmed", meta.width, meta.height);

await sharp(trimmed).resize({ width: 1200 }).webp({ quality: 86 }).toFile("assets/logo.webp");
await sharp(trimmed).resize({ width: 560 }).webp({ quality: 86 }).toFile("assets/logo-560.webp");
await sharp(trimmed).resize({ width: 280 }).webp({ quality: 88 }).toFile("assets/logo-280.webp");
await sharp(trimmed).resize({ width: 800 }).png({ compressionLevel: 9, palette: true }).toFile("assets/logo.png");

const BG = { r: 10, g: 10, b: 12, alpha: 1 };

async function icon(size: number, pad: number, out: string, round = false) {
  const inner = Math.round(size * (1 - pad * 2));
  const logo = await sharp(trimmed).resize({ width: inner, height: inner, fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer();
  let img = sharp({ create: { width: size, height: size, channels: 4, background: BG } }).composite([{ input: logo, gravity: "center" }]);
  if (round) {
    const r = Math.round(size * 0.22);
    const mask = Buffer.from(`<svg width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${r}" ry="${r}"/></svg>`);
    const flat = await img.png().toBuffer();
    img = sharp(flat).composite([{ input: mask, blend: "dest-in" }]);
  }
  await img.png({ compressionLevel: 9 }).toFile(out);
}

await icon(192, 0.04, "assets/icons/icon-192.png");
await icon(512, 0.04, "assets/icons/icon-512.png");
await icon(512, 0.14, "assets/icons/maskable-512.png");
await icon(180, 0.06, "assets/icons/apple-touch-icon.png");
await icon(64, 0.02, "assets/icons/favicon-64.png", true);

// Open Graph görseli 1200x630
const ogLogo = await sharp(trimmed).resize({ width: 820 }).toBuffer();
const glow = Buffer.from(`<svg width="1200" height="630"><defs><radialGradient id="g" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#e11d2e" stop-opacity=".45"/><stop offset="1" stop-color="#0a0a0c" stop-opacity="0"/></radialGradient></defs><rect width="1200" height="630" fill="#0a0a0c"/><rect width="1200" height="630" fill="url(#g)"/></svg>`);
await sharp(glow).composite([{ input: ogLogo, gravity: "center" }]).jpeg({ quality: 86 }).toFile("assets/og-image.jpg");

console.log("✓ assets üretildi");
