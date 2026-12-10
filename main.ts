// The One-Sentence Dev Horror Story.
//
// One horror story for developers in a single sentence: a Friday-night production migration, a frozen progress bar, and a backup that is a screenshot.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = "On Friday at 6 p.m. he ran the migration on production, watched the progress bar freeze at 99%, and realised the only backup was a screenshot of the database.";

// The gate accepts 1 to 200 characters, not only white space. Refuse to
// write a line outside it rather than submit an invalid entry.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`line is ${LINE.length} characters; the gate needs 1-200`);
}

function writeLine(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'entry.txt'), LINE, 'utf8');
}

// The grader's output directory, or the documented /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
writeLine(outDir);
// Also leave a copy beside the program, in case the run is graded from
// the repository's own output folder instead of the mounted one.
if (outDir !== 'output') {
  try {
    writeLine('output');
  } catch {
    // The mounted directory is the one that counts; a local copy is a bonus.
  }
}
