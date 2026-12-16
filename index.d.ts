export interface MatchOptions {
  maxEditDistance?: number;
  minFuzzyLength?: number;
}

export interface MatchResult<T = string | Record<string, unknown>> {
  matched: boolean;
  matchType: 'exact' | 'fuzzy' | null;
  distance: number;
  normalizedInput: string;
  entry: T | null;
}

export interface RarityScore {
  pts: number;
  depth: number;
  tier: string;
}

export interface DivePromptItem {
  prompt?: string;
  answers?: Array<{ tier?: string; pts?: number; a?: string; answer?: string; text?: string }>;
}

export interface DiveBankSummary {
  prompts: number;
  answers: number;
  avgAnswersPerPrompt: number;
  withConstraints: number;
  constraintRatePct: number;
  tiers: Record<string, number>;
}

/** Normalize player-typed trivia answers for deterministic comparison. */
export function normalizeAnswer(input: string): string;

/** Compute Levenshtein edit distance between two normalized strings. */
export function levenshtein(a: string, b: string): number;

/** Two-pass exact and bounded 1-typo fuzzy lookup against an answer bank. */
export function matchAnswer<T = string | Record<string, unknown>>(
  input: string,
  entries: T[],
  options?: MatchOptions,
): MatchResult<T>;

/** Map normalized crowd answer share (0..1) into 6 calibrated ocean-depth rarity tiers. */
export function scoreRarityShare(share: number): RarityScore;

/** Summarize prompt-bank statistics across dives and rarity tiers. */
export function summarizeDiveBank(prompts: DivePromptItem[]): DiveBankSummary;
