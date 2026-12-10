#!/usr/bin/env node
/**
 * Converts fully opaque PNGs in public/ to JPEG and rewrites every reference
 * to them in the source tree.
 *
 * Most of the case-study art is photographic but was exported as PNG, which
 * costs 3-4x the bytes for no benefit. Anything with real transparency (logos,
 * icons, the hero grids) is left alone — JPEG has no alpha channel.
 *
 *   bun run images:to-jpeg --check   # list what would convert, no writes
 *   bun run images:to-jpeg
 *
 * A PNG is only converted when the JPEG is smaller AND at least one reference
 * to it exists in the source tree; anything referenced dynamically (a path
 * built at runtime) would silently 404, so unreferenced files are reported and
 * skipped rather than guessed at.
 */

import {
  readdirSync,
  readFileSync,
  statSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { extname, join, sep } from "node:path";
import sharp from "sharp";

const argv = process.argv.slice(2);
const dryRun = argv.includes("--check") || argv.includes("--dry");
const qualityIndex = argv.indexOf("--quality");
const QUALITY = qualityIndex === -1 ? 82 : Number(argv[qualityIndex + 1]);

const SOURCE_EXTENSIONS = new Set([
  ".ts",
  ".tsx",
  ".js",
  ".jsx",
  ".mdx",
  ".md",
  ".json",
  ".css",
]);
const IGNORED_DIRECTORIES = new Set([
  "node_modules",
  ".next",
  ".git",
  "public",
]);

const posix = (path) => path.split(sep).join("/");

function walk(dir, predicate, skipDirs = new Set()) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      return skipDirs.has(entry.name) ? [] : walk(path, predicate, skipDirs);
    }
    return predicate(entry.name) ? [posix(path)] : [];
  });
}

const pngs = walk("public", (name) => extname(name).toLowerCase() === ".png");
const sourceFiles = walk(
  ".",
  (name) => SOURCE_EXTENSIONS.has(extname(name).toLowerCase()),
  IGNORED_DIRECTORIES
);
const sources = new Map(sourceFiles.map((f) => [f, readFileSync(f, "utf8")]));

const mb = (bytes) => (bytes / 1024 ** 2).toFixed(2);

const converted = [];
const skipped = { notSmaller: [], transparent: [], unreferenced: [] };
let before = 0;
let after = 0;

for (const png of pngs) {
  // `/public` is the web root, so that prefix is what appears in src strings.
  const webPath = png.replace(/^public/, "");
  const referencedIn = [...sources].filter(([, code]) =>
    code.includes(webPath)
  );

  // biome-ignore lint/performance/noAwaitInLoops: reading stats decodes the whole PNG, and these run to 4000x3000. Doing them concurrently would hold every source in memory at once; one at a time is the point.
  const stats = await sharp(png).stats();
  if (!stats.isOpaque) {
    skipped.transparent.push(png);
    continue;
  }
  if (referencedIn.length === 0) {
    skipped.unreferenced.push(png);
    continue;
  }

  const originalSize = statSync(png).size;
  const buffer = await sharp(png)
    .jpeg({ mozjpeg: true, quality: QUALITY })
    .toBuffer();
  if (buffer.length >= originalSize) {
    skipped.notSmaller.push(png);
    continue;
  }

  const jpegPath = png.replace(/\.png$/i, ".jpg");
  before += originalSize;
  after += buffer.length;
  converted.push({
    jpegPath,
    originalSize,
    png,
    referencedIn,
    size: buffer.length,
  });

  console.log(
    `${dryRun ? "would convert" : "converted"} ${mb(originalSize)} → ${mb(buffer.length)} MB  ${png}` +
      `  (${referencedIn.length} reference${referencedIn.length === 1 ? "" : "s"})`
  );

  if (!dryRun) {
    writeFileSync(jpegPath, buffer);
    unlinkSync(png);
    for (const [file] of referencedIn) {
      const next = sources
        .get(file)
        .split(webPath)
        .join(webPath.replace(/\.png$/i, ".jpg"));
      sources.set(file, next);
      writeFileSync(file, next);
    }
  }
}

const report = (label, list) =>
  list.length > 0 &&
  console.log(`\n${label} (${list.length}):\n  ${list.join("\n  ")}`);

report("kept as PNG — has transparency", skipped.transparent);
report("kept as PNG — JPEG was not smaller", skipped.notSmaller);
report(
  "kept as PNG — no reference found in source, check by hand",
  skipped.unreferenced
);

console.log(
  `\n${converted.length} file(s) ${dryRun ? "would convert" : "converted"}: ` +
    `${mb(before)} → ${mb(after)} MB (${(((before - after) / (before || 1)) * 100).toFixed(1)}% smaller)`
);
