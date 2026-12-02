// The Most Honest Warning Label for Humans — make.fun program/v1 entry (Node 22).
// Tournament winner (blind pairwise 5-0): the confidence-math label; extra-mile variant shipped after H2H win (sharper specificity).
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output).

import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "WARNING: Contains 60% water and 100% confidence about topics skimmed once, years ago.";

function checkGate(text: string): void {
  if (text.trim().length === 0) throw new Error("gate: empty entry");
  if (text.includes("\n") || text.includes("\r")) throw new Error("gate: must be one line");
  const chars = [...text].length;
  if (chars < 1 || chars > 180) throw new Error(`gate: ${chars} chars, need 1-180`);
  const words = text.trim().split(/\s+/).length;
  if (words > 25) throw new Error(`brief: ${words} words, max 25`);
  if (!text.startsWith("WARNING:")) throw new Error("brief: must read as a warning label");
}

function main(): void {
  checkGate(LINE);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  const tmp = join(dir, ".entry.txt.tmp");
  writeFileSync(tmp, LINE, "utf8");
  renameSync(tmp, file);
  const written = readFileSync(file, "utf8");
  if (written !== LINE) throw new Error("verify: entry.txt mismatch");
  checkGate(written);
}

main();
