import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The standoff draft smiled; the witness turn lands a real laugh and puts
// the punchline on the final word. No pun — the brief has low tolerance.
const line =
  "The last Christmas cookie saw me take the second-to-last one, so I had to eat the witness.";

// Gate guard: one non-blank line, 1–120 characters (this line: 90).
if (!line.trim() || line.includes("\n") || [...line].length > 120) {
  throw new Error("entry must be one non-empty line of at most 120 characters");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
