# rarity-trivia-scorer-js

Zero-dependency ES module for **rarity-tier trivia scoring**, **two-pass typo-tolerant answer normalization**, and **prompt-bank statistics** — extracted while building the free **[Krillion Unlimited practice mode](https://minigamedaily.com/krillion-unlimited)** on **[MiniGameDaily](https://minigamedaily.com/)**.

- **Interactive Browser Sandbox (Live):** [sunrain113.github.io/rarity-trivia-scorer-js](https://sunrain113.github.io/rarity-trivia-scorer-js/)
- **Runnable Mirrors & Playgrounds (Tier-2):** [GitHub Public Gist (MIT)](https://gist.github.com/sunrain113/fe1015083d58377617ed8f95a06dc76b) · [CodePen Interactive Demo](https://codepen.io/Jack-Song/pen/RNVmrgd) · [JSFiddle Interactive Demo](https://jsfiddle.net/hk07nvzj/)
- **Live Daily &amp; Unlimited Tools:** [Krillion Unlimited practice mode](https://minigamedaily.com/krillion-unlimited) · [Krillion Daily Dive answers archive](https://minigamedaily.com/krillion-answers) · [Today's Farflung Answers](https://minigamedaily.com/farflung-answers)

*(Independent engineering utility and dataset benchmark; not affiliated with `krillion.io` or `farflung.game`.)*

---

## Why Tiered Bucketing Instead of Naive `1 / count`?

In fast **25-second** reverse/rarity trivia games, scoring directly off raw `1 / count` makes small sample pools unstable—one rare spelling error or noisy hint swings scores dramatically. Mapping crowd share into 6 calibrated percentile tiers keeps scoring consistent and legible:

| Tier Label | Points | Ocean Depth | Share Threshold | Typical Player Behavior |
| :--- | ---: | ---: | :--- | :--- |
| **Plankton** | `10 pts` | `100 m` | `>= 14%` | First obvious household reflex (`Sun`, `Brazil`, `Mechanic`) |
| **Too Clever** | `15 pts` | `150 m` | `8% – 13.9%` | Correlated #2 pivot crowded by everyone dodging #1 |
| **Schooler** | `30 pts` | `300 m` | `4% – 7.9%` | Solid mid-pack valid answers |
| **Rare** | `60 pts` | `600 m` | `2% – 3.9%` | Low-frequency valid outer-shelf entries |
| **Deep Cut** | `80 pts` | `800 m` | `0.8% – 1.9%` | High-recall niche craft, taxonomy, or geographic picks |
| **One in a Krillion** | `100 pts` | `1,000 m` | `< 0.8%` | Unambiguously valid standout answers (`Zodiacal light`, `Saw doctor`) |

---

## Quick Start

Requires Node.js 18+ (zero external runtime dependencies).

```js
import {
  normalizeAnswer,
  matchAnswer,
  scoreRarityShare,
  summarizeDiveBank,
} from './index.js';

const bank = [
  { a: 'Sun', tier: 10 },
  { a: 'Aurora', tier: 'rare' },
  { a: 'Zodiacal light', tier: 100 },
];

// 1. Typo-forgiving lookup under a 25-second countdown
console.log(matchAnswer('the zodiacal lights!', bank));
// => { matched: true, matchType: 'exact', distance: 0, normalizedInput: 'zodiacal light', entry: { a: 'Zodiacal light', tier: 100 } }

// 2. Calibrated tier scoring
console.log(scoreRarityShare(0.004));
// => { pts: 100, depth: 1000, tier: 'One in a Krillion' }

// 3. Single-token normalization
console.log(normalizeAnswer('Crème Brûlée'));
// => 'creme brulee'
```

Run tests locally:

```bash
npm test
```

---

## Live 16-Dive Benchmark Dataset (`1,977` Verified Answers)

While auditing **16 daily dives (Dives #120–#135, Nov 12–Nov 27, 2026)** inside our **[Krillion endless mode](https://minigamedaily.com/krillion-unlimited)** deck (**112 prompts** across **1,977 verified tiered entries**, averaging **17.7 answers/prompt**), two strong empirical patterns emerged:

| Metric / Tier | Count | Share |
| :--- | ---: | ---: |
| Archived dives / prompts | `16` / `112` | `7` prompts per dive |
| Verified tiered answers | `1,977` | `17.7` avg/prompt (range `2–25`) |
| Prompts with explicit disqualifier clauses | `35 / 112` | **`31.3%`** |
| Common (`10 pts` / Plankton) | `587` | `29.7%` |
| Mid-pack (`30 pts` / Schooler) | `515` | `26.0%` |
| Rare & Deep Cut (`60 pts` / `85 pts` / `rare`) | `755` | `38.2%` (`537` rare + `168` at 85 pts + `50` at 60 pts) |
| Top gems (`100 pts`) | `120` | `6.1%` |

### Verified Prompt Takeaways (`Dive #120` & `Dive #124`)

- **Sky phenomena *(no living or manmade things)*:** Avoid `Sun`, `Moon`, `Rainbow` → 100-pt gem: **`Zodiacal light`**
- **Animal-derived materials *(excluding meat and dairy)*:** Avoid `Leather`, `Wool`, `Silk`, `Honey` → 100-pt gem: **`Ambergris`**
- **Country with the letter B in its name:** Crowd clusters on `Brazil`, `Belgium`, `Bahamas` → putting `B` in the second word scores **`Antigua and Barbuda`** (`100 pts`)
- **Job focused on repairing physical things:** Skip `Mechanic` and `Plumber` → historic craft roles **`Saw doctor`** (`100 pts`), `Luthier`, `Horologist`, `Millwright`

You can test the full 112-prompt bank in browser anytime via the **[Krillion unlimited guide](https://minigamedaily.com/krillion-unlimited)**, review verified daily solutions in the **[Krillion Daily Dive answers archive](https://minigamedaily.com/krillion-answers)** or **[Today's Farflung Answers](https://minigamedaily.com/farflung-answers)**, or try the live normalizer in our **[Interactive Browser Sandbox](https://sunrain113.github.io/rarity-trivia-scorer-js/)** on **[MiniGameDaily](https://minigamedaily.com/)**.

---

## API

- `normalizeAnswer(input: string): string` — lowercase, strip Unicode diacritics, remove leading articles (`a`, `an`, `the`), strip punctuation, and normalize common plurals.
- `levenshtein(a: string, b: string): number` — iterative DP edit distance.
- `matchAnswer(input: string, entries: Array<string | object>, options?: { maxEditDistance?: number, minFuzzyLength?: number })` — exact normalized lookup followed by bounded 1-edit tolerance for longer strings.
- `scoreRarityShare(share: number): { pts: number, depth: number, tier: string }` — maps frequency share `0..1` to depth/score tier.
- `summarizeDiveBank(prompts: Array<{ prompt: string, answers: Array<object> }>)` — aggregates total prompts, answer count, disqualifier frequency, and tier distribution.

## License

MIT
