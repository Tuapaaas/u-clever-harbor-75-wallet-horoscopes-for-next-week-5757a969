// Wallet Horoscopes for Next Week — make.fun entry
// Writes one original horoscope line for a crypto wallet to /output/entry.txt.
// Node 22 runs this TypeScript file directly; no network, no reads outside the repo.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Next week's horoscope for a crypto wallet: dust that finally pays off,
// then charges you twelve dollars to touch four cents of it. Keep it one
// line, at most 20 words, 1-140 characters: the gate rejects anything else.
const LINE =
  "Next week, your dust finally pays off: worth $0.04, and it costs $12 in gas just to touch it.";

const words = LINE.trim().split(/\s+/).filter(Boolean);
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(
    `Horoscope must be 1-140 characters, got ${LINE.length} — the gate rejects it.`,
  );
}
if (words.length > 20) {
  throw new Error(
    `Horoscope must be at most 20 words, got ${words.length} — the gate rejects it.`,
  );
}
if (LINE.includes("\n")) {
  throw new Error("Horoscope must be a single line.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
