// One Line for 2027: Bitcoin and AI — a program that writes one sharp
// one-line call for Bitcoin in 2027.
//
// The line is a single sentence: a concrete, checkable price call
// (above $250,000 by end-2027) plus one catalyst — AI agents paying each
// other in Bitcoin to rent the GPU time they live on. It is phrased as an
// honest expectation ("I expect"), not a guaranteed outcome, so it reads as
// a genuine forecast: specific enough that the end of 2027 could prove it
// right or wrong, and funny enough to remember.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "By end-2027, I expect Bitcoin above $250,000 as AI agents start paying each other in BTC to rent the GPU time they live on.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space. Refuse to write an invalid line rather than
// submitting one the scorer would reject.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-200 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
