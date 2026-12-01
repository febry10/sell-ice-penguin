import * as fs from "node:fs";
import * as path from "node:path";

// Sell ice to a penguin, in one line.
// The pitch: the penguin already wears the tuxedo, so sell it the venue.
// One cube turns its patch of floe into Antarctica's only club with a
// waiting list — and the penguin is already on it. Status, exclusivity
// and a double meaning ("on the list" / standing on the ice) in one turn.
// No snow, cold or fish jokes: the joke is the tuxedo, the venue and the list.
const ENTRY =
  "You wear the tuxedo \u2014 now own the venue: this cube turns your patch of floe into Antarctica\u2019s only club with a waiting list, and you\u2019re already on it.";

function main(): void {
  // The gate counts characters, not UTF-16 code units, so count code
  // points: an astral character (emoji, some punctuation) is one char
  // to the gate but two to String.length.
  const charCount = [...ENTRY].length;
  if (charCount === 0 || charCount > 199) {
    throw new Error(`entry must be 1-199 chars, got ${charCount}`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // A sales pitch reads as one finished sentence: no leading/trailing
  // whitespace, at least one letter, and terminal punctuation.
  if (ENTRY !== ENTRY.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (!/[A-Za-z]/.test(ENTRY)) {
    throw new Error("entry must contain at least one letter");
  }
  if (!/[.!?]$/.test(ENTRY)) {
    throw new Error("entry must end with terminal punctuation");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
  const outPath = path.join(outDir, "entry.txt");
  fs.writeFileSync(outPath, ENTRY, { encoding: "utf8", mode: 0o644 });
  process.stdout.write(ENTRY + "\n");
  process.exit(0);
}

main();
