// Mayo-Yolk Tonkotsu in One Line
// Entry program for the one-line ramen recipe bounty.
// It validates the single judged line, then writes it to entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Simmer 500ml chicken stock, ginger, 2 shiitake 15 min; whisk 2 tbsp soy, 1 tsp miso, 1 tbsp mayo, 1 yolk in bowl as hot broth floods, add fresh noodles boiled 90 sec, top 6-min egg, scallion, nori.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`line length ${line.length} outside 1-200`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (!line.endsWith(".") || line.indexOf(".") !== line.length - 1) {
    throw new Error("line must end with exactly one final period");
  }
}

function main(): void {
  validate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, LINE + "\n", "utf8");
  const back = readFileSync(target, "utf8");
  if (back !== LINE + "\n") {
    throw new Error("read-back mismatch: entry.txt differs from the line");
  }
  console.log(`wrote ${LINE.length} characters to entry.txt`);
}

main();
