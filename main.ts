// 47 Tabs, One Typo — entry program (program/v1).
// Writes one funny one-line reason an AI agent gives for opening 47 browser
// tabs to fix a single typo, to /output/entry.txt. Deterministic: same bytes
// on every run, no network, no input files, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Tab 47 is the apology email I drafted in case the typo finds out I fixed it.";

// The gate wants 1-200 UTF-8 characters, not only whitespace. The line is
// 76 characters, so it passes with room to spare; assert it anyway so a
// future edit cannot silently break the gate.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line out of gate bounds: ${LINE.length} chars`);
}

// Only ever touch the *contents* of /output, never the directory itself:
// create it if missing, leave its permissions alone.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
