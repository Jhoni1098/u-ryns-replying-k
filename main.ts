// The Worst Excuse for Replying k to a Three-Paragraph Message — make.fun entry
// u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707
//
// Writes a single-line excuse for replying "k" to a three-paragraph
// message to /output/entry.txt (no trailing newline) and prints it to
// stdout. Node 22+, no dependencies, no network.
//
// The line: the narrator outsources the reply to a goldfish, and the
// punchline lands on "peer-reviewed" — the one-letter reply was, in
// fact, carefully vetted.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I read all three paragraphs out loud to my goldfish for a second opinion, and he just kept staring, so 'k' was peer-reviewed before I sent it.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";

// Gate self-check, mirroring the sealed scorer: /output/entry.txt must
// be UTF-8 text of 1 to 280 characters, a single line, not only
// whitespace. Fail loudly here rather than shipping an invalid entry.
const chars = [...LINE].length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry is ${chars} characters, outside the 1-280 gate`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
