import sharp from "sharp";
import fs from "fs";
import path from "path";

const BRAIN_DIR = "C:\\Users\\EyCodex\\.gemini\\antigravity\\brain\\d472a331-3aa7-489e-8625-4e681c73e07b";
const TARGET_DIR = path.resolve("assets", "images");

if (!fs.existsSync(TARGET_DIR)) {
  fs.mkdirSync(TARGET_DIR, { recursive: true });
}

const mappings = [
  { prefix: "hero_driver_", out: "hero-driver.webp", width: 1600 },
  { prefix: "training_fleet_", out: "training-fleet.webp", width: 1400 },
  { prefix: "motorcycle_course_", out: "motorcycle-course.webp", width: 1200 },
  { prefix: "driving_classroom_", out: "driving-classroom.webp", width: 1200 },
  { prefix: "exam_study_", out: "exam-study.webp", width: 1200 },
];

const files = fs.readdirSync(BRAIN_DIR);

for (const m of mappings) {
  const match = files.filter((f) => f.startsWith(m.prefix) && f.endsWith(".jpg")).pop();
  if (match) {
    const srcPath = path.join(BRAIN_DIR, match);
    const destPath = path.join(TARGET_DIR, m.out);
    console.log(`Processing: ${match} -> ${m.out}`);
    await sharp(srcPath)
      .resize({ width: m.width, withoutEnlargement: true })
      .webp({ quality: 85, effort: 4 })
      .toFile(destPath);
    const stat = fs.statSync(destPath);
    console.log(`✓ Saved ${m.out} (${Math.round(stat.size / 1024)} KB)`);
  } else {
    console.warn(`⚠️ No match found for prefix: ${m.prefix}`);
  }
}

console.log("All images processed successfully!");
