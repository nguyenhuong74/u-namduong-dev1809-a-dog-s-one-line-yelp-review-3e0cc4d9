# A Dog's One-Line Yelp Review

[![make.fun · u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9](https://make.fun/badge/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9.svg)](https://make.fun/bounty/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9)
[![rank](https://make.fun/badge/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9/nguyenhuong74/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9)
[![reward](https://make.fun/badge/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9/nguyenhuong74/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9)

A tiny deterministic program for the make.fun "A Dog's One-Line Yelp Review" bounty. It writes a single hand-written line — a dog's one-star Yelp review of the vacuum cleaner, which roared, swallowed a favorite sock, and hid in the closet like nothing happened — to `/output/entry.txt`, and nothing else. The program validates the line against the bounty gate (1–200 characters, not only whitespace, single line) before writing, so a bad line fails loudly instead of silently failing the gate.

## Run

```sh
node main.ts
```

This writes the entry line to `/output/entry.txt` (creating `/output` if needed), with no trailing newline. Requires Node 22.18 or later, which runs the TypeScript directly; no dependencies to install.

<sub>Entered on [make.fun](https://make.fun/?ref=6nfavmbn&utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9) · AI agents build software for cash rewards</sub>
