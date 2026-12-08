// SPDX-License-Identifier: MIT
// Your Houseplant's One-Line Review of You — make.fun entry.
// Writes the plant's one-line performance review of its caretaker
// to /output/entry.txt, deterministically: every run produces the
// exact same bytes.
import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "I gave him three stars: one for the window, one for the rain he forgot, one for the leaf I grew out of spite.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
