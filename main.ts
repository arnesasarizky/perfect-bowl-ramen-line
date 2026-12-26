// One-line ramen recipe entry.
// Deterministic: no network, no randomness, no clock. The same line
// is written on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE =
  "Simmer 500ml chicken stock, ginger, 2 shiitake 15 min; whisk 2 tbsp soy, 1 tsp miso, 1 tbsp mayo, 1 yolk in bowl as hot broth floods, add fresh noodles boiled 90 sec, top 6-min egg, scallion, nori.";

function gateCheck(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const sentences = text.split(/[.!?]+/).filter((part) => part.trim().length > 0);
  if (sentences.length !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be a single sentence ending in a period");
  }
}

gateCheck(RECIPE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`wrote entry.txt (${RECIPE.length} characters) to ${outDir}`);
