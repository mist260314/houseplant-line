// Houseplant Line — one line from a plant that has given up.
//
// The brief asks for a single line, spoken by the plant itself.
// The program treats that literally: validate hard, then write
// exactly one line (plus its trailing newline) to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

interface EntryRules {
  maxChars: number;
  maxWords: number;
}

// The bounty states no explicit limit beyond "one line", so the
// program holds itself to a quotable length anyway: short enough
// to read in one breath, long enough for the twist to land.
const RULES: EntryRules = { maxChars: 140, maxWords: 25 };

// The line. It is not begging for water — that ship has sailed.
// The last leaf has been held up out of habit, and the plant is
// finally calling it what it is: notice served.
const line =
  "I've held this last leaf up for you all month — consider it my two weeks' notice.";

function measure(text: string): { chars: number; words: number } {
  return {
    chars: text.length,
    words: text.trim() === "" ? 0 : text.trim().split(/\s+/).length,
  };
}

function enforceRules(text: string, rules: EntryRules): void {
  const { chars, words } = measure(text);
  if (chars === 0 || text.trim() === "") throw new Error("entry is empty");
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  if (chars > rules.maxChars) throw new Error(`too many chars: ${chars}`);
  if (words > rules.maxWords) throw new Error(`too many words: ${words}`);
}

// Normalize spacing, then insist on the shape of a spoken line:
// it opens in first person and closes with a full stop, because
// this plant is done asking questions.
const entry = line.trim().replace(/\s+/g, " ");
enforceRules(entry, RULES);
if (!entry.startsWith("I've ")) {
  throw new Error("the plant speaks for itself, in first person");
}
if (!entry.endsWith(".")) throw new Error("entry must end with a full stop");
// The twist is the whole entry: a concrete last leaf, held up too
// long, reclassified as a resignation notice. If either half of
// that image ever goes missing, refuse to write anything at all.
for (const marker of ["last leaf", "two weeks' notice"]) {
  if (!entry.includes(marker)) {
    throw new Error(`entry lost its twist: missing "${marker}"`);
  }
}
if (entry.includes("  ")) throw new Error("entry has double spacing");

// Output location comes from the environment when the runner sets
// it, otherwise the conventional /output directory is used.
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), entry + "\n", "utf8");

const stats = measure(entry);
console.log(`leaf lowered: ${stats.chars} chars, ${stats.words} words`);
