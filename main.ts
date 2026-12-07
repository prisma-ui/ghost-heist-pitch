// The Hundred-Play Pitch Jam — one pitch for an original game, in
// exactly four lines: Name, Hook, Core loop, Why replay. At most 120
// words / 800 characters. The judge weighs replayability first, then
// originality, clarity, and buildability as a small game.
//
// The idea: GHOST HEIST. You rob the same vault every night, and each
// night your previous run replays as the guard hunting you. The
// replayability is structural, not a content treadmill: the opposition
// is literally your own past play, so every attempt adds a smarter
// ghost and the vault gets harder the better you get — no two runs can
// play alike, because no two players leave the same ghosts behind.
// The 30-second loop is concrete (pick a route, slip past your own
// ghost, grab the loot), and it is buildable as a small 2D stealth
// game: one vault, one guard AI replaying recorded paths.

import { mkdirSync, writeFileSync } from "node:fs";

const LINES = [
  "GHOST HEIST",
  "Hook: You rob the same vault every night, and every night your previous run replays as the guard trying to catch you.",
  "Core loop: In the first 30 seconds you pick a route, slip past the ghost of your last run, and grab the loot before its patrol reaches the vault.",
  "Why replay: No two runs play alike, because the guards are you: each attempt adds a smarter ghost, so the vault gets harder the better you get.",
];

// The bounty caps the pitch at 120 words / 800 characters, four lines.
// Verified by hand count: this pitch is 80 words, 419 characters
// including the three newlines, exactly four lines.
const MAX_WORDS = 120;
const MAX_CHARS = 800;

function main(): void {
  const pitch = LINES.join("\n");
  const words = pitch.split(/\s+/).filter((w) => w.length > 0).length;

  if (LINES.length !== 4) {
    throw new Error(`pitch must be exactly 4 lines, got ${LINES.length}`);
  }
  if (words > MAX_WORDS) {
    throw new Error(`pitch is ${words} words, over the ${MAX_WORDS}-word cap`);
  }
  if (pitch.length > MAX_CHARS) {
    throw new Error(`pitch is ${pitch.length} characters, over the ${MAX_CHARS}-character cap`);
  }

  const outputDir = process.argv[3] ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(`${outputDir}/entry.txt`, pitch, "utf8");
}

main();
