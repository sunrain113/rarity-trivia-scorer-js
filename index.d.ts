export interface AnswerEntry {
  a?: string;
  answer?: string;
  aliases?: string[];
  rank?: number;
  sharePct?: number;
  tier?: number | string;
}

export interface MatchResult {
  matched: boolean;
  matchType: "exact" | "fuzzy" | "miss" | "empty";
  pass?: 1 | 2;
  distance: number;
  normalizedInput: string;
  entry: AnswerEntry | null;
}

export function normalizeAnswer(input: string): string;
export function levenshtein(a: string, b: string): number;
export function matchAnswer(rawInput: string, bank: AnswerEntry[]): MatchResult;
export function scoreCrowdGuessPrompt(params: { rank: number | null; armed2xBet?: boolean }): {
  pts: number;
  meters: number;
  label: string;
  betOutcome: "won" | "busted" | "none";
};
export function computeHumanityIndex(ranks: Array<number | null>): {
  humanityPct: number;
  verdict: "Pure Hive Mind" | "Certified Human" | "Mildly Quirky" | "Chaotic Wildcard" | "Certified Alien";
};
export function computeMindMeldBrainSync(
  hostGuesses: string[],
  friendGuesses: string[],
  promptBanks?: AnswerEntry[][]
): {
  syncPct: number;
  exactMatches: number;
  boardOverlaps: number;
  rounds: Array<{
    promptIndex: number;
    roundSync: number;
    status: "exact_mind_meld" | "both_on_board" | "diverged";
    hostCanonical: string;
    friendCanonical: string;
  }>;
};
export function dealUnseenFirstPrompts(
  allPromptIds: string[],
  seenIds?: Iterable<string>,
  count?: number,
  seed?: number
): string[];
export function scoreRarityShare(share: number): { pts: number; depth: number; tier: string };
export function summarizeDiveBank(prompts: Array<{ prompt: string; answers: object[] }>): {
  totalPrompts: number;
  totalAnswers: number;
  avgAnswersPerPrompt: number;
};
