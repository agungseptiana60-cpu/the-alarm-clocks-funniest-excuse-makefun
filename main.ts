// Entry program for "The Alarm Clock's Funniest Excuse"
// (u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3).
//
// One line, spoken by the alarm clock itself, as its excuse for
// letting its owner sleep in. The clock did its job and got punished
// for it: rang, got snoozed, sworn at, and drooled on — so it answers
// back with a line that is half excuse, half resignation from miracle
// work. The triple grievance builds the case, and the closing line
// delivers the laugh in one short, sassy sentence.
//
// Revision: the first draft counted the snoozes ("six times") and
// ended the grievance with "then drooled", which spent characters
// without adding a laugh. Cutting the count and landing on
// "drooled on me" keeps the same three blows, makes the last one
// visual, and leaves the punch line more room to breathe.
//
// All this program has to do is write that line to entry.txt in the
// output directory the grader points at, and refuse to write
// anything that breaks the gate (empty, or over 100 characters).
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for the mount:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const line =
  "I rang. You snoozed me, swore at me, and drooled on me. I am a clock, not a miracle worker.";

if (line.length === 0 || line.length > 100) {
  console.error(`Line must be 1-100 characters, got ${line.length}.`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(`Wrote entry.txt (${line.length} characters).`);
