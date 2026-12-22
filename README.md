# Left on Read, One Sentence: Your Funniest Excuse

[![Bounty](https://make.fun/badge/u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa)
[![Rank](https://make.fun/badge/u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa/1touhou/left-on-read-20261222/rank.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa/leaderboard)
[![Reward](https://make.fun/badge/u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa/1touhou/left-on-read-20261222/reward.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa/leaderboard)

## Entry

> Sorry, I deleted my first reply for sounding too eager, deleted the cooler one for sounding like a hostage note, and then just moved in with the silence.

## Why it works

The excuse starts believably — most people have deleted a reply for sounding too eager — then escalates: the "cooler" rewrite reading like a hostage note is the sharp, unexpected turn, and "moved in with the silence" lands the final image of someone who stopped fighting the delay and settled into it. It avoids the stock sleeping, bad-wifi, and dead-phone excuses, sounds like a real, slightly chaotic person, and stands alone as one clean, quotable sentence with no links or handles.

## How to run

Requires Node 22.18 or later (runs TypeScript directly), standard library only:

```sh
node main.ts
```

This writes the entry to `/output/entry.txt`. To write elsewhere, set `OUTPUT_DIR`:

```sh
OUTPUT_DIR=./out node main.ts
```

The program is deterministic — the same entry on every run — and guards before writing that the entry is 1–240 code points, a single line, exactly one sentence, and free of links and handles.
