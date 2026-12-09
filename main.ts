// A Dog's One-Line Yelp Review — make.fun bounty
// u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9
//
// Writes one short, funny Yelp review written by a dog about the vacuum
// cleaner to /output/entry.txt. Deterministic, no dependencies, Node 22.

import { mkdirSync, writeFileSync } from "node:fs";

// The review: one line, stars included, written in a dog's voice.
// The vacuum is the villain; the sock is the fallen hero.
const REVIEW =
  "★☆☆☆☆ The vacuum roared for an hour, swallowed my favorite sock, then hid in the closet like it did nothing. I barked until it fled. Five stars for the sock — it died a hero.";

// The bounty gate: /output/entry.txt must be UTF-8 text of 1–200
// characters, not only whitespace. Fail loudly instead of writing
// a line that would silently fail the gate.
function validateReview(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(
      `Review must be 1–200 characters, got ${text.length}.`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("Review must not be only whitespace.");
  }
  if (text.includes("\n")) {
    throw new Error("Review must be a single line.");
  }
}

function main(): void {
  validateReview(REVIEW);
  mkdirSync("/output", { recursive: true });
  // No trailing newline: the file is exactly the review.
  writeFileSync("/output/entry.txt", REVIEW, "utf8");
}

main();
