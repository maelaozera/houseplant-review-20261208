// SPDX-License-Identifier: MIT
// Your Houseplant's One-Line Review of You — make.fun entry.
// Writes the plant's one-line performance review of its caretaker
// to /output/entry.txt, deterministically: every run produces the
// exact same bytes. The review is validated (1-199 chars, one line)
// before it is written.
import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "I gave him three stars: one for the window, one for the rain he forgot, one for the leaf I grew out of spite.";

function validateReview(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 199) {
    throw new Error(`Review must be 1-199 characters, got ${length}.`);
  }
  if (text.includes("\n")) {
    throw new Error("Review must be a single line.");
  }
}

function writeReview(text: string): void {
  validateReview(text);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
}

writeReview(review);
