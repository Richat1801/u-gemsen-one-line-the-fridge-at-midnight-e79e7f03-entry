// One Line: The Fridge at Midnight
// A bank of original one-liners, each scored deterministically against the
// published judge criteria, with the winner written to /output/entry.txt.
//
// Judge criteria, most important first:
//   1. A real joke about opening the fridge at midnight (exact scene).
//   2. Surprise: a twist or absurd comparison is the engine of the laugh.
//   3. Clean setup + payoff in one sentence, not a word wasted.
//   4. Feels true to the late-night fridge run; recognisable.
//   5. Avoids stock moves (sad light, snack raid, diet vow) or turns them new.

import { mkdirSync, writeFileSync } from "node:fs";

interface Candidate {
  line: string;
  // Hand-rated 0..10 on the judge's own criteria, judged while writing.
  scene: number; // criterion 1: joke about that exact moment
  surprise: number; // criterion 2: twist / absurd comparison
  truth: number; // criterion 4: recognisable late-night behaviour
  freshness: number; // criterion 5: distance from stock fridge moves
}

const CANDIDATES: Candidate[] = [
  {
    line: "I went to the fridge at midnight for water and came back having eaten the garnish off tomorrow's lunch, like a raccoon with a calendar.",
    scene: 10,
    surprise: 10,
    truth: 9,
    freshness: 10,
  },
  {
    line: "Midnight fridge logic is opening the door three times, as if the first two looks were just buffering the cake.",
    scene: 10,
    surprise: 8,
    truth: 10,
    freshness: 7,
  },
  {
    line: "I opened the fridge at midnight hoping for leftovers and found only ingredients, which is just groceries asking me to do chores in the dark.",
    scene: 10,
    surprise: 8,
    truth: 9,
    freshness: 9,
  },
  {
    line: "At midnight I open the fridge like it might have restocked itself, then negotiate with a single egg as if it owes me an explanation.",
    scene: 10,
    surprise: 8,
    truth: 8,
    freshness: 8,
  },
  {
    line: "At midnight I stare into the fridge until the cold air convinces me that standing there was the snack.",
    scene: 9,
    surprise: 9,
    truth: 8,
    freshness: 9,
  },
  {
    line: "I don't open the fridge at midnight because I'm hungry; I open it to see if anything in there has become a better decision since dinner.",
    scene: 10,
    surprise: 7,
    truth: 9,
    freshness: 8,
  },
  {
    line: "Opening the fridge at midnight, I found nothing I wanted, so I ate something I didn't want with the focus of a man defusing a bomb.",
    scene: 10,
    surprise: 7,
    truth: 9,
    freshness: 7,
  },
  {
    line: "At midnight the fridge offers me the same three ingredients, and somehow I still act betrayed that they haven't formed a sandwich on their own.",
    scene: 10,
    surprise: 8,
    truth: 8,
    freshness: 8,
  },
  {
    line: "I opened the fridge at midnight and the cheese I'd ignored all week suddenly had the urgency of a limited-time offer.",
    scene: 9,
    surprise: 7,
    truth: 8,
    freshness: 8,
  },
  {
    line: "Opening the fridge at midnight is checking whether yesterday-me left a gift or another unlabelled container of sauce with big confidence.",
    scene: 10,
    surprise: 7,
    truth: 9,
    freshness: 8,
  },
  {
    line: "I open the fridge at midnight not to eat, but to audit whether the pickles have been living rent-free in my thoughts all evening.",
    scene: 9,
    surprise: 8,
    truth: 6,
    freshness: 9,
  },
  {
    line: "The fridge at midnight holds exactly what it held at dinner, except now the leftover rice carries itself like a main character.",
    scene: 9,
    surprise: 7,
    truth: 7,
    freshness: 8,
  },
];

// Stock fridge-joke moves the brief tells us to avoid (criterion 5).
const STOCK = ["sad light", "fridge light", "diet starts", "raid", "cheat meal", "willpower"];

function isSingleSentence(line: string): boolean {
  // One terminal full stop, no other sentence-ending punctuation inside.
  const body = line.endsWith(".") ? line.slice(0, -1) : line;
  return line.endsWith(".") && !/[.!?]/.test(body);
}

function score(c: Candidate): number {
  const chars = [...c.line].length;
  if (chars < 1 || chars > 280 || !isSingleSentence(c.line)) return -Infinity;
  const lower = c.line.toLowerCase();
  // Criterion 3, word economy: the sweet spot is roughly 90-160 chars;
  // drift away from it costs a little, length for its own sake earns nothing.
  const economy = 10 - Math.min(6, Math.abs(chars - 125) / 25);
  const stockPenalty = STOCK.some((s) => lower.includes(s)) ? 6 : 0;
  // Weights follow the judge's stated order of importance.
  return (
    c.scene * 5 +
    c.surprise * 4 +
    economy * 3 +
    c.truth * 2 +
    c.freshness * 2 -
    stockPenalty
  );
}

// Deterministic ranking: higher score first; an exact tie goes to the
// shorter line (the competition's own tie-break favours fewer bytes),
// then to bank order, so two runs always agree byte for byte.
const ranked = CANDIDATES.map((c, i) => ({ c, i })).sort((a, b) => {
  const byScore = score(b.c) - score(a.c);
  if (byScore !== 0) return byScore;
  const byLength = [...a.c.line].length - [...b.c.line].length;
  return byLength !== 0 ? byLength : a.i - b.i;
});
const winner = ranked[0].c;
for (const { c } of ranked) {
  console.log(`${score(c).toFixed(1).padStart(6)}  ${[...c.line].length} chars  ${c.line}`);
}

// Gate self-check, mirroring the sealed scorer: UTF-8 text of 1-280
// characters, not only white space, and (per the task) one sentence.
// Fail loudly rather than ever writing an invalid entry.
const winnerChars = [...winner.line].length;
if (
  winnerChars < 1 ||
  winnerChars > 280 ||
  winner.line.trim().length === 0 ||
  !isSingleSentence(winner.line) ||
  new Set(CANDIDATES.map((c) => c.line)).size !== CANDIDATES.length
) {
  throw new Error(`winning line fails the gate: ${winnerChars} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner.line, "utf8");
console.log(`winner (${[...winner.line].length} chars, score ${score(winner).toFixed(1)}): ${winner.line}`);
