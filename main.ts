// GPS excuse entry — u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9
// Writes the winning screened line (SCREENING.md, C16 — revised from C10) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, no dependencies, deterministic.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The map swore Miller's Lake was a shortcut, I believed it, and the bride has waited 47 minutes at the altar while the lake keeps your shoes.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry length ${LINE.length} outside 1-200 characters`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (LINE.includes("\n")) {
  throw new Error("entry must be exactly one line");
}

writeFileSync(outPath, LINE, "utf8");

// Read back and verify byte-identical output.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("verification failed: entry.txt does not match the winning line");
}
console.log(`wrote ${written.length} chars to ${outPath}`);
