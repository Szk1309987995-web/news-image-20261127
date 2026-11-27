// SPDX-License-Identifier: MIT
// Copies entry.png to the make.fun output directory.
import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

const here = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(here, "entry.png");
const dest = path.join(outDir, "entry.png");

fs.mkdirSync(outDir, { recursive: true });
fs.copyFileSync(src, dest);
fs.chmodSync(dest, 0o644);
console.log(`copied entry.png -> ${dest}`);
