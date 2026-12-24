# CrowdGuess Consensus Scorer, Two-Pass Fuzzy Normalizer & Mind-Meld Sync (`v2.0.0`)

> **[🌐 GitHub Pages Interactive Sandbox](https://sunrain113.github.io/rarity-trivia-scorer-js/)** · **[📦 JSR Package](https://jsr.io/@sunrain113/rarity-trivia-scorer-js)** · **[🎈 Play CrowdGuess (Most Common Answer Game)](https://minigamedaily.com/)** · **[🧠 2-Player Mind Meld Game](https://minigamedaily.com/mind-meld-game)** · **[📋 64 Survey Questions & Points](https://minigamedaily.com/survey-questions)** <!-- TIER2_TOP_BAR -->

Technical documentation and API specification for `rarity-trivia-scorer-js` (`v2.0.0`), the zero-dependency vanilla JavaScript fuzzy answer matcher, `2×` Confidence Bet consensus scorer (`0m–6,000m`), and asynchronous 2-player Mind-Meld Brain Sync engine powering **[MiniGameDaily](https://minigamedaily.com/)**.

## 1. Scoring Table (`0m` to `6,000m` Sky Ascent)

| Crowd Rank | Standard Score | With `2×` Confidence Bet | Balloon Ascent |
| :--- | :--- | :--- | :--- |
| **Rank #1 (Bullseye)** | `100 pts` | **`200 pts` (Bet Won)** | `+1,000m` (`+2,000m` w/ `2×`) |
| **Rank #2 (Mainstream)** | `75 pts` | `0 pts` (Bet Busted) | `+750m` (`0m` w/ `2×`) |
| **Ranks #3–#4 (Popular)** | `45 pts` | `0 pts` (Bet Busted) | `+450m` (`0m` w/ `2×`) |
| **Ranks #5–#7 (Side Lane)** | `20 pts` | `0 pts` (Bet Busted) | `+200m` (`0m` w/ `2×`) |
| **Unranked / Timeout** | `0 pts` | `0 pts` | `0m` |

## 2. Two-Player Mind-Meld Brain Sync Formula

On **[Mind Meld Game Online](https://minigamedaily.com/mind-meld-game)**, players answer 5 prompts from the 1,004-prompt library and share a zero-login `?m=` link. Each shared prompt scores independently:

- **`100%` Exact Mind Meld:** Both players resolve to the same canonical entry (via exact, alias, or length-guarded Levenshtein match) OR type the exact same normalized off-board phrase.
- **`40%` Shared Crowd Board:** Players choose two different answers that both appear on the ranked crowd benchmark board.
- **`0%` Divergence:** At least one answer misses the board without matching the partner's text.

## 3. Live Web Implementations & Open Benchmark Reference

- **[CrowdGuess — Daily & 1,004-Prompt Endless Most Common Answer Game](https://minigamedaily.com/)**
- **[Mind Meld Game Online — 2-Player Asynchronous Brain Sync Challenge](https://minigamedaily.com/mind-meld-game)**
- **[64 Original Survey Questions With Most Common Answers & Points](https://minigamedaily.com/survey-questions)**
- **[About MiniGameDaily & Methodology](https://minigamedaily.com/about)**

<!-- TIER2_MIRRORS_START -->
## Interactive Mirrors & Package Registries

- **GitHub Source Repository (MIT):** [github.com/sunrain113/rarity-trivia-scorer-js](https://github.com/sunrain113/rarity-trivia-scorer-js)
- **GitHub Pages Interactive Sandbox:** [sunrain113.github.io/rarity-trivia-scorer-js/](https://sunrain113.github.io/rarity-trivia-scorer-js/)
- **JSR Package Registry:** [jsr.io/@sunrain113/rarity-trivia-scorer-js](https://jsr.io/@sunrain113/rarity-trivia-scorer-js)
- **Black Duck Open Hub:** [openhub.net/p/rarity-trivia-scorer-js](https://openhub.net/p/rarity-trivia-scorer-js)
<!-- TIER2_MIRRORS_END -->

## Permanent Archive

- **Internet Archive Permanent Mirror (MIT Source Archive):** [archive.org/details/rarity-trivia-scorer-js-v2.0.0](https://archive.org/details/rarity-trivia-scorer-js-v2.0.0)
