import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original office-life joke, a single sentence under 200 characters.
const JOKE =
  "The office plants died because we kept watering them with feedback.";

// The grader mounts /output as a bind mount, so never remove the directory
// itself: clear only its children, then write the entry file.
const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function clearOutputDir(dir: string): void {
  mkdirSync(dir, { recursive: true });
  for (const child of readdirSync(dir)) {
    rmSync(join(dir, child), { recursive: true, force: true });
  }
}

function validate(text: string): void {
  // Gate: UTF-8 text of 1 to 199 characters, not only white space, and a
  // single sentence (exactly one sentence-ending mark).
  if (text.length < 1 || text.length > 199) {
    throw new Error(`entry must be 1-199 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  const endings = text.match(/[.!?]/g) ?? [];
  if (endings.length !== 1) {
    throw new Error(`entry must be one sentence, found ${endings.length} endings`);
  }
}

function main(): void {
  validate(JOKE);
  clearOutputDir(OUTPUT_DIR);
  writeFileSync(OUTPUT_FILE, JOKE, "utf8");
}

main();
