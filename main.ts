// One Line Only: The Late-for-Work Excuse Contest
// Writes the single-line entry (117 characters, inside the 1-120 gate)
// to entry.txt in the output directory. The line is said straight-faced
// at the office door: a tiny security officer, a work bag, and a laptop
// confiscated as suspicious cheese — specific enough to sound true.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry I'm late — my four-year-old ran airport security on my work bag and confiscated my laptop as suspicious cheese.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");

console.log(`Wrote ${ENTRY.length} characters to ${join(outputDir, "entry.txt")}`);
