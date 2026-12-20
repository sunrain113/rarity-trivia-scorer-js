import test from "node:test";
import assert from "node:assert/strict";
import {
  normalizeAnswer,
  levenshtein,
  matchAnswer,
  scoreCrowdGuessPrompt,
  computeHumanityIndex,
  computeMindMeldBrainSync,
  dealUnseenFirstPrompts,
  scoreRarityShare,
  summarizeDiveBank,
} from "./index.js";

const PIZZA_TOPPING_BANK = [
  { a: "Pepperoni", aliases: ["pepperoni slices"], rank: 1, sharePct: 44 },
  { a: "Mushroom", aliases: ["mushrooms"], rank: 2, sharePct: 19 },
  { a: "Extra Cheese", aliases: ["cheese", "mozzarella"], rank: 3, sharePct: 16 },
  { a: "Sausage", aliases: ["italian sausage"], rank: 4, sharePct: 11 },
  { a: "Onion", aliases: ["onions", "red onion"], rank: 5, sharePct: 6 },
];

test("normalizeAnswer folds diacritics, strips articles, and singularizes cleanly", () => {
  assert.equal(normalizeAnswer("  The Crème Brûlée! "), "creme brulee");
  assert.equal(normalizeAnswer("Blueberries"), "blueberry");
  assert.equal(normalizeAnswer("Glass"), "glass");
});

test("matchAnswer resolves aliases in Pass 1 and 1-2 char typos in Pass 2 while guarding short words", () => {
  const exactAlias = matchAnswer("Mozzarella", PIZZA_TOPPING_BANK);
  assert.equal(exactAlias.matched, true);
  assert.equal(exactAlias.matchType, "exact");
  assert.equal(exactAlias.entry.rank, 3);

  const fuzzyHit = matchAnswer("Peperoni", PIZZA_TOPPING_BANK);
  assert.equal(fuzzyHit.matched, true);
  assert.equal(fuzzyHit.matchType, "fuzzy");
  assert.equal(fuzzyHit.distance, 1);
  assert.equal(fuzzyHit.entry.a, "Pepperoni");

  const shortGuard = matchAnswer("cars", [{ a: "Mars", rank: 1 }]);
  assert.equal(shortGuard.matched, false);
  assert.equal(levenshtein("mars", "cars"), 1);
});

test("scoreCrowdGuessPrompt enforces 2x Confidence Bet bullseye reward and non-#1 bust", () => {
  const bullseye2x = scoreCrowdGuessPrompt({ rank: 1, armed2xBet: true });
  assert.equal(bullseye2x.pts, 200);
  assert.equal(bullseye2x.meters, 2000);
  assert.equal(bullseye2x.betOutcome, "won");

  const bust2x = scoreCrowdGuessPrompt({ rank: 2, armed2xBet: true });
  assert.equal(bust2x.pts, 0);
  assert.equal(bust2x.meters, 0);
  assert.equal(bust2x.betOutcome, "busted");

  const maxRunMeters =
    scoreCrowdGuessPrompt({ rank: 1, armed2xBet: true }).meters +
    4 * scoreCrowdGuessPrompt({ rank: 1, armed2xBet: false }).meters;
  assert.equal(maxRunMeters, 6000);
});

test("computeHumanityIndex scores 5-prompt crowd alignment independently of 2x bet busts", () => {
  const hive = computeHumanityIndex([1, 1, 1, 2, 1]);
  assert.equal(hive.humanityPct, 95);
  assert.equal(hive.verdict, "Pure Hive Mind");

  const quirky = computeHumanityIndex([2, 4, null, 5, 3]);
  assert.equal(quirky.humanityPct, 37);
  assert.equal(quirky.verdict, "Chaotic Wildcard");
});

test("computeMindMeldBrainSync calculates 100% exact/alias sync, 40% board overlap, and 0% divergence", () => {
  const banks = [
    PIZZA_TOPPING_BANK,
    PIZZA_TOPPING_BANK,
    PIZZA_TOPPING_BANK,
    [{ a: "Coffee", aliases: ["espresso"], rank: 1 }],
    [{ a: "Dog", aliases: ["puppy"], rank: 1 }],
  ];
  const result = computeMindMeldBrainSync(
    ["Peperoni", "Mushrooms", "Pineapple", "Espresso", "Anchovies"],
    ["Pepperoni", "Extra Cheese", "Pineapple", "Tea", "Sardines"],
    banks
  );
  // Round 0: fuzzy Pepperoni == Pepperoni (100)
  // Round 1: Mushroom (#2) vs Extra Cheese (#3) -> both on board (40)
  // Round 2: identical off-board "Pineapple" == "Pineapple" (100)
  // Round 3: Coffee vs off-board Tea (0)
  // Round 4: different off-board picks (0)
  assert.equal(result.exactMatches, 2);
  assert.equal(result.boardOverlaps, 1);
  assert.equal(result.syncPct, 48);
});

test("dealUnseenFirstPrompts prioritizes unseen prompts before recycling played IDs", () => {
  const all = ["p1", "p2", "p3", "p4", "p5", "p6"];
  const dealt = dealUnseenFirstPrompts(all, ["p1", "p2", "p3", "p4"], 3, 42);
  assert.equal(dealt.length, 3);
  assert.ok(dealt.slice(0, 2).includes("p5"));
  assert.ok(dealt.slice(0, 2).includes("p6"));
});

test("v1 backwards-compatibility exports remain functional", () => {
  assert.equal(scoreRarityShare(0.004).pts, 100);
  const summary = summarizeDiveBank([{ prompt: "Q1", answers: [{}, {}, {}] }]);
  assert.equal(summary.totalPrompts, 1);
  assert.equal(summary.totalAnswers, 3);
});
