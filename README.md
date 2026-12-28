# CrowdGuess Consensus Scorer, Two-Pass Fuzzy Normalizer & Mind-Meld Sync (`rarity-trivia-scorer-js` v2.0)

> **[📘 Read the Docs](https://rarity-trivia-scorer-js.readthedocs.io/en/latest/)** · **[🏛️ Zenodo DOI `10.5281/zenodo.25450563`](https://zenodo.org/records/25450563)** · **[🗄️ Internet Archive](https://archive.org/details/rarity-trivia-scorer-js-v2.0.0)** · **[📑 Figshare DOI `10.6084/m9.figshare.35464150`](https://figshare.com/articles/code/rarity-trivia-scorer-js_v2_0_0_Zero-Dependency_Consensus_Survey_Scorer_Fuzzy_Normalizer_Mind_Meld_Sync/35464150)** · **[📦 JSR Package](https://jsr.io/@sunrain113/rarity-trivia-scorer-js)** · **[🤗 Hugging Face Space](https://huggingface.co/spaces/jacksong113/crowdguess-survey-mind-meld-sandbox)** · **[🦊 GitLab Mirror](https://gitlab.com/szengning/rarity-trivia-scorer-js)** · **[🏔️ Codeberg Pages](https://jacksong.codeberg.page/rarity-trivia-scorer-js/)** · **[🌐 GitHub Pages Sandbox](https://sunrain113.github.io/rarity-trivia-scorer-js/)** · **[🎈 Play CrowdGuess](https://minigamedaily.com/)** · **[🧠 Mind Meld](https://minigamedaily.com/mind-meld-game)** · **[📋 64 Survey Questions](https://minigamedaily.com/survey-questions)** <!-- TIER2_TOP_BAR -->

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
## Documentation, Permanent DOI & Interactive Mirrors

- **Technical Documentation (Read the Docs):** [rarity-trivia-scorer-js.readthedocs.io/en/latest/](https://rarity-trivia-scorer-js.readthedocs.io/en/latest/)
- **Citable Software Archive (CERN Zenodo):** [Record `25450563` — DOI `10.5281/zenodo.25450563`](https://zenodo.org/records/25450563)
- **Internet Archive Release Snapshot (2.0.0):** [archive.org/details/rarity-trivia-scorer-js-v2.0.0](https://archive.org/details/rarity-trivia-scorer-js-v2.0.0)
- **Citable Code Archive (Figshare):** [Record `35464150` — DOI `10.6084/m9.figshare.35464150`](https://figshare.com/articles/code/rarity-trivia-scorer-js_v2_0_0_Zero-Dependency_Consensus_Survey_Scorer_Fuzzy_Normalizer_Mind_Meld_Sync/35464150)
- **JSR Registry (`@sunrain113/rarity-trivia-scorer-js`):** [jsr.io/@sunrain113/rarity-trivia-scorer-js](https://jsr.io/@sunrain113/rarity-trivia-scorer-js)
- **Hugging Face Static Space (CrowdGuess & Mind-Meld Sandbox):** [huggingface.co/spaces/jacksong113/crowdguess-survey-mind-meld-sandbox](https://huggingface.co/spaces/jacksong113/crowdguess-survey-mind-meld-sandbox) ([Direct Static App](https://jacksong113-crowdguess-survey-mind-meld-sandbox.static.hf.space/index.html))
- **GitHub Pages Interactive Sandbox:** [sunrain113.github.io/rarity-trivia-scorer-js/](https://sunrain113.github.io/rarity-trivia-scorer-js/)
- **Git Mirrors & Codeberg Pages:** [Codeberg Repository](https://codeberg.org/jacksong/rarity-trivia-scorer-js) · [Codeberg Pages Static Sandbox](https://jacksong.codeberg.page/rarity-trivia-scorer-js/) · [GitLab Public Mirror](https://gitlab.com/szengning/rarity-trivia-scorer-js)
- **Open-Source Index & Micro-Demos:** [Black Duck Open Hub](https://openhub.net/p/rarity-trivia-scorer-js) · [GitHub Gist](https://gist.github.com/sunrain113/fe1015083d58377617ed8f95a06dc76b) · [CodePen](https://codepen.io/Jack-Song/pen/RNVmrgd) · [JSFiddle (CrowdGuess v2)](https://jsfiddle.net/jacksong113/vwroe157/)
- **Engineering Write-Ups & Community Showcases:** [DEV.to (Scaling 1,004 Survey Prompts)](https://dev.to/jack_song_638b02c614b3d97/scaling-a-1004-prompt-consensus-survey-game-in-vanilla-js-length-guarded-typo-matching-2x-37jg) · [Hashnode](https://minigamedaily.hashnode.dev/scaling-a-1004-prompt-consensus-survey-game-vanilla-js) · [Medium](https://medium.com/@szengning/scaling-a-1-004-prompt-consensus-survey-game-in-vanilla-js-length-guarded-typo-matching-2x-9eb9d1032f4e) · [Peerlist Scroll](https://peerlist.io/scroll/post/ACTHMQ69LPKKGN9N8FBRJARR9G6JMO) · [HTML5 Game Devs Forum](https://www.html5gamedevs.com/topic/78541-crowdguess-v20-%E2%80%94-1004-prompt-consensus-survey-game-async-2-player-mind-meld-vanilla-js/) · [itch.io (CrowdGuess)](https://sunrain113.itch.io/crowdguess)
- **Project Hubs:** [about.me](https://about.me/jacksong113) · [Carrd Portfolio](https://jacksong113.carrd.co/) · [Beacons Hub](https://beacons.ai/jacksong113) · [Linktree](https://linktr.ee/jacksong113)

*Originality disclosure: All 1,004 CrowdGuess prompts and 64 ranked Top-5 benchmarks are 100% original to MiniGameDaily and unaffiliated with any television game show.*

### Citation (BibTeX)

``bibtex
@software{song_2026_rarity_trivia_scorer_js,
  author       = {Song, Jack},
  title        = {CrowdGuess Consensus Scorer, Fuzzy Normalizer & Mind-Meld Sync (Vanilla JS)},
  year         = 2026,
  publisher    = {Zenodo},
  version      = {v2.0.0},
  doi          = {10.5281/zenodo.25450563},
  url          = {https://zenodo.org/records/25450563}
}
``
<!-- TIER2_MIRRORS_END -->

## License

MIT © 2026 Jack Song
