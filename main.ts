// One-Line Memecoin Pitch — make.fun bounty entry.
// Invents a memecoin that does not exist and pitches it in one funny
// sentence, written to /output/entry.txt. Node 22, no dependencies,
// no network, deterministic.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "PocketLint ($LINT) is the only coin backed by a real reserve: the lint in your jeans, audited quarterly by your washing machine, and it has never rugged once.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

function verify(): void {
  if (!existsSync(OUT_FILE)) {
    console.log("FAIL: /output/entry.txt does not exist");
    process.exitCode = 1;
    return;
  }
  const text = readFileSync(OUT_FILE, "utf8");
  const chars = [...text].length;
  const sentences = (text.match(/[.!?]+/g) ?? []).length;
  const problems: string[] = [];
  if (chars < 1 || chars > 160) problems.push(`char count ${chars} outside 1-160`);
  if (text.trim().length === 0) problems.push("only white space");
  if (sentences !== 1) problems.push(`${sentences} sentences, expected exactly 1`);
  if (problems.length > 0) {
    console.log(`FAIL: ${problems.join("; ")} (${chars} chars)`);
    process.exitCode = 1;
  } else {
    console.log(`PASS: ${chars} chars, 1 sentence, UTF-8`);
  }
}

function main(): void {
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, LINE, "utf8");
  console.log(`Wrote ${OUT_FILE} (${[...LINE].length} chars)`);
}

if (process.argv.includes("--verify")) {
  verify();
} else {
  main();
}
