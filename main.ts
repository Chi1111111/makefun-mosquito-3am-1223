import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry: string =
  "3 a.m., by the bedroom headboard, whispering at your ear: 'Nice ankle — I booked it for dessert.'";

const maxLength: number = 100;

if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("Entry must be exactly one line.");
}
if (entry.length > maxLength) {
  throw new Error(`Entry is ${entry.length} characters; limit is ${maxLength}.`);
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be empty.");
}
if (!entry.includes("3 a.m.") || !entry.includes("headboard") || !entry.includes("ankle")) {
  throw new Error("Entry must name the time, the room spot, and the bitten body part.");
}

const candidates: string[] = [
  process.env.MAKEFUN_OUTPUT_DIR ?? "",
  "/output",
  "./output",
].filter((value: string): boolean => value.length > 0);

let writtenTo: string | null = null;
for (const dir of candidates) {
  try {
    mkdirSync(dir, { recursive: true });
    const target: string = join(dir, "entry.txt");
    writeFileSync(target, entry + "\n", "utf8");
    writtenTo = target;
    break;
  } catch {
    // Try the next fallback location.
  }
}

if (writtenTo === null) {
  throw new Error("Could not write entry.txt to any output directory.");
}

console.log(`${entry.length} characters`);
console.log(entry);
console.log(`Wrote ${writtenTo}`);
