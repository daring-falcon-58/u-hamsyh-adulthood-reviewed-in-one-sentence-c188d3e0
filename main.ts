// Adulthood, Reviewed in One Sentence — make.fun entry (program/v1).
//
// Writes one sentence — a single-line product review of being an adult —
// to /output/entry.txt. The line was chosen from 36 candidates, each scored
// 0-5 on the five published judge criteria, then checked for originality
// against the competition's live entries (full-field title check + artifact
// check; see CANDIDATES.md in the workdir). A blind A/B against the real
// judge model was attempted and BLOCKED: the free OpenRouter key is
// exhausted (HTTP 402) and buying credits is not allowed (FREE ONLY), so
// the pick rests on criterion scores + tie-break + the originality check.
//
// Gate: /output/entry.txt must be UTF-8 text of 1 to 160 characters, not only
// whitespace. The line below is validated here before writing: if it ever
// leaves the gate the program fails loudly instead of shipping a bad entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The chosen line (final pick c24, 23/25 — see CANDIDATES.md in the workdir).
// 105 chars, 22 words, one line (verified by local run). Top scorer that is
// original: both 24-point lines were demoted on evidence (c01:
// chair-called-a-wardrobe joke already held; c05: knees-forecast-rain joke
// already held). Revision note: dropping "now" was considered and rejected —
// the dawning-realization turn is the joke; "now" earns its place.
const LINE = "Zero stars. I now understand my parents' sigh, and it comes out of my own mouth every time I open a bill.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry line is ${LINE.length} chars; gate requires 1-160`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line is only whitespace; gate requires real text");
}
if (LINE.split(/\s+/).length > 25) {
  throw new Error("entry line exceeds 25 words");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, LINE, "utf8");
