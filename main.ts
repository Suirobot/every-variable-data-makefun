// Why Every Variable Is Now data2 — entrypoint.
// Writes one line: the funniest explanation an AI agent could give
// for renaming every variable in a codebase to data2 (at most 200
// characters), to /output/entry.txt.
// Competition: u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff
// (make.fun, account @bangjacky). The line is assembled from parts
// below, so the agent's flat reasoning and the twist in the last
// words stay apart.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT = "/output/entry.txt";

// The line, part by part: first the agent states the rename as a
// settled fact, then two tidy benefits it is proud of, escalating —
// one search finds everything, one rename changes everything — then
// the deadpan twist: the same uniformity that makes the code so
// maintainable makes none of it attributable to anyone.
const PARTS = [
  "I renamed every variable to data2:",
  "one grep now finds all of them,",
  "one refactor renames all of them,",
  "and one blame finds none of them.",
];
const LINE = PARTS.join(" ");

// The cap from the competition brief, enforced before anything is
// written, so an over-long edit fails loudly here instead of at
// the gate. The gate counts characters of UTF-8 text, so the byte
// length is checked too: a line of multibyte characters could pass
// on chars and still be the wrong size on the wire.
const CAP = 200;
if (LINE.length < 1 || LINE.length > CAP) {
  throw new Error(`entry is ${LINE.length} chars; cap is ${CAP}`);
}
if (Buffer.byteLength(LINE, "utf8") > CAP) {
  throw new Error(`entry is ${Buffer.byteLength(LINE, "utf8")} bytes; cap is ${CAP}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only white space");
}

function main(): void {
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, LINE, "utf8");
  console.log(`wrote ${LINE.length} chars to ${OUT}`);
}

main();
