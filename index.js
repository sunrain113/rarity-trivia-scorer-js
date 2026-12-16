/* @ts-self-types="./index.d.ts" */
const CONSTRAINT_PATTERN = /\(|\bno\b|\bnot\b|\bwithout\b|\bover\b|\bunder\b|\bmore than\b|\bat least\b|\bonly\b|\bsingle-word\b|\bstarting with\b/i;

const RARITY_BANDS = [
  { minShare: 0.14, pts: 10, depth: 100, tier: 'Plankton' },
  { minShare: 0.08, pts: 15, depth: 150, tier: 'Too Clever' },
  { minShare: 0.04, pts: 30, depth: 300, tier: 'Schooler' },
  { minShare: 0.02, pts: 60, depth: 600, tier: 'Rare' },
  { minShare: 0.008, pts: 80, depth: 800, tier: 'Deep Cut' },
  { minShare: 0, pts: 100, depth: 1000, tier: 'One in a Krillion' },
];

/**
 * Normalize player-typed answers for comparison under fast countdown clocks.
 * Strips diacritics, articles, hyphens/punctuation, collapses whitespace, and normalizes common plurals.
 *
 * @param {string} input - Raw player answer string.
 * @returns {string} Normalized comparison key.
 */
export function normalizeAnswer(input) {
  if (typeof input !== 'string') return '';

  let clean = input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/['’`]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^(?:the|an|a)\s+/i, '');

  if (clean.length > 4 && clean.endsWith('ies')) {
    clean = clean.slice(0, -3) + 'y';
  } else if (
    clean.length > 3 &&
    clean.endsWith('s') &&
    !clean.endsWith('ss') &&
    !clean.endsWith('us') &&
    !clean.endsWith('is')
  ) {
    clean = clean.slice(0, -1);
  }

  return clean;
}

/**
 * Compute Levenshtein edit distance between two normalized strings.
 *
 * @param {string} a - First normalized string.
 * @param {string} b - Second normalized string.
 * @returns {number} Minimum single-character edit distance.
 */
export function levenshtein(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;

  const prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    let diag = prev[0];
    prev[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const saved = prev[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      prev[j] = Math.min(prev[j] + 1, prev[j - 1] + 1, diag + cost);
      diag = saved;
    }
  }
  return prev[b.length];
}

function extractEntryText(entry) {
  if (typeof entry === 'string') return entry;
  if (entry && typeof entry === 'object') {
    return String(entry.a ?? entry.answer ?? entry.text ?? '');
  }
  return '';
}

/**
 * Match a raw user submission against an answer bank using two-pass lookup:
 * 1) exact normalized equality, then 2) bounded 1-typo fuzzy matching on non-trivial tokens.
 *
 * @template T
 * @param {string} input - Raw player submission.
 * @param {T[]} entries - Candidate answer strings or objects.
 * @param {{maxEditDistance?: number, minFuzzyLength?: number}} [options] - Fuzzy match thresholds.
 * @returns {{matched: boolean, matchType: 'exact' | 'fuzzy' | null, distance: number, normalizedInput: string, entry: T | null}}
 */
export function matchAnswer(input, entries, options = {}) {
  const { maxEditDistance = 1, minFuzzyLength = 5 } = options;
  const normalizedInput = normalizeAnswer(input);

  if (!normalizedInput || !Array.isArray(entries)) {
    return { matched: false, matchType: null, distance: Infinity, normalizedInput, entry: null };
  }

  const normalizedEntries = entries.map((entry) => ({
    entry,
    normalized: normalizeAnswer(extractEntryText(entry)),
  }));

  const exactHit = normalizedEntries.find((item) => item.normalized === normalizedInput);
  if (exactHit) {
    return { matched: true, matchType: 'exact', distance: 0, normalizedInput, entry: exactHit.entry };
  }

  if (maxEditDistance <= 0 || normalizedInput.length < minFuzzyLength) {
    return { matched: false, matchType: null, distance: Infinity, normalizedInput, entry: null };
  }

  let bestHit = null;
  let bestDistance = Infinity;
  for (const item of normalizedEntries) {
    if (!item.normalized || item.normalized.length < minFuzzyLength) continue;
    if (Math.abs(item.normalized.length - normalizedInput.length) > maxEditDistance) continue;
    const dist = levenshtein(normalizedInput, item.normalized);
    if (dist <= maxEditDistance && dist < bestDistance) {
      bestDistance = dist;
      bestHit = item;
    }
  }

  if (bestHit) {
    return { matched: true, matchType: 'fuzzy', distance: bestDistance, normalizedInput, entry: bestHit.entry };
  }

  return { matched: false, matchType: null, distance: Infinity, normalizedInput, entry: null };
}

/**
 * Map normalized crowd answer share (0..1) into 6 calibrated ocean-depth tiers.
 * Returns points (10..100), dive depth in meters (pts * 10), and tier label.
 *
 * @param {number} share - Fraction of players choosing this answer (0..1).
 * @returns {{pts: number, depth: number, tier: string}}
 */
export function scoreRarityShare(share) {
  if (typeof share !== 'number' || Number.isNaN(share) || share < 0 || share > 1) {
    throw new RangeError('share must be a finite number between 0 and 1');
  }
  const hit = RARITY_BANDS.find((band) => share >= band.minShare) ?? RARITY_BANDS[RARITY_BANDS.length - 1];
  return { pts: hit.pts, depth: hit.depth, tier: hit.tier };
}

/**
 * Summarize prompt-bank statistics: prompt count, answer count, constraint rate, and tier distribution.
 *
 * @param {Array<{prompt?: string, answers?: Array<{tier?: string, pts?: number}>}>} prompts - Prompt bank array.
 * @returns {{prompts: number, answers: number, avgAnswersPerPrompt: number, withConstraints: number, constraintRatePct: number, tiers: Record<string, number>}}
 */
export function summarizeDiveBank(prompts) {
  if (!Array.isArray(prompts)) {
    throw new TypeError('prompts must be an array');
  }

  const tiers = {};
  let answers = 0;
  let withConstraints = 0;

  for (const item of prompts) {
    const promptText = String(item?.prompt ?? '');
    if (CONSTRAINT_PATTERN.test(promptText)) withConstraints++;

    const list = Array.isArray(item?.answers) ? item.answers : [];
    answers += list.length;
    for (const ans of list) {
      const key = String(ans?.tier ?? ans?.pts ?? 'unknown');
      tiers[key] = (tiers[key] || 0) + 1;
    }
  }

  const promptCount = prompts.length;
  return {
    prompts: promptCount,
    answers,
    avgAnswersPerPrompt: promptCount ? Number((answers / promptCount).toFixed(1)) : 0,
    withConstraints,
    constraintRatePct: promptCount ? Number(((withConstraints / promptCount) * 100).toFixed(1)) : 0,
    tiers,
  };
}
