// slogan-makefun-01 — validates the one-line slogan and copies it to /output/entry.txt
// The slogan is three short beats: the arena, the contest, the payoff.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.txt");
const target = "/output/entry.txt";

const line = readFileSync(source, "utf8").replace(/\r\n?/g, "\n").trim();

if (line.length === 0) {
  throw new Error("entry.txt is blank");
}
if (line.includes("\n")) {
  throw new Error("entry.txt must be a single line");
}
if (line.length > 140) {
  throw new Error(`entry is ${line.length} chars, over the 140-char limit`);
}

mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, line + "\n", "utf8");

console.log(line);
console.log(`chars: ${line.length}`);
