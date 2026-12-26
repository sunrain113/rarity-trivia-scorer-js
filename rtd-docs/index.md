# CrowdGuess Consensus Scorer, Two-Pass Fuzzy Normalizer & Mind-Meld Sync (`v2.0.0`)

> **[📘 Read the Docs](https://rarity-trivia-scorer-js.readthedocs.io/en/latest/)** · **[🏛️ Zenodo DOI `10.5281/zenodo.25450563`](https://zenodo.org/records/25450563)** · **[🗄️ Internet Archive](https://archive.org/details/rarity-trivia-scorer-js-v2.0.0)** · **[📑 Figshare DOI `10.6084/m9.figshare.35464150`](https://figshare.com/articles/code/rarity-trivia-scorer-js_v2_0_0_Zero-Dependency_Consensus_Survey_Scorer_Fuzzy_Normalizer_Mind_Meld_Sync/35464150)** · **[📦 JSR Package](https://jsr.io/@sunrain113/rarity-trivia-scorer-js)** · **[🤗 Hugging Face Space](https://huggingface.co/spaces/jacksong113/crowdguess-survey-mind-meld-sandbox)** · **[🦊 GitLab Mirror](https://gitlab.com/szengning/rarity-trivia-scorer-js)** · **[🏔️ Codeberg Pages](https://jacksong.codeberg.page/rarity-trivia-scorer-js/)** · **[🌐 GitHub Pages Sandbox](https://sunrain113.github.io/rarity-trivia-scorer-js/)** · **[🎈 Play CrowdGuess](https://minigamedaily.com/)** · **[🧠 Mind Meld](https://minigamedaily.com/mind-meld-game)** · **[📋 64 Survey Questions](https://minigamedaily.com/survey-questions)** <!-- TIER2_TOP_BAR -->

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
## Documentation, Permanent DOI & Interactive Mirrors

- **Technical Documentation (Read the Docs):** [rarity-trivia-scorer-js.readthedocs.io/en/latest/](https://rarity-trivia-scorer-js.readthedocs.io/en/latest/)
- **Citable Software Archive (CERN Zenodo):** [Record `25450563` — DOI `10.5281/zenodo.25450563`](https://zenodo.org/records/25450563)
- **Internet Archive Release Snapshot (2.0.0):** [archive.org/details/rarity-trivia-scorer-js-v2.0.0](https://archive.org/details/rarity-trivia-scorer-js-v2.0.0)
- **Citable Code Archive (Figshare):** [Record `35464150` — DOI `10.6084/m9.figshare.35464150`](https://figshare.com/articles/code/rarity-trivia-scorer-js_v2_0_0_Zero-Dependency_Consensus_Survey_Scorer_Fuzzy_Normalizer_Mind_Meld_Sync/35464150)
- **JSR Registry (`@sunrain113/rarity-trivia-scorer-js`):** [jsr.io/@sunrain113/rarity-trivia-scorer-js](https://jsr.io/@sunrain113/rarity-trivia-scorer-js)
- **Hugging Face Static Space (CrowdGuess & Mind-Meld Sandbox):** [huggingface.co/spaces/jacksong113/crowdguess-survey-mind-meld-sandbox](https://huggingface.co/spaces/jacksong113/crowdguess-survey-mind-meld-sandbox) ([Direct Static App](https://jacksong113-crowdguess-survey-mind-meld-sandbox.static.hf.space/index.html))
- **GitHub Pages Interactive Sandbox:** [sunrain113.github.io/rarity-trivia-scorer-js/](https://sunrain113.github.io/rarity-trivia-scorer-js/)
- **Git Mirrors & Codeberg Pages:** [Codeberg Repository](https://codeberg.org/jacksong/rarity-trivia-scorer-js) · [Codeberg Pages Static Sandbox](https://jacksong.codeberg.page/rarity-trivia-scorer-js/) · [GitLab Public Mirror](https://gitlab.com/szengning/rarity-trivia-scorer-js)
- **Open-Source Index & Micro-Demos:** [Black Duck Open Hub](https://openhub.net/p/rarity-trivia-scorer-js) · [GitHub Gist](https://gist.github.com/sunrain113/fe1015083d58377617ed8f95a06dc76b) · [CodePen](https://codepen.io/Jack-Song/pen/RNVmrgd)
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

## Permanent Archive

- **Internet Archive Permanent Mirror (MIT Source Archive):** [archive.org/details/rarity-trivia-scorer-js-v2.0.0](https://archive.org/details/rarity-trivia-scorer-js-v2.0.0)
