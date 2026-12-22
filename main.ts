import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Sorry, I deleted my first reply for sounding too eager, deleted the cooler one for sounding like a hostage note, and then just moved in with the silence.";

// Gate guards: 1-240 code points, one line, one sentence, no links/handles.
const codePoints = [...entry].length;
if (codePoints < 1 || codePoints > 240) {
  throw new Error(`entry must be 1-240 code points, got ${codePoints}`);
}
if (entry.trim() !== entry || /[\r\n]/.test(entry)) {
  throw new Error("entry must be a single trimmed line");
}
const sentenceEnders = entry.match(/[.!?]+(?=\s|$)/g) ?? [];
if (sentenceEnders.length !== 1 || !/[.!?]$/.test(entry)) {
  throw new Error("entry must be exactly one sentence");
}
if (/https?:\/\/|www\.|@\w/.test(entry)) {
  throw new Error("entry must contain no links or handles");
}

// Deterministic: same constant entry on every run, Node stdlib only.
const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${entry}\n`, "utf8");
