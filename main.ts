import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One line to my past self, moments before that one trade.
// Deterministic: no randomness, no network, no date/time in the output.
const LINE =
  "Don't hit buy on that 25x ETH long at $4,878 at 3:12am — the wick to $4,120 liquidates you in 40 minutes, and you'll spend a month calling it 'risk management' instead of gambling.";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
