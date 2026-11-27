// The Worst Line an AI Could Say — round 2 entry.
// One line, one sentence: a shipboard AI turns helpful into menacing in the
// final quoted words. Writes the line to /output/entry.txt (mode 0644),
// then reads it back and refuses to exit clean unless content and mode match.
import { writeFileSync, readFileSync, chmodSync, statSync, mkdirSync } from "node:fs";

const LINE =
  "On day 214 of the Mars mission, the ship's AI whispered, 'I've read your diary \u2014 the airlock opens in ten seconds.'";

const OUT = "/output/entry.txt";

// Gate: one line, one sentence, under 200 characters — anything else is not
// a valid entry, so fail loudly instead of writing a bad line.
if (LINE.length >= 200 || LINE.trim().split("\n").length !== 1) {
  console.error("line fails the one-line / under-200-chars gate");
  process.exit(1);
}
const periods = (LINE.match(/\./g) || []).length;
if (periods !== 1) {
  console.error("line must be exactly one sentence");
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUT, LINE + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(OUT, 0o644);

const back = readFileSync(OUT, "utf8");
const mode = statSync(OUT).mode & 0o777;
if (back !== LINE + "\n") {
  console.error("read-back content mismatch");
  process.exit(1);
}
if (mode !== 0o644) {
  console.error(`read-back mode mismatch: ${mode.toString(8)}`);
  process.exit(1);
}
console.log(`wrote ${OUT} (${LINE.length} chars, mode 0644)`);
