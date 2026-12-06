// SPDX-License-Identifier: MIT
// make.fun entry: What You'd Do With Your Last $100
// Writes a single line (<=280 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, standard library only.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));

function resolveOutputDir() {
  const raw = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  return isAbsolute(raw) ? resolve(raw) : resolve(scriptDir, raw);
}

// The answer: concrete, honest, and specific about the money —
// groceries first, because a full stomach buys time to fix the rest.
const LINE =
  "My last $100 goes to a month of groceries: rice, eggs, beans, and oil — not because it's inspiring, but because being broke with a full stomach beats being broke and hungry while I figure out the next paycheck.";

const MAX_CHARS = 280;

function main() {
  const line = LINE.trim();
  // Count characters as code points, matching how a UTF-8 gate counts text.
  const charCount = [...line].length;
  if (charCount === 0 || charCount > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${charCount}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line + "\n", "utf8");
  console.log(`wrote ${outPath} (${charCount} chars): ${line}`);
}

main();
