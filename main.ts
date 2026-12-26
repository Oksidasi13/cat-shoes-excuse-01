// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Late, sorry — my cat's loafed on my warm shoes, unblinking, collecting the rent I apparently owe her for living in my own house.";

const length = [...line].length;
if (length < 1 || length > 159 || line.includes("\n")) {
  throw new Error(`entry line must be one line of 1-159 characters, got ${length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
