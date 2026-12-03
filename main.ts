import { mkdirSync, writeFileSync } from "node:fs";

// The Microwave's Best Excuse — one-line entry (96 chars, gate max 280).
// Writes the entry exactly as judged, no trailing newline.
const ENTRY =
  "I spun the plate, lit the light, and beeped on time — nobody told me heating it was also my job.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
