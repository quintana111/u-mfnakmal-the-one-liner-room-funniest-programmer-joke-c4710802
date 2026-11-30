// The One-Liner Room: Funniest Programmer Joke
// Writes a single 140-char-capped programmer one-liner to entry.txt.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join, resolve, extname } from "node:path";
import { fileURLToPath } from "node:url";

const JOKE =
  "My code passed all the tests, which is how I knew the tests were broken.";

function outputPath() {
  const dir = dirname(fileURLToPath(import.meta.url));
  if (process.env.MAKEFUN_OUTPUT_DIR) {
    return join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt");
  }
  if (process.env.OUTPUT_PATH) {
    return process.env.OUTPUT_PATH;
  }
  const arg = process.argv[2];
  if (arg) {
    return extname(arg) ? resolve(arg) : join(resolve(arg), "entry.txt");
  }
  return "/output/entry.txt";
}

const out = outputPath();
// Gate mirror: the sealed scorer requires 1-140 UTF-8 chars, non-blank.
// Fail loudly instead of ever writing an invalid entry.
if (JOKE.length < 1 || JOKE.length > 140 || !JOKE.trim()) {
  throw new Error(`entry invalid: ${JOKE.length} chars`);
}
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, JOKE, "utf8");
console.log(`wrote ${JOKE.length} chars to ${out}`);
