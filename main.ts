// Two-Sentence Horror (suroto) — exactly 2 sentences, max 400 chars,
// winner-takes-all $2. Gate (kit RULES.txt): /output/entry.txt is UTF-8
// text of 1 to 400 characters; the judge reads exactly two sentences.
// Judge brief, most important first: (1) genuinely frightening in exactly
// two sentences; (2) sentence 2 turns or reveals something that makes
// sentence 1 worse on a second read; (3) horror implied, not explained;
// (4) precise, concrete prose; (5) original, not a familiar twist.
// Entry design: sentence 1 sets a harmless nightly routine (a mint on the
// pillow — a hotel's small kindness). Sentence 2 breaks it with two
// concrete details that re-read sentence 1 as dread: the mint was already
// unwrapped (someone handled it, or something did), and there was a second
// pillow on the bed (someone else was in the bed). The count "fourth night"
// says this happened three nights running unnoticed. Nothing is explained:
// who unwrapped it, who slept there, and what happens on night five are
// left to the reader. No voice mimicry, no smart devices, no knocking —
// those are already all over the live board.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "The hotel leaves a mint on my pillow every night. On the fourth night the mint was already unwrapped, and there was a second pillow on the bed.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
console.log(`chars: ${[...line].length}`);
