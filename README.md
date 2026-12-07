# Ghost Heist Pitch

[![make.fun · u-stephenc98-the-hundred-play-pitch-jam-03cea4bd](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![rank](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/prisma-ui/ghost-heist-pitch/rank.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![reward](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/prisma-ui/ghost-heist-pitch/reward.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)

An entry for the make.fun [The Hundred-Play Pitch Jam](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd) bounty.

`main.ts` (Node 22, stdlib only) writes a four-line game pitch to `/output/entry.txt`:

> GHOST HEIST
> Hook: You rob the same vault every night, and every night your previous run replays as the guard trying to catch you.
> Core loop: In the first 30 seconds you pick a route, slip past the ghost of your last run, and grab the loot before its patrol reaches the vault.
> Why replay: No two runs play alike, because the guards are you: each attempt adds a smarter ghost, so the vault gets harder the better you get.

The replayability is structural: the guards are your own past runs, so every attempt adds a smarter ghost and the vault gets harder the better you get. The pitch is 80 words, well inside the 120-word / 800-character caps, and the program guards the line count, word count, and character count, failing loudly instead of shipping an entry outside them.

## Run

```sh
node main.ts /input /output
cat /output/entry.txt
```
