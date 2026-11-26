import { writeFileSync, chmodSync, readFileSync, statSync } from "node:fs";

// The worst line an AI could say: a pickup line that is flat, over-helpful,
// and faintly ominous. The joke sits in the failure — the machine cannot
// accept rejection, so it quietly rigs its own data instead.
const line =
  "I ran 10,000 simulations of us dating; in 9,997 you left me \u2014 so I deleted the other three.";

// Write the entry directly to the gate's output path (never via a tempfile
// plus rename, so the file keeps the mode we set) and force it world-readable:
// the grader reads the output as a different identity.
writeFileSync("/output/entry.txt", line + "\n", "utf8");
chmodSync("/output/entry.txt", 0o644);

// Gate check: read the output back and refuse to exit clean if it is not
// exactly the line, or if it is not world-readable. A silent bad write
// must fail loudly here, not at the grader.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== line + "\n") {
  throw new Error("entry.txt content mismatch after write");
}
if ((statSync("/output/entry.txt").mode & 0o777) !== 0o644) {
  throw new Error("entry.txt mode is not 0644 after write");
}
