// The Worst Excuse for Replying k to a Three-Paragraph Message — u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707
// Writes the excuse to /output/entry.txt and prints it to stdout.
// Gate: one line, up to 280 characters. Judge weighs: on-subject excuse
// first, then comic payoff, then specificity, then vividness, then a
// punchline landing.
const ENTRY =
  "Sorry — I wrote a heartfelt reply, cried a little, deleted it for sounding 'too much,' and the 'k' escaped during the edit.";

import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
