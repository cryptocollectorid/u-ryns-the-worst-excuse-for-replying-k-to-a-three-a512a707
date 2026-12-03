// The Worst Excuse for Replying "k" to a Three-Paragraph Message
// Writes one funny, specific, vivid one-line excuse to /output/entry.txt
// (1-280 UTF-8 chars, per the gate in the kit's RULES.txt).

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I typed a reply even longer than yours, then deleted all 412 words of it because my feelings have a strict budget, so I sent the only letter I could afford: k.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
