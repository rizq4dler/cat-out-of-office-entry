// Cat's Out-of-Office: writes the one-line auto-reply (126 chars, gate
// allows 1-200) to entry.txt, the text the judge compares pairwise.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Out of office: my human is on vacation, I'm asleep on their keyboard, and your email has been approved as a warm place to sit.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, { mode: 0o644 });
console.log(line);
