# CrowdGuess Consensus Scorer, Two-Pass Fuzzy Normalizer & Mind-Meld Sync (`rarity-trivia-scorer-js` v2.0)

> **[🌐 GitHub Pages Interactive Sandbox](https://sunrain113.github.io/rarity-trivia-scorer-js/)** · **[📦 JSR Package](https://jsr.io/@sunrain113/rarity-trivia-scorer-js)** · **[🎈 Play CrowdGuess (Most Common Answer Game)](https://minigamedaily.com/)** · **[🧠 2-Player Mind Meld Game](https://minigamedaily.com/mind-meld-game)** · **[📋 64 Survey Questions & Points](https://minigamedaily.com/survey-questions)** <!-- TIER2_TOP_BAR -->

Zero-dependency vanilla JavaScript (`ESM`, Node 18+ & modern browsers) scoring and fuzzy-matching micro-library extracted from **[CrowdGuess by MiniGameDaily](https://minigamedaily.com/)** — a free browser **most common answer game** spanning **1,004 original survey prompts** across 8 categories (**Everyday Life**, **Internet & Tech**, **Animals & Nature**, **Food**, **Movies**, **Music**, **Sports**, and **Geography**).

*Originality disclosure: All CrowdGuess survey prompts and ranked Top-5 benchmark shares are authored independently for MiniGameDaily and are not affiliated with or copied from any television game show.*

## Core Capabilities (`v2.0.0`)

1. **Two-Pass Diacritic & Typo-Safe Answer Matcher (`normalizeAnswer`, `matchAnswer`)**
   - **Pass 1 (Zero False Positives):** Folds accents (`Crème Brûlée` -> `creme brulee`), strips leading articles (`the`, `a`, `an`) and punctuation, applies safe singularization (`blueberries` -> `blueberry`, while keeping `glass` intact), and resolves curated synonyms/aliases (`mozzarella` -> `Extra Cheese`).
   - **Pass 2 (Length-Guarded Levenshtein):** Recovers 1-character typos on 5–8 char inputs (`Peperoni` -> `Pepperoni`) and up to 2-character typos on `>= 9` char inputs while forcing `maxDist = 0` on `<= 4` char tokens so `cars` never false-matches `Mars`.
2. **`0m` to `6,000m` Sky Ascent & `2×` Confidence Bet Math (`scoreCrowdGuessPrompt`, `computeHumanityIndex`)**
   - Every point lifts the expedition balloon `+10m` (from `0m Alpine Dawn Valley` up to `6,000m Total Solar Eclipse`).
   - Standard ranks award `#1 = 100 pts (+1,000m)`, `#2 = 75 pts (+750m)`, `#3–#4 = 45 pts (+450m)`, `#5–#7 = 20 pts (+200m)`.
   - Arming the once-per-run **`2× Confidence Bet`** doubles a Rank `#1` Bullseye to **`200 pts (+2,000m)`** (enabling `600 pt / 6,000m` runs), while Rank `#2` or lower busts to `0 pts`—without distorting the independent `0–100%` **Humanity Index** (`Pure Hive Mind` down to `Certified Alien`).
3. **Asynchronous 2-Player Mind-Meld Brain Sync (`computeMindMeldBrainSync`)**
   - Powers zero-login `?m=` 5-prompt friend duels on the **[Mind Meld Game Online](https://minigamedaily.com/mind-meld-game)** page:
   - `100%` sync when both players resolve to the same canonical answer (or type the exact same off-board answer), `40%` sync when both land on different ranked answers on the crowd board, and `0%` on off-board divergence.
4. **Unseen-First Mulberry32 Prompt Dealing (`dealUnseenFirstPrompts`)**
   - Guarantees zero repeats across 1,004 Endless prompts locally before any played prompt ID is recycled.

## Quick Start

```javascript
import {
  matchAnswer,
  scoreCrowdGuessPrompt,
  computeHumanityIndex,
  computeMindMeldBrainSync,
} from "./index.js";

const PIZZA_BANK = [
  { a: "Pepperoni", aliases: ["pepperoni slices"], rank: 1, sharePct: 44 },
  { a: "Mushroom", aliases: ["mushrooms"], rank: 2, sharePct: 19 },
  { a: "Extra Cheese", aliases: ["cheese", "mozzarella"], rank: 3, sharePct: 16 },
];

// 1. Typo-forgiving lookup under a 20-second countdown
const hit = matchAnswer("Peperoni!", PIZZA_BANK);
console.log(hit.entry.a, hit.entry.rank); // => "Pepperoni", 1

// 2. 2x Confidence Bet scoring (+2,000m on #1, 0m bust on #2+)
console.log(scoreCrowdGuessPrompt({ rank: hit.entry.rank, armed2xBet: true }));
// => { pts: 200, meters: 2000, label: '2x Bullseye', betOutcome: 'won' }

// 3. 5-prompt Humanity Index & 2-player Mind-Meld Brain Sync %
console.log(computeHumanityIndex([1, 1, 2, 1, 1]));
// => { humanityPct: 95, verdict: 'Pure Hive Mind' }

console.log(
  computeMindMeldBrainSync(["Peperoni", "Mushrooms"], ["Pepperoni", "Mozzarella"], [PIZZA_BANK, PIZZA_BANK])
);
// => { syncPct: 70, exactMatches: 1, boardOverlaps: 1, ... }
```

## Run Tests

```bash
node --test test.js
```

## Live Production Applications & Benchmarks

- **[CrowdGuess: Most Common Answer Game](https://minigamedaily.com/)** — Shared `00:00 UTC` 5-prompt Daily Survey + 1,004-prompt unseen-first Endless mode across 8 categories.
- **[Mind Meld Game Online (2-Player Brain Sync)](https://minigamedaily.com/mind-meld-game)** — Asynchronous zero-login `?m=` 5-prompt friend challenges with side-by-side Brain Sync % breakdowns.
- **[64 Survey Questions With Most Common Answers & Points](https://minigamedaily.com/survey-questions)** — Printable game-night host tables with ranked Top-5 answers and point percentages out of 100.

<!-- TIER2_MIRRORS_START -->
## Interactive Mirrors & Package Registries

- **Interactive Browser Sandbox (GitHub Pages):** [sunrain113.github.io/rarity-trivia-scorer-js/](https://sunrain113.github.io/rarity-trivia-scorer-js/)
- **JSR Package Registry (`@sunrain113/rarity-trivia-scorer-js`):** [jsr.io/@sunrain113/rarity-trivia-scorer-js](https://jsr.io/@sunrain113/rarity-trivia-scorer-js)
- **Open-Source Index (Black Duck Open Hub):** [openhub.net/p/rarity-trivia-scorer-js](https://openhub.net/p/rarity-trivia-scorer-js)
- **Runnable Single-File Micro-Demos:** [GitHub Gist](https://gist.github.com/sunrain113/fe1015083d58377617ed8f95a06dc76b) · [CodePen](https://codepen.io/Jack-Song/pen/RNVmrgd)
- **Indie Portfolio Hub:** [Linktree (`@jacksong113`)](https://linktr.ee/jacksong113)
- **Internet Archive Permanent Mirror (MIT Source Archive):** [archive.org/details/rarity-trivia-scorer-js-v2.0.0](https://archive.org/details/rarity-trivia-scorer-js-v2.0.0)
<!-- TIER2_MIRRORS_END -->

## License

MIT © 2026 Jack Song
