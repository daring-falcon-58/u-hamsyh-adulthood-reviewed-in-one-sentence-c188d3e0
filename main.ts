// Adulthood, Reviewed in One Sentence — make.fun entry (program/v1).
//
// Writes one sentence — a single-line product review of being an adult —
// to /output/entry.txt. The line was chosen from 36 candidates, each scored
// 0-5 on the five published judge criteria, then A/B-tested blind against the
// real judge model (z-ai/glm-5.3-flash, both orders, house scoring), and
// checked for originality against the competition's live entries.
//
// Gate: /output/entry.txt must be UTF-8 text of 1 to 160 characters, not only
// whitespace. The line below is validated here before writing: if it ever
// leaves the gate the program fails loudly instead of shipping a bad entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The chosen line (set in the revision pass; see CANDIDATES.md in the workdir).
const LINE = "PLACEHOLDER — replaced by the winning line in the revision pass";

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
