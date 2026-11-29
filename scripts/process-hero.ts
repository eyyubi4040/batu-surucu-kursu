import sharp from "sharp";
import { resolve } from "path";

const dir = "C:/Users/EyCodex/.gemini/antigravity/brain/d472a331-3aa7-489e-8625-4e681c73e07b";
const campusPath = `${dir}/batu_driving_school_hero_campus_1795971834565.jpg`;
const actionPath = `${dir}/batu_driving_school_fleet_action_1795971876866.jpg`;

const outDir = resolve("assets", "images");

// High resolution WebP for big hero display
await sharp(campusPath)
  .resize(1920, null, { withoutEnlargement: true })
  .webp({ quality: 88, effort: 5 })
  .toFile(resolve(outDir, "hero-campus.webp"));

await sharp(actionPath)
  .resize(1920, null, { withoutEnlargement: true })
  .webp({ quality: 88, effort: 5 })
  .toFile(resolve(outDir, "hero-action.webp"));

console.log("Processed hero images successfully to WebP 1920w!");
