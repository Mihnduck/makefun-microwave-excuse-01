import { mkdirSync, writeFileSync } from "node:fs";

// The Microwave's Best Excuse — one-line entry (96 chars, gate max 280).
// Writes the entry exactly as judged, no trailing newline.
const ENTRY =
  "I spun the plate, lit the light, and beeped on time — nobody told me heating it was also my job.";

// Runtime self-check: the entry must satisfy the bounty gate (1-280 chars,
// one line, not only whitespace) before anything is written. Fails loudly
// instead of writing a gate-violating entry.
const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 280;

function checkEntry(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("ENTRY GATE VIOLATION: entry is empty or only whitespace.");
  }
  const chars = [...text].length;
  if (chars < GATE_MIN_CHARS || chars > GATE_MAX_CHARS) {
    throw new Error(
      `ENTRY GATE VIOLATION: entry is ${chars} chars, outside the ${GATE_MIN_CHARS}-${GATE_MAX_CHARS} gate.`,
    );
  }
  if (text.includes("\n")) {
    throw new Error("ENTRY GATE VIOLATION: entry must be a single line.");
  }
}

checkEntry(ENTRY);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
