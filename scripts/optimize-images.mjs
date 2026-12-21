// Resizes and recompresses source photos in public/ in place.
// Next.js still generates responsive WebP variants at request time; this keeps the originals it reads from small.
// Usage: node scripts/optimize-images.mjs [--dry]
import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const dry = process.argv.includes("--dry");

// Full-bleed banners are shown edge to edge on wide screens.
const fullBleed = new Set(["public/eye-test.jpg", "public/images/cta-glasses.jpg"]);
const maxWidth = (file) => (fullBleed.has(file) ? 2560 : 2048);

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });

const jobs = [
  ...walk("public/images")
    .concat("public/eye-test.jpg")
    .filter((f) => /\.jpe?g$/i.test(f) && !f.endsWith("og-image.jpg"))
    .map((file) => ({
      file,
      run: (img) => img.resize({ width: maxWidth(file), withoutEnlargement: true }).toColourspace("srgb").jpeg({ quality: 82, progressive: true, mozjpeg: true }),
    })),
  {
    file: "public/images/logo.png",
    run: (img) => img.resize({ width: 640, withoutEnlargement: true }).png({ compressionLevel: 9, palette: true, quality: 95, effort: 10 }),
  },
];

let before = 0;
let after = 0;
for (const { file, run } of jobs) {
  const input = readFileSync(file);
  const meta = await sharp(input).metadata();
  const output = await run(sharp(input).rotate()).toBuffer();
  const out = await sharp(output).metadata();
  // Skip files that are already small enough that re-encoding would only add generation loss.
  const keep = output.length < input.length * 0.9;
  before += input.length;
  after += keep ? output.length : input.length;
  const kb = (n) => `${Math.round(n / 1024)} KB`.padStart(8);
  console.log(`${keep ? "✓" : "–"} ${kb(input.length)} → ${kb(keep ? output.length : input.length)}  ${meta.width}x${meta.height} → ${keep ? `${out.width}x${out.height}` : "unchanged"}  ${file}`);
  if (keep && !dry) writeFileSync(file, output);
}
console.log(`\nTotal ${(before / 1048576).toFixed(1)} MB → ${(after / 1048576).toFixed(1)} MB${dry ? " (dry run)" : ""}`);
