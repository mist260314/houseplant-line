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

// Finals rewrite. Rounds 1-2 put the resignation-letter line in
// the bottom zone — too literary, no concrete household detail.
// Five new angles were drafted (overwatering, the cat, faking
// death for attention, the dark corner, surviving vacations);
// the cat line won: two concrete humiliations, then the plant
// taking the blame for looking dead. That is the punchline.
const line =
  "The cat uses me as a litter box, you use me as decor, and somehow I'm the one who looks dead.";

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
if (!entry.includes("I'm the one")) {
  throw new Error("the plant speaks for itself, in first person");
}
if (!entry.endsWith(".")) throw new Error("entry must end with a full stop");
// The twist is the whole entry: cat, owner, then the plant
// blamed for the corpse look. If any beat goes missing,
// refuse to write anything at all.
for (const marker of ["litter box", "decor", "looks dead"]) {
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
console.log(`pot surrendered: ${stats.chars} chars, ${stats.words} words`);
