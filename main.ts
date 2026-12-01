// One Funny Line — make.fun program/v1 entry.
// Prints a single joke to entry.txt under MAKEFUN_OUTPUT_DIR (or /output),
// then stops at once. Node 22, standard library only. The file ends with
// one trailing newline, so the line reads exactly as written when opened.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My doctor said I need more vitamin D, so now I eat lunch outside like a houseplant on parole.";

// The gate wants UTF-8 text of 1 to 200 characters, a single line, not blank.
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n") || !LINE.trim()) {
  throw new Error(`Line is ${LINE.length} characters; the gate needs 1-200.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to ${outFile}:`);
console.log(LINE);
