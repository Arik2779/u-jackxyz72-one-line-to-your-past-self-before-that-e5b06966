import { mkdirSync, renameSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

// One line to my past self, moments before that one trade.
// Deterministic: no randomness, no network, no date/time in the output.
const LINE =
  "Don't hit buy on that 25x ETH long at $4,878 at 3:12am — the wick to $4,120 liquidates you in 40 minutes, and you'll spend a month calling it 'risk management' instead of gambling.";

// Gate: the entry must be exactly one line, 1–280 chars, non-blank,
// and valid UTF-8 by construction (a JS string is always valid UTF-16
// and writeFileSync("utf8") encodes it losslessly, so the gate below
// is the real check: length, single line, no stray whitespace).
function assertValidLine(line) {
  if (line.length < 1 || line.length > 280) {
    throw new Error(
      `entry line must be 1-280 chars, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be blank");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  if (!/^[\x20-\x7E\u2014\u2019]+$/.test(line)) {
    throw new Error("entry line contains unexpected characters");
  }
}

const outPath = resolve(process.env.OUTPUT_PATH ?? "/output/entry.txt");
assertValidLine(LINE);
mkdirSync(dirname(outPath), { recursive: true });
// Write atomically-ish: temp file in the same dir, then rename, so a
// reader never sees a half-written entry.
const tmpPath = `${outPath}.tmp-${process.pid}`;
writeFileSync(tmpPath, LINE, "utf8");
renameSync(tmpPath, outPath);
