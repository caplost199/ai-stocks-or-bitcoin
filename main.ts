import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// One-line call: Bitcoin over AI stocks for the next 12 months.
const LINE =
  "Bitcoin wins: AI multiples need flawless earnings every quarter, but halved supply meeting relentless ETF demand turns every dip into a smaller float chasing bigger money.";

function main(): void {
  if (LINE.length < 1 || LINE.length > 180) {
    throw new Error(`Line must be 1-180 chars, got ${LINE.length}`);
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("Line must be a single line");
  }
  if (LINE !== LINE.trim()) {
    throw new Error("Line must have no leading/trailing space");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const outPath = join(outDir, "entry.txt");
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, LINE + "\n", "utf8");
  console.log(LINE);
}

main();
