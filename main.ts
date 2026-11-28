// main.ts — news-image-20261127 entry.
//
// The front page is stored as entry.png (rendered from the hand-written
// page in index.html). This program copies that file byte for byte into
// the harness output directory, after confirming it carries a PNG header.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const PNG_HEADER = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

const root = dirname(fileURLToPath(import.meta.url));
const imagePath = join(root, "entry.png");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.png");

if (!existsSync(imagePath)) {
  throw new Error(`missing entry image: ${imagePath}`);
}

const image = readFileSync(imagePath);
if (image.length < PNG_HEADER.length || !image.subarray(0, PNG_HEADER.length).equals(PNG_HEADER)) {
  throw new Error("entry.png is not a PNG file");
}

// The gate caps the image at 1 MiB; refuse early rather than ship an
// entry the scorer would mark invalid.
if (image.length > 1048576) {
  throw new Error(`entry.png is ${image.length} bytes, over the 1 MiB cap`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, image);
console.log(`entry.png (${image.length} bytes) -> ${outputPath}`);
