// The Useless Invention Pitch Tank — entry program.
//
// Writes one pitch, a single line under 200 characters, to
// $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt when the variable
// is unset) — the file the sealed gate scorer reads. The pitch is a fixed
// string, so every run writes the same bytes: deterministic, no network,
// no input, no dependencies.
//
// The pitch: a self-stirring mug that solves the hard work of stirring
// your coffee by drinking half of it while you watch, then closes with
// the deadpan investor math — it pays for itself in just 900 years.
// Named made-up object, an everyday job done worse than nothing, and a
// straight face throughout, spoken straight to the investors.

import fs from "node:fs";
import path from "node:path";

const PITCH =
  "The Self-Stirring Mug stirs your coffee, then drinks half of it while you watch. It pays for itself in just 900 years, investors.";

function writeEntry(): void {
  if (PITCH.length < 1 || PITCH.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${PITCH.length}`);
  }
  if (PITCH.trim().length === 0 || PITCH.includes("\n")) {
    throw new Error("entry must be a single non-blank line");
  }
  if (PITCH !== PITCH.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  fs.mkdirSync(outDir, { recursive: true });
  const target = path.join(outDir, "entry.txt");
  fs.writeFileSync(target, PITCH, "utf8");
  // Read back what was written: the gate reads this exact file, so a
  // silent short write must fail loudly here instead of shipping a
  // truncated or empty entry.
  const written = fs.readFileSync(target, "utf8");
  if (written !== PITCH) {
    throw new Error("entry.txt round-trip mismatch");
  }
  console.log(PITCH);
}

writeEntry();
