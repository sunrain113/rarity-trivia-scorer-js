import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeAnswer,
  levenshtein,
  matchAnswer,
  scoreRarityShare,
  summarizeDiveBank,
} from './index.js';

test('normalizeAnswer strips articles, diacritics, punctuation, and simple plurals', () => {
  assert.equal(normalizeAnswer('  The Crème Brûlée! '), 'creme brulee');
  assert.equal(normalizeAnswer('Noctilucent clouds'), 'noctilucent cloud');
  assert.equal(normalizeAnswer('Antigua & Barbuda'), 'antigua barbuda');
  assert.equal(normalizeAnswer('luthier'), 'luthier');
  assert.equal(normalizeAnswer('octopus'), 'octopus');
});

test('levenshtein computes single and multi-character edit distances', () => {
  assert.equal(levenshtein('ambergris', 'ambergris'), 0);
  assert.equal(levenshtein('zodaical light', 'zodiacal light'), 2);
  assert.equal(levenshtein('ambergis', 'ambergris'), 1);
});

test('matchAnswer supports exact normalized hits and bounded 1-typo tolerance', () => {
  const bank = [
    { a: 'Zodiacal light', tier: 100 },
    { a: 'Ambergris', tier: 100 },
    { a: 'Sun dog', tier: 'rare' },
    { a: 'Pea', tier: 10 },
  ];

  const exact = matchAnswer('the Zodiacal Lights', bank);
  assert.equal(exact.matched, true);
  assert.equal(exact.matchType, 'exact');
  assert.equal(exact.entry.a, 'Zodiacal light');

  const fuzzy = matchAnswer('Ambergis', bank);
  assert.equal(fuzzy.matched, true);
  assert.equal(fuzzy.matchType, 'fuzzy');
  assert.equal(fuzzy.distance, 1);
  assert.equal(fuzzy.entry.a, 'Ambergris');

  const miss = matchAnswer('Jupiter', bank);
  assert.equal(miss.matched, false);
  assert.equal(miss.entry, null);
});

test('matchAnswer rejects fuzzy distance on short words under minFuzzyLength', () => {
  const bank = [{ a: 'Pea', tier: 10 }];
  const shortTypo = matchAnswer('Pez', bank);
  assert.equal(shortTypo.matched, false);
});

test('scoreRarityShare maps share percentiles across all 6 tiers cleanly', () => {
  assert.deepEqual(scoreRarityShare(0.25), { pts: 10, depth: 100, tier: 'Plankton' });
  assert.deepEqual(scoreRarityShare(0.09), { pts: 15, depth: 150, tier: 'Too Clever' });
  assert.deepEqual(scoreRarityShare(0.05), { pts: 30, depth: 300, tier: 'Schooler' });
  assert.deepEqual(scoreRarityShare(0.025), { pts: 60, depth: 600, tier: 'Rare' });
  assert.deepEqual(scoreRarityShare(0.01), { pts: 80, depth: 800, tier: 'Deep Cut' });
  assert.deepEqual(scoreRarityShare(0.002), { pts: 100, depth: 1000, tier: 'One in a Krillion' });
  assert.throws(() => scoreRarityShare(1.2), RangeError);
});

test('summarizeDiveBank aggregates prompt count, constraints, and tier distribution', () => {
  const summary = summarizeDiveBank([
    {
      prompt: 'Name something you can see in the sky (no living or manmade things)',
      answers: [
        { a: 'Sun', tier: 10 },
        { a: 'Aurora', tier: 'rare' },
        { a: 'Zodiacal light', tier: 100 },
      ],
    },
    {
      prompt: 'Name a country with the letter B in its name',
      answers: [
        { a: 'Brazil', tier: 10 },
        { a: 'Antigua and Barbuda', tier: 100 },
      ],
    },
  ]);

  assert.deepEqual(summary, {
    prompts: 2,
    answers: 5,
    avgAnswersPerPrompt: 2.5,
    withConstraints: 1,
    constraintRatePct: 50,
    tiers: { '10': 2, rare: 1, '100': 2 },
  });
});
