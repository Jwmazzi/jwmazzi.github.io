// Shrink oversized source images in content/ before committing them.
//
//   npm run shrink-images            resize anything over MAX px, in place
//   npm run shrink-images -- --dry   just report what would change
//   node scripts/shrink-images.js a.jpg b.png   only these files
//                                    (the .githooks/pre-commit hook does this)
//
// The site build (eleventy-img) already makes small 800/1600px copies for
// visitors; this keeps the *originals* in the repo from bloating git history.
// JPEGs are re-encoded at quality 85, PNGs stay lossless. Phone photos are
// rotated upright first, since EXIF orientation is dropped on re-encode.
// GIFs are skipped (animation). A file is only replaced if it gets smaller.

import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = "content";
const MAX = 2000;
const args = process.argv.slice(2);
const dry = args.includes("--dry");
const only = args.filter((a) => !a.startsWith("--"));

async function* walk(dir) {
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(p);
    else yield p;
  }
}

const mb = (n) => (n / 1048576).toFixed(1) + " MB";
let saved = 0;

for await (const file of only.length ? only : walk(ROOT)) {
  const ext = path.extname(file).toLowerCase();
  if (![".jpg", ".jpeg", ".png"].includes(ext)) continue;

  const input = await fs.readFile(file);
  const meta = await sharp(input).metadata();
  // Orientations 5-8 mean the stored pixels are sideways.
  const sideways = (meta.orientation ?? 1) >= 5;
  const w = sideways ? meta.height : meta.width;
  const h = sideways ? meta.width : meta.height;
  if (Math.max(w, h) <= MAX) continue;

  let pipeline = sharp(input)
    .rotate()
    .resize({ width: MAX, height: MAX, fit: "inside" });
  pipeline =
    ext === ".png"
      ? pipeline.png({ compressionLevel: 9 })
      : pipeline.jpeg({ quality: 85, mozjpeg: true });
  const output = await pipeline.toBuffer();

  if (output.length >= input.length) {
    console.log(`skip   ${file} (re-encode would not be smaller)`);
    continue;
  }
  saved += input.length - output.length;
  console.log(
    `${dry ? "would " : ""}shrink ${file}: ${w}x${h}, ${mb(input.length)} -> ${mb(output.length)}`,
  );
  if (!dry) await fs.writeFile(file, output);
}

console.log(`${dry ? "Would save" : "Saved"} ${mb(saved)}`);
