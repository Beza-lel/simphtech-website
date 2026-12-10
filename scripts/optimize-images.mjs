#!/usr/bin/env node
/**
 * Compresses the raster images in public/ in place.
 *
 * Source images come out of Figma/exports at full resolution, which makes the
 * repo heavy and gives next/image far more pixels than any layout asks for.
 * This downscales anything past MAX_EDGE and re-encodes it, keeping the same
 * path and format so no component has to change.
 *
 *   bun run images:optimize            # compress everything that shrinks
 *   bun run images:check               # dry run, just report the savings
 *   node scripts/optimize-images.mjs --max 1600 public/projects
 *
 * A file is only overwritten when the new encode is actually smaller, so
 * re-running is a no-op once everything has been processed.
 */

import { readdir, readFile, stat, writeFile } from "node:fs/promises";
import { extname, join } from "node:path";
import sharp from "sharp";

const RASTER = new Set([".png", ".jpg", ".jpeg"]);

const argv = process.argv.slice(2);
const dryRun = argv.includes("--dry") || argv.includes("--check");
const flagValue = (name, fallback) => {
  const i = argv.indexOf(`--${name}`);
  return i === -1 ? fallback : Number(argv[i + 1]);
};

// Longest edge we ever need: the widest layout slot is a full-bleed hero on a
// 1440 frame, doubled for 2x screens.
const MAX_EDGE = flagValue("max", 2880);
const JPEG_QUALITY = flagValue("jpeg-quality", 80);
const PNG_QUALITY = flagValue("png-quality", 80);

// Positional args are paths; skip flags and the values that belong to them.
const VALUE_FLAGS = new Set(["--max", "--jpeg-quality", "--png-quality"]);
const roots = argv.filter(
  (arg, i) => !(arg.startsWith("--") || VALUE_FLAGS.has(argv[i - 1]))
);
const targets = roots.length > 0 ? roots : ["public"];

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      yield* walk(path);
    } else if (RASTER.has(extname(entry.name).toLowerCase())) {
      yield path;
    }
  }
}

async function encode(path) {
  const input = await readFile(path);
  const image = sharp(input, { failOn: "none" });
  const meta = await image.metadata();

  const longest = Math.max(meta.width ?? 0, meta.height ?? 0);
  const pipeline =
    longest > MAX_EDGE
      ? image.resize({
          height: meta.height > meta.width ? MAX_EDGE : undefined,
          width: meta.width >= meta.height ? MAX_EDGE : undefined,
          withoutEnlargement: true,
        })
      : image;

  // Palette quantization is what actually moves the needle on PNG; effort 10
  // is slow but this only runs when someone adds new art.
  const output =
    meta.format === "png"
      ? pipeline.png({
          compressionLevel: 9,
          effort: 10,
          palette: true,
          quality: PNG_QUALITY,
        })
      : pipeline.jpeg({ mozjpeg: true, quality: JPEG_QUALITY });

  return { before: input.length, buffer: await output.toBuffer(), meta };
}

const mb = (bytes) => (bytes / 1024 ** 2).toFixed(2);

let totalBefore = 0;
let totalAfter = 0;
let touched = 0;

// Resolve the target paths up front. The per-file encoding further down stays
// sequential on purpose, so only one decoded image is ever held in memory.
const resolvedTargets = await Promise.all(
  targets.map(async (target) => ({
    info: await stat(target).catch(() => null),
    target,
  }))
);

for (const { target, info } of resolvedTargets) {
  if (!info) {
    console.error(`skip: ${target} does not exist`);
    continue;
  }

  const files = info.isDirectory() ? walk(target) : [target];
  // biome-ignore lint/performance/noAwaitInLoops: encoding decodes a full-resolution image, so the files are processed one at a time on purpose to keep peak memory flat.
  for await (const file of files) {
    const { before, buffer, meta } = await encode(file);
    const after = buffer.length;
    totalBefore += before;

    if (after >= before) {
      totalAfter += before;
      continue;
    }

    totalAfter += after;
    touched += 1;
    const saved = (((before - after) / before) * 100).toFixed(0);
    console.log(
      `${dryRun ? "would save" : "saved"} ${saved}%  ${mb(before)} → ${mb(after)} MB  ${file}` +
        (Math.max(meta.width, meta.height) > MAX_EDGE
          ? `  (resized from ${meta.width}x${meta.height})`
          : "")
    );

    if (!dryRun) {
      await writeFile(file, buffer);
    }
  }
}

console.log(
  `\n${touched} file(s) ${dryRun ? "would shrink" : "rewritten"}: ${mb(totalBefore)} → ${mb(totalAfter)} MB ` +
    `(${(((totalBefore - totalAfter) / (totalBefore || 1)) * 100).toFixed(1)}% smaller)`
);
