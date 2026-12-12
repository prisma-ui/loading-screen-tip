// Funniest Loading Screen Tip for Real Life Wins — one loading screen
// tip for surviving everyday adult life.
//
// The brief asks for a real loading screen voice: second person, short,
// a little fake helpfulness, and one clean turn rather than a list of
// complaints. So the tip speaks straight to the player — you, the one
// who cannot pause — and borrows the loading screen every adult
// already knows: standing in a dark kitchen at midnight, eating
// shredded cheese straight from the bag while the day buffers. The
// turn is that the undignified snack is declared a valid game state,
// which is the exact comfort a loading tip is supposed to fake, and
// the line ends on that verdict instead of explaining it.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Tip: you can't pause adult life, but shredded cheese straight from the bag at midnight is a valid loading screen.";

const outputDir = process.argv[3] ?? "/output";

// The gate refuses anything outside 1 to 160 characters, and the brief
// caps the tip at 25 words, so fail loudly here rather than ship an
// invalid entry.
const words = LINE.trim().split(/\s+/).length;
if (LINE.length < 1 || LINE.length > 160 || words > 25) {
  throw new Error(
    `loading tip is ${LINE.length} characters / ${words} words, outside the 160-char / 25-word cap`,
  );
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, LINE, "utf8");
