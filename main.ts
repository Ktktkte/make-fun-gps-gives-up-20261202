import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

// The GPS's confession lives in line.txt beside this script. This program
// copies that single line, untouched, into $MAKEFUN_OUTPUT_DIR/entry.txt.
function loadSpokenLine(): string {
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  const text = readFileSync(join(scriptDir, "line.txt"), "utf-8").trim();
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry line must be 1-200 chars, got ${text.length}`);
  }
  return text;
}

function emitEntry(line: string): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), line, "utf-8");
  console.log(`wrote entry.txt (${line.length} chars)`);
}

emitEntry(loadSpokenLine());
