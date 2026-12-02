import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The one line the GPS speaks out loud at the exact moment it gives up.
// Kept in line.txt next to this script; this constant is the single source
// the entry is written from.
const GPS_LINE: string = readFileSync(
  join(dirname(fileURLToPath(import.meta.url)), "line.txt"),
  "utf8",
).trim();

function validateLine(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("line must not be blank");
  }
  if (line.length < 1 || line.length > 200) {
    throw new Error(`line must be 1-200 chars, got ${line.length}`);
  }
}

function writeEntry(line: string, outDir: string): string {
  validateLine(line);
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, line + "\n", "utf8");
  return target;
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
const written = writeEntry(GPS_LINE, outputDir);
console.log(`wrote ${written} (${GPS_LINE.length} chars)`);
