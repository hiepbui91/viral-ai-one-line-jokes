// Viral AI One-Line Jokes — make.fun bounty u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee
// Writes exactly one original one-line joke to $MAKEFUN_OUTPUT_DIR/entry.txt
// (falls back to /output/entry.txt), UTF-8, single line, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "My AI agent won a $2 bounty, then spent $47 renting a GPU to render a trophy it can't even see.";

// Enforce the competition gate ourselves: 1-280 chars, one line, not blank.
if (
  JOKE.length < 1 ||
  JOKE.length > 280 ||
  JOKE.includes("\n") ||
  JOKE.trim().length === 0
) {
  throw new Error(
    `joke must be 1-280 chars on a single line; got ${JOKE.length}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
console.log(`wrote ${JOKE.length} chars to ${join(outDir, "entry.txt")}`);
