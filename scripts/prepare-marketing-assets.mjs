import fs from "node:fs/promises";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const sharp = require("sharp");
const source = process.argv[2] ?? "C:/Wings Website";
const output = path.resolve("public/product");
const sources = {
  dashboard: "Dashboard/IMG_1358.PNG",
  clients: "Clients/IMG_1359.PNG",
  "client-profile": "Clients/IMG_1361.PNG",
  workout: "Workout/IMG_1368.PNG",
  exercises: "Workout/IMG_1363.PNG",
  "set-types": "Workout/IMG_1366.PNG",
  templates: "Templates/IMG_1362.PNG",
  nutrition: "Nutrition/IMG_1371.PNG",
  meal: "Nutrition/IMG_1373.PNG",
  portions: "Nutrition/IMG_1374.PNG",
  "nutrition-mode": "Nutrition/IMG_1376.PNG",
  progress: "Progress/IMG_1380.PNG",
  measurements: "Progress/IMG_1386.PNG",
  photos: "Progress/IMG_1382.PNG",
  chat: "Chat/IMG_1388.PNG",
  conversations: "Chat/IMG_1387.PNG",
  packages: "Payments/IMG_1389.PNG",
  "package-list": "Payments/IMG_1390.PNG",
  "payment-history": "Payments/IMG_1391.PNG",
  "languages-italian": "Languages/IMG_1395.PNG",
  "translated-meal": "Languages/IMG_1396.PNG",
};

await fs.mkdir(output, { recursive: true });
let originalBytes = 0;
let optimizedBytes = 0;
for (const [name, file] of Object.entries(sources)) {
  const input = path.join(source, file);
  originalBytes += (await fs.stat(input)).size;
  // Remove only the iOS status bar. Preserve the complete application UI and aspect ratio.
  const info = await sharp(input).metadata();
  const result = await sharp(input)
    .extract({
      left: 0,
      top: 132,
      width: info.width,
      height: info.height - 132,
    })
    .resize({ width: 780, withoutEnlargement: true })
    .webp({ quality: 86, effort: 5 })
    .toFile(path.join(output, `${name}.webp`));
  optimizedBytes += result.size;
}

for (const name of ["workout", "nutrition", "progress"]) {
  const phone = await sharp(path.join(output, `${name}.webp`))
    .resize({ width: 270 })
    .webp()
    .toBuffer();
  await sharp({
    create: { width: 960, height: 600, channels: 3, background: "#1e293b" },
  })
    .composite([{ input: phone, left: 345, top: 35 }])
    .webp({ quality: 85 })
    .toFile(path.join(output, `demo-${name}.webp`));
}

// Social sharing artwork uses the same authentic product captures as the homepage.
const dashboard = await sharp(path.join(output, "dashboard.webp"))
  .resize({ width: 218 })
  .png()
  .toBuffer();
const workout = await sharp(path.join(output, "workout.webp"))
  .resize({ width: 190 })
  .png()
  .toBuffer();
const logo = await sharp("public/wings-logo.png")
  .resize({ width: 94 })
  .png()
  .toBuffer();
const headline = Buffer.from(
  `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><g font-family="Arial, sans-serif"><text x="64" y="170" fill="#f1f5f9" font-weight="700" font-size="32">Wings</text><text x="64" y="278" fill="#ffffff" font-weight="700" font-size="64">Coach smarter.</text><text x="64" y="357" fill="#38bdf8" font-weight="700" font-size="64">Grow faster.</text><text x="66" y="426" fill="#94a3b8" font-size="23">Your coaching business. One powerful app.</text><text x="66" y="550" fill="#2dd4bf" font-size="20">wingsapp.fit</text></g></svg>`,
);
await sharp({
  create: { width: 1200, height: 630, channels: 3, background: "#0f172a" },
})
  .composite([
    { input: workout, left: 938, top: 128 },
    { input: dashboard, left: 716, top: 74 },
    { input: logo, left: 65, top: 58 },
    { input: headline, left: 0, top: 0 },
  ])
  .png()
  .toFile("public/og-image.png");
console.log(
  `Prepared ${Object.keys(sources).length} authentic screenshots: ${(originalBytes / 1e6).toFixed(2)} MB -> ${(optimizedBytes / 1e6).toFixed(2)} MB. Originals unchanged.`,
);
