import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = "https://holistichorizonbali.com/wp-content/uploads";
const assets = [
  ["hero-pavilion", "2025/05/20200612-DSC09450-HDR-scaled.jpg"],
  ["hero-shala", "2025/05/P1064690-scaled.jpg"],
  ["hero-garden", "2025/05/P1064661-scaled.jpg"],
  ["story-pavilion", "2024/11/775419524_01-3648-2048x1303.jpg"],
  ["story-garden", "2024/11/P1064699-2048x1365.jpg"],
  ["story-welcome", "2024/11/775419524_01-3733-2048x1302.jpg"],
  ["retreat-group", "2024/10/Host-a-Retreat3-2048x931.jpg"],
  ["retreat-detail", "2025/05/DSC00631-2048x1365.jpg"],
  ["room-luxury", "2024/10/DSC00652-2048x1365.jpg"],
  ["room-studio", "2024/10/Boutique-Apartment-Studio-54-2048x1365.jpg"],
  ["room-garden", "2024/10/P1066132-2048x1365.jpg"],
  ["room-villa", "2025/06/P1064651-2048x1365.jpg"],
  ["wellness-shala", "2024/11/P1066164-2048x1365.jpg"],
  ["wellness-platform", "2024/11/P1066200-2048x1365.jpg"],
  ["wellness-studio", "2024/12/775419524_01-6828-2048x1365.jpg"],
  ["wellness-dome", "2025/05/20200612-DSC09462-HDR-2048x1365.jpg"],
  ["food-main", "2024/11/775419524_01-3727-2048x1365.jpg"],
  ["food-table", "2025/06/Nutricion-2-scaled-e1749275126305-2048x1362.jpg"],
  ["food-juice", "2025/06/side-view-organic-fresh-juices-bottles-served-with-tubes-fruits-wooden-cutting-board-2048x1367.jpg"],
  ["practice-psychotherapy", "2025/06/Bodybased-Psychotherapy-scaled.jpg"],
  ["practice-breathwork", "2025/06/Breathwork-scaled-e1750485965738.jpg"],
  ["practice-nutrition", "2025/06/Holistic-Nutricion-scaled.jpg"],
  ["practice-inner-work", "2025/06/Inner-work-scaled.jpg"],
  ["practice-sound", "2025/06/Sound-Healing-scaled.jpg"],
  ["practice-bodywork", "2025/06/Therapetic-Body-Treatments-scaled.jpg"],
  ["practice-yoga", "2025/06/Yoga-and-Movement-practices-scaled.jpg"],
  ["bali-ricefields", "2025/06/Bali-Ricefield-Terraces.jpg-scaled-e1750485426752.jpg"],
  ["bali-hiking", "2025/06/Hiking.jpg-scaled-e1750485643651.jpg"],
  ["bali-offerings", "2025/06/Offerings-scaled.jpg"],
  ["bali-rafting", "2025/06/Rafting-scaled-e1750485583206.jpg"],
  ["bali-ocean", "2025/06/Surfing-scaled.jpg"],
  ["bali-temples", "2025/06/Temple-scaled-e1750485703571.jpg"],
  ["bali-kecak", "2025/06/Traditional-Kecack-Dance.jpg-scaled-e1750485736201.jpg"],
  ["bali-melukat", "2025/06/Water-Ceremony-scaled-e1750485772890.jpg"],
  ["bali-waterfalls", "2025/06/Waterfalls-scaled.jpg"],
];

const sourceDir = path.join(".reference", "original-assets");
const outputDir = path.join("public", "images");
await mkdir(sourceDir, { recursive: true });
await mkdir(outputDir, { recursive: true });
await mkdir("app", { recursive: true });

async function download(name, source) {
  const file = path.join(sourceDir, `${name}.jpg`);
  try {
    await readFile(file);
    return file;
  } catch {}

  const response = await fetch(`${root}/${source}`, {
    headers: { "User-Agent": "Mozilla/5.0" },
  });
  if (!response.ok) throw new Error(`${response.status} ${name}`);
  const buffer = Buffer.from(await response.arrayBuffer());
  await writeFile(file, buffer);
  return file;
}

const stats = [];
let cursor = 0;
const workers = Array.from({ length: 4 }, async () => {
  while (cursor < assets.length) {
    const index = cursor++;
    const [name, source] = assets[index];
    const input = await download(name, source);
    const image = sharp(input).rotate();
    const metadata = await image.metadata();
    const outputs = [];
    for (const width of [800, 1600]) {
      const output = path.join(outputDir, `${name}-${width}.webp`);
      const resized = await image
        .clone()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: name.startsWith("hero-") ? 80 : 76, effort: 5 })
        .toFile(output);
      outputs.push({ width: resized.width, height: resized.height, size: resized.size });
    }
    stats.push({ name, source: `${root}/${source}`, originalWidth: metadata.width, originalHeight: metadata.height, outputs });
    console.log(`Optimized ${name}`);
  }
});
await Promise.all(workers);

const lotus = await sharp(".reference/lotus.png")
  .resize({ width: 480 })
  .png({ compressionLevel: 9, palette: true, quality: 90 })
  .toBuffer();
await writeFile(path.join(outputDir, "lotus.png"), lotus);
await sharp(".reference/lotus.png")
  .resize({ width: 104, height: 70, fit: "inside" })
  .extend({ top: 29, bottom: 29, left: 12, right: 12, background: "#332F2B" })
  .flatten({ background: "#332F2B" })
  .png({ compressionLevel: 9 })
  .toFile("app/icon.png");

const total = stats.reduce((sum, item) => sum + item.outputs.reduce((n, output) => n + output.size, 0), 0);
await writeFile(path.join(".reference", "image-stats.json"), JSON.stringify({ total, stats }, null, 2));
console.log(`Optimized image payload: ${(total / 1024 / 1024).toFixed(2)} MiB across ${stats.length} photographs`);
