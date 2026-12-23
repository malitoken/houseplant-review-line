// One-liner entry for "Your Houseplant Writes Your Performance Review"
// on make.fun.
//
// Why the line works: the plant files in pure corporate appraisal
// language — exceeds/meets/needs improvement — but every rating is
// plant evidence: apologies instead of water, watering only once it
// looks dead, and the light rotation eternally promised for Monday.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Q4 review: exceeds expectations in apologizing, meets expectations in watering (twice, both after my funeral look), needs improvement in rotating me toward the light he keeps promising on Mondays.";

const MAX_CHARS = 200;

// Count Unicode code points, not UTF-16 units, so the gate measures characters.
const len = [...LINE].length;
if (len < 1 || len > MAX_CHARS) {
  throw new Error(`LINE must be 1-${MAX_CHARS} characters, got ${len}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("LINE must be a single line");
}
if (LINE !== LINE.trim()) {
  throw new Error("LINE must not have leading or trailing space");
}
if (LINE.includes("  ")) {
  throw new Error("LINE must not contain double spaces");
}
if (/https?:\/\/|www\./i.test(LINE)) {
  throw new Error("LINE must not contain links");
}
// Premise keywords: the appraisal voice (review, expectations, needs
// improvement) and the plant's grievances (watering, light).
for (const keyword of ["review", "expectations", "needs improvement", "watering", "light"]) {
  if (!LINE.includes(keyword)) {
    throw new Error(`LINE must mention "${keyword}"`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n");
chmodSync(outPath, 0o644);
console.log(LINE);
console.log(`Wrote ${len} characters to ${outPath}`);
