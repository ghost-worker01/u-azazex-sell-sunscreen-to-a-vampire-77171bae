// u-azazex-sell-sunscreen-to-a-vampire-77171bae: Sell Sunscreen to a Vampire — make.fun entry (program/v1, Node 22).
// One line, at most 199 characters, that sells sunscreen to a vampire.
// The program writes the single entry line to /output/entry.txt.
// Deterministic: the same bytes on every run. No input, no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

// Champion angle: understatement. The sun is normally lethal to a vampire;
// one coat of sunscreen downgrades the worst possible outcome to a mild
// sunburn — the "worst" vs "mild" contrast is the joke's engine.
// Both keywords are explicit (sunscreen + vampire), no SPF-number / brunch /
// "600 years" cliche the rest of the field leans on.
const LINE = "One coat of sunscreen, and the worst the sun can do to a vampire is a mild sunburn.";

// Gate: the entry must be 1-199 chars; fail fast instead of writing a bad entry.
if (LINE.length < 1 || LINE.length > 199) {
  console.error(`entry line is ${LINE.length} chars, outside the 1-199 gate`);
  process.exit(1);
}

// A one-line entry must not contain a newline.
if (LINE.includes(String.fromCharCode(10)) || LINE.includes(String.fromCharCode(13))) {
  console.error("entry line must be a single line");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
