// Makes small WebP copies of every painting photo (480/960/1600 px wide) so phones
// download a fraction of the full-size JPEG. Writes public/img/<key>-<width>.webp and
// src/data/image-variants.json. Runs before every build; skips files already made.
import { existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";
import sharp from "sharp";

const WIDTHS = [480, 960, 1600];
const OUT = "public/img";
mkdirSync(OUT, { recursive: true });
const manifest = {};
let made = 0;

async function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) { await walk(p); continue; }
    if (!name.endsWith(".jpg")) continue;
    const key = basename(name, ".jpg");
    const { width = 0 } = await sharp(p).metadata();
    const widths = WIDTHS.filter((w) => w < width * 0.95);
    if (!widths.length) continue;
    for (const w of widths) {
      const target = join(OUT, `${key}-${w}.webp`);
      if (existsSync(target)) continue;
      await sharp(p).rotate().resize({ width: w }).webp({ quality: 78 }).toFile(target);
      made++;
    }
    manifest[key] = widths;
  }
}
await walk("src/assets");
writeFileSync("src/data/image-variants.json", JSON.stringify(manifest, null, 1) + "\n");
console.log(`variants: ${made} new, ${Object.keys(manifest).length} photos`);
