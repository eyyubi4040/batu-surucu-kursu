import sharp from "sharp";
import { resolve } from "path";

const dir = "C:/Users/EyCodex/.gemini/antigravity/brain/d472a331-3aa7-489e-8625-4e681c73e07b";
const cockpitPath = `${dir}/batu_hero_bg_driver_pov_1795972246511.jpg`;
const highwayPath = `${dir}/batu_hero_bg_modern_highway_1795972257494.jpg`;

const outDir = resolve("assets", "images");

// High resolution WebP for full-bleed hero background
await sharp(cockpitPath)
  .resize(2000, null, { withoutEnlargement: true })
  .webp({ quality: 86, effort: 5 })
  .toFile(resolve(outDir, "hero-bg-cockpit.webp"));

await sharp(highwayPath)
  .resize(2000, null, { withoutEnlargement: true })
  .webp({ quality: 86, effort: 5 })
  .toFile(resolve(outDir, "hero-bg-highway.webp"));

console.log("Full-bleed hero backgrounds converted to WebP!");
