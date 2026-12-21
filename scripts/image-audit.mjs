import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });

const source = ["app", "components", "lib"]
  .flatMap(walk)
  .filter((f) => /\.(tsx?|css|json)$/.test(f))
  .map((f) => readFileSync(f, "utf8"))
  .join("\n");

const referenced = new Set([...source.matchAll(/["'(]\/([^"'()\s]+\.(?:jpe?g|png|webp|gif|svg|avif|ico))/gi)].map((m) => m[1]));

const files = walk("public").map((f) => ({ path: relative("public", f), size: statSync(f).size }));
const used = files.filter((f) => referenced.has(f.path));
const unused = files.filter((f) => !referenced.has(f.path) && /\.(jpe?g|png|webp|gif|svg|avif)$/i.test(f.path));
const missing = [...referenced].filter((r) => !files.some((f) => f.path === r));

const mb = (list) => (list.reduce((s, f) => s + f.size, 0) / 1048576).toFixed(1) + " MB";
console.log(`used ${used.length} files, ${mb(used)}`);
console.log(`unused ${unused.length} files, ${mb(unused)}`);
if (process.argv.includes("--list")) {
  console.log("\nUSED (largest first)");
  used.sort((a, b) => b.size - a.size).forEach((f) => console.log(`${(f.size / 1024).toFixed(0).padStart(6)} KB  ${f.path}`));
  console.log("\nUNUSED");
  unused.forEach((f) => console.log(`${(f.size / 1024).toFixed(0).padStart(6)} KB  ${f.path}`));
}
if (missing.length) console.log("\nREFERENCED BUT MISSING", missing);
