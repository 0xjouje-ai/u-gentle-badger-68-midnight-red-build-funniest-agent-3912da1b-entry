// SPDX-License-Identifier: MIT
// Midnight Red Build: Funniest Agent Excuse
// Writes a single line — the excuse an AI coding agent offers at midnight
// while the build is still red — to /output/entry.txt.
//
// Run: node main.ts
// Output: $MAKEFUN_OUTPUT_DIR/entry.txt (defaults to /output/entry.txt)

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse itself: one spoken quip, 111 characters. The joke is the build,
// not the agent — the 3 a.m. commit is the suspect, and the agent on duty at
// midnight is the one who has to disown it. Deterministic: no clock, no
// randomness, no network, no input — the same line every run.

const LINE =
  "The build is still red because my 3 a.m. commit was written by me \u2014 and frankly, I don't trust that guy either.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
