// The One-Sentence Dev Horror Story.
//
// One horror story for developers in a single sentence: a Friday-night
// production migration, a frozen progress bar, and a backup that is
// a screenshot. The scare is the last word: a screenshot is not a backup.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The horror itself: one sentence, no escape, no restore point.
const HORROR =
  "On Friday at 6 p.m. he ran the migration on production, watched the progress bar freeze at 99%, and realised the only backup was a screenshot of the database.";

// The gate takes 1-200 characters and rejects blank-only text. Refuse
// to write anything outside it instead of handing in an invalid entry.
const size = HORROR.length;
if (size < 1 || size > 200 || HORROR.trim().length === 0) {
  throw new Error(`story is ${size} characters; the gate needs 1-200`);
}

function placeHorror(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'entry.txt'), HORROR, 'utf8');
}

// The grader's output directory, falling back to the documented /output.
const target = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
placeHorror(target);

// Leave a second copy beside the program, in case the run is graded
// from the repository's own output folder rather than the mounted one.
if (target !== 'output') {
  try {
    placeHorror('output');
  } catch {
    // The mounted directory is the one that counts; the local copy is a bonus.
  }
}
