/**
 * @module rarity-trivia-scorer-js
 * Zero-dependency vanilla JS normalizer, CrowdGuess 2x Confidence Bet consensus
 * scorer (0m to 6,000m Sky Ascent), Mind-Meld 2-player Brain Sync % calculator,
 * unseen-first Endless prompt dealer, and legacy rarity-tier helpers.
 *
 * Production browser game: https://minigamedaily.com/
 * 2-Player Mind Meld mode: https://minigamedaily.com/mind-meld-game
 * 64 Survey Questions reference: https://minigamedaily.com/survey-questions
 */

/**
 * Normalizes a player guess by folding diacritics, stripping leading articles
 * and punctuation, collapsing whitespace, and applying lightweight singularization.
 * @param {string} input
 * @returns {string}
 */
export function normalizeAnswer(input) {
  if (typeof input !== "string") return "";

  let clean = input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/['’`]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^(?:the|an|a)\s+/i, "");

  if (clean.length > 4 && clean.endsWith("ies")) {
    clean = clean.slice(0, -3) + "y";
  } else if (
    clean.length > 3 &&
    clean.endsWith("s") &&
    !clean.endsWith("ss") &&
    !clean.endsWith("us") &&
    !clean.endsWith("is")
  ) {
    clean = clean.slice(0, -1);
  }

  return clean;
}

/**
 * Computes Levenshtein edit distance in O(min(m,n)) space.
 * @param {string} a
 * @param {string} b
 * @returns {number}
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

/**
 * Matches a raw player answer against a ranked answer bank using two-pass
 * exact/alias normalization followed by length-guarded Levenshtein recovery.
 * Supports `{ a, aliases, rank }` and `{ answer, aliases, rank }` entry shapes.
 * @param {string} rawInput
 * @param {Array<{a?: string, answer?: string, aliases?: string[], rank?: number, sharePct?: number, tier?: number|string}>} bank
 */
export function matchAnswer(rawInput, bank) {
  const normalizedInput = normalizeAnswer(rawInput);
  if (!normalizedInput || !Array.isArray(bank)) {
    return { matched: false, matchType: "empty", distance: Infinity, normalizedInput, entry: null };
  }

  // Pass 1: exact canonical or alias match
  for (const entry of bank) {
    const label = entry.a ?? entry.answer ?? "";
    const candidates = [label, ...(Array.isArray(entry.aliases) ? entry.aliases : [])];
    for (const candidate of candidates) {
      if (normalizeAnswer(candidate) === normalizedInput) {
        return { matched: true, matchType: "exact", pass: 1, distance: 0, normalizedInput, entry };
      }
    }
  }

  // Pass 2: length-guarded typo recovery (prevents short-word collisions like mars/cars)
  const maxDist = normalizedInput.length >= 9 ? 2 : normalizedInput.length >= 5 ? 1 : 0;
  if (maxDist === 0) {
    return { matched: false, matchType: "miss", distance: Infinity, normalizedInput, entry: null };
  }

  let best = null;
  for (const entry of bank) {
    const label = entry.a ?? entry.answer ?? "";
    const candidates = [label, ...(Array.isArray(entry.aliases) ? entry.aliases : [])];
    for (const candidate of candidates) {
      const target = normalizeAnswer(candidate);
      if (!target || Math.abs(target.length - normalizedInput.length) > maxDist) continue;
      const dist = levenshtein(normalizedInput, target);
      if (dist <= maxDist && (!best || dist < best.distance)) {
        best = { matched: true, matchType: "fuzzy", pass: 2, distance: dist, normalizedInput, entry };
      }
    }
  }

  return best || { matched: false, matchType: "miss", distance: Infinity, normalizedInput, entry: null };
}

/**
 * Scores a CrowdGuess consensus-survey prompt with optional once-per-run 2x Confidence Bet.
 * Every point equals +10 meters of balloon ascent (max 600 pts = 6,000m Total Solar Eclipse).
 * @param {{ rank: number|null, armed2xBet?: boolean }} params
 */
export function scoreCrowdGuessPrompt({ rank, armed2xBet = false }) {
  const r = Number.isInteger(rank) && rank >= 1 ? rank : null;
  if (armed2xBet) {
    if (r === 1) {
      return { pts: 200, meters: 2000, label: "2x Bullseye", betOutcome: "won" };
    }
    return { pts: 0, meters: 0, label: "2x Bet Bust", betOutcome: "busted" };
  }

  if (r === 1) return { pts: 100, meters: 1000, label: "Bullseye (#1)", betOutcome: "none" };
  if (r === 2) return { pts: 75, meters: 750, label: "Mainstream (#2)", betOutcome: "none" };
  if (r === 3 || r === 4) return { pts: 45, meters: 450, label: "Popular (#3-#4)", betOutcome: "none" };
  if (r !== null && r >= 5 && r <= 7) return { pts: 20, meters: 200, label: "Side Lane (#5-#7)", betOutcome: "none" };
  return { pts: 0, meters: 0, label: "Off-Board", betOutcome: "none" };
}

/**
 * Computes the 0-100% Humanity Index and crowd-alignment verdict across a 5-prompt run,
 * independent of whether a 2x Confidence Bet busted points on a single round.
 * @param {Array<number|null>} ranks
 */
export function computeHumanityIndex(ranks) {
  if (!Array.isArray(ranks) || ranks.length === 0) {
    return { humanityPct: 0, verdict: "Certified Alien", skyZone: "Alpine Dawn Valley" };
  }
  const weights = ranks.map((r) => {
    if (r === 1) return 100;
    if (r === 2) return 75;
    if (r === 3 || r === 4) return 45;
    if (Number.isInteger(r) && r >= 5 && r <= 7) return 20;
    return 0;
  });
  const humanityPct = Math.round(weights.reduce((acc, v) => acc + v, 0) / weights.length);

  let verdict = "Certified Alien";
  if (humanityPct >= 85) verdict = "Pure Hive Mind";
  else if (humanityPct >= 65) verdict = "Certified Human";
  else if (humanityPct >= 40) verdict = "Mildly Quirky";
  else if (humanityPct >= 20) verdict = "Chaotic Wildcard";

  return { humanityPct, verdict };
}

/**
 * Computes 2-player asynchronous Mind-Meld Brain Sync % across shared prompts:
 * - 100% when both players resolve to the same canonical entry OR identical normalized off-board text
 * - 40% when both players land on different ranked answers on the crowd board
 * - 0% when picks diverge and at least one is off-board
 * @param {string[]} hostGuesses
 * @param {string[]} friendGuesses
 * @param {Array<Array<{a?: string, answer?: string, aliases?: string[], rank?: number}>>} promptBanks
 */
export function computeMindMeldBrainSync(hostGuesses, friendGuesses, promptBanks = []) {
  const len = Math.min(hostGuesses.length, friendGuesses.length);
  if (len === 0) return { syncPct: 0, exactMatches: 0, boardOverlaps: 0, rounds: [] };

  let totalSync = 0;
  let exactMatches = 0;
  let boardOverlaps = 0;
  const rounds = [];

  for (let i = 0; i < len; i++) {
    const bank = Array.isArray(promptBanks[i]) ? promptBanks[i] : [];
    const hMatch = matchAnswer(hostGuesses[i], bank);
    const fMatch = matchAnswer(friendGuesses[i], bank);

    const hCanonical = hMatch.matched
      ? normalizeAnswer(hMatch.entry.a ?? hMatch.entry.answer ?? "")
      : hMatch.normalizedInput;
    const fCanonical = fMatch.matched
      ? normalizeAnswer(fMatch.entry.a ?? fMatch.entry.answer ?? "")
      : fMatch.normalizedInput;

    let roundSync = 0;
    let status = "diverged";
    if (hCanonical && hCanonical === fCanonical) {
      roundSync = 100;
      exactMatches += 1;
      status = "exact_mind_meld";
    } else if (hMatch.matched && fMatch.matched) {
      roundSync = 40;
      boardOverlaps += 1;
      status = "both_on_board";
    }

    totalSync += roundSync;
    rounds.push({ promptIndex: i, roundSync, status, hostCanonical: hCanonical, friendCanonical: fCanonical });
  }

  return {
    syncPct: Math.round(totalSync / len),
    exactMatches,
    boardOverlaps,
    rounds,
  };
}

/**
 * Deals `count` prompt IDs with deterministic Mulberry32 shuffling, prioritizing
 * unseen prompts before recycling already-played IDs (Endless no-repeat dealing).
 * @param {string[]} allPromptIds
 * @param {Iterable<string>} seenIds
 * @param {number} count
 * @param {number} seed
 * @returns {string[]}
 */
export function dealUnseenFirstPrompts(allPromptIds, seenIds = [], count = 5, seed = 20261220) {
  const seen = new Set(seenIds);
  const unseen = [];
  const played = [];
  for (const id of allPromptIds) {
    if (seen.has(id)) played.push(id);
    else unseen.push(id);
  }

  function shuffle(arr, s) {
    const copy = arr.slice();
    let state = s >>> 0;
    const rand = () => {
      state = (state + 0x6d2b79f5) | 0;
      let t = Math.imul(state ^ (state >>> 15), 1 | state);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  const ordered = [...shuffle(unseen, seed), ...shuffle(played, seed ^ 0x9e3779b9)];
  return ordered.slice(0, Math.max(0, count));
}

/**
 * Backwards-compatible inverse-frequency rarity tier mapper (v1 API).
 * @param {number} share
 */
export function scoreRarityShare(share) {
  const s = Number(share);
  if (!Number.isFinite(s) || s < 0) return { pts: 0, depth: 0, tier: "Invalid" };
  if (s < 0.008) return { pts: 100, depth: 1000, tier: "Apex Rare" };
  if (s < 0.02) return { pts: 80, depth: 800, tier: "Deep Cut" };
  if (s < 0.04) return { pts: 60, depth: 600, tier: "Rare" };
  if (s < 0.08) return { pts: 30, depth: 300, tier: "Mid-Pack" };
  return { pts: 10, depth: 100, tier: "Common" };
}

/**
 * Backwards-compatible prompt bank summary aggregator (v1 API).
 * @param {Array<{prompt: string, answers: Array<object>}>} prompts
 */
export function summarizeDiveBank(prompts = []) {
  const totalPrompts = Array.isArray(prompts) ? prompts.length : 0;
  let totalAnswers = 0;
  for (const p of prompts) {
    if (Array.isArray(p?.answers)) totalAnswers += p.answers.length;
  }
  return {
    totalPrompts,
    totalAnswers,
    avgAnswersPerPrompt: totalPrompts ? Number((totalAnswers / totalPrompts).toFixed(2)) : 0,
  };
}
