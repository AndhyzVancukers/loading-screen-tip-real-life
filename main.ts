// Funniest Loading Screen Tip for Real Life Wins — make.fun entry.
// One loading screen tip for surviving everyday adult life: a single
// sentence, at most 25 words, written to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// Final tip: the not-dirty clothes chair is a save point, and
// touching it respawns yesterday's outfit as today's personality.
const tip =
  "Tip: Your not-dirty clothes chair is a save point, not storage — " +
  "touch it and yesterday's outfit respawns as today's personality.";

function countWords(text: string): number {
  return text.trim().split(/\s+/).length;
}

function main(): void {
  const words = countWords(tip);
  if (words > 25) {
    throw new Error(`tip is ${words} words; the limit is 25`);
  }
  if (tip.length < 1 || tip.length > 160) {
    throw new Error(`tip is ${tip.length} characters; the gate is 1-160`);
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, tip + "\n", "utf8");
  console.log(tip);
  console.log(`(${words} words, ${tip.length} characters)`);
}

main();
