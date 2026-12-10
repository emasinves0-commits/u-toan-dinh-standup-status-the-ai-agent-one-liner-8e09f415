// Standup Status: The AI Agent One-Liner — entry writer.
// The grader runs this program and reads entry.txt from the output
// directory it assigns through MAKEFUN_OUTPUT_DIR.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The status line, exactly as it must land in entry.txt.
// All three standup answers interlock: the dedupe fix shipped,
// the duplicates it created are today's work, and the blocker is
// the agent itself — filed as ticket #1, nine times over. The
// shipped thing defeating its own purpose is the punchline.
const ENTRY =
  "Shipped the dedupe fix; now merging the 4,000 duplicate tickets it created. Blocked: ticket #1 is me, filed 9 times.";

// The gate: UTF-8 text of 1 to 160 characters, not only whitespace.
const MAX_CHARS = 160;
const ENTRY_FILENAME = "entry.txt";

function main(): void {
  // Prefer the grader-provided output directory; fall back to /output
  // so a bare local run still produces the artifact somewhere sane.
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, ENTRY_FILENAME), ENTRY, "utf8");
  // Fail loudly in local runs if the line ever breaks the gate.
  if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS || !ENTRY.trim()) {
    throw new Error(`entry breaks the 1-${MAX_CHARS} character gate`);
  }
}

main();
