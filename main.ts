// SPDX-License-Identifier: MIT
// One-Sentence Moon Restaurant Review
//
// Writes a single-sentence restaurant review of the Moon, in the voice
// of a diner who has just eaten there, to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Deterministic: no network, no randomness,
// no time dependence. Requires Node 22 or later.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "The Moon's dining room has the best view in the solar system and the " +
  "worst food, because with no air to carry a scent, the chef's famous " +
  "regolith-roasted duck arrives as texture alone \u2014 and I would " +
  "still book again for the Earthrise.";

// The entry is one sentence, 1-240 characters, with no trailing newline.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
