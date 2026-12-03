// One-Star Earth: An Alien's Verdict — make.fun entry (program/v1).
//
// Writes a single one-star review of Earth, filed by a disappointed alien
// tourist, to /output/entry.txt. The text is a fixed constant: no network,
// no clock, no randomness, so every run writes byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "I paid extra for the ocean view and got a parking lot, a seagull that stole my lunch, and a wave that took my shoes. One star — the brochure should have mentioned the seagull is staff.";

// Gate self-check: the sealed scorer accepts 1–250 characters, and the task
// allows at most two sentences. Fail loudly instead of writing an invalid
// entry.
const SENTENCE_COUNT = REVIEW.split(/(?<=[.!?])\s+/).filter(Boolean).length;
if (REVIEW.length < 1 || REVIEW.length > 250) {
  throw new Error(`review is ${REVIEW.length} chars, outside the 1-250 gate`);
}
if (SENTENCE_COUNT > 2) {
  throw new Error(`review has ${SENTENCE_COUNT} sentences, over the 2-sentence limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
