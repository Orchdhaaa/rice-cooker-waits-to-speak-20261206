import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one line the rice cooker has been waiting to say, after years on the
// counter: it clicks to WARM at exactly the right moment, every single
// time, and still gets its lid lifted by a person who does not trust it.
const ENTRY =
  "I click to WARM at exactly the right moment every single time, and you still lift the lid to check, as if I have ever lied to you.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters, not
// whitespace-only. Fail loudly here instead of shipping an invalid entry.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry is ${chars} characters, outside the 1-140 gate`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is whitespace-only");
}
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("entry must be a single line, no line breaks");
}
if (ENTRY.includes("\u2014") || ENTRY.includes("\u2013")) {
  throw new Error("entry contains a dash character");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
