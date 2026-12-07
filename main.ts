// One line about a cat whose name was earned, not chosen.
// The whole entry is the sentence below; everything else in this file
// exists only to check it carefully and put it where the judge reads it.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The name comes first, then the small daily ritual that explains it.
// A washing machine gives the line a picture: a cat sitting still for
// a full cycle, then delivering a single tap of judgement at the end.
const LINE =
  "Professor, because he watches the whole wash cycle, then taps the glass once, as if marking the laundry correct.";

// The gate allows at most 280 characters, so keep the limit in one
// place and measure the line the same way the gate will.
const MAX_LENGTH = 280;

function checkLine(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("The entry line must not be blank.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("The entry must stay on a single line.");
  }
  if (line.length > MAX_LENGTH) {
    throw new Error(
      `The entry is ${line.length} characters; the limit is ${MAX_LENGTH}.`,
    );
  }
}

function main(): void {
  checkLine(LINE);

  // OUTPUT_PATH lets the line be tested locally without touching the
  // real destination; with no override it goes to /output/entry.txt.
  const destination = process.env.OUTPUT_PATH ?? "/output/entry.txt";

  // Make sure the folder exists before writing, since a fresh sandbox
  // may not have created /output yet.
  mkdirSync(dirname(destination), { recursive: true });
  writeFileSync(destination, LINE + "\n", "utf8");
}

main();
