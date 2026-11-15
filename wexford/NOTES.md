# Wexford Buddhafield treasure hunt — working notes

Not published: this file is listed under `exclude:` in `_config.yml`.
Last updated: 2026-11-15.

## What it is

A copy of the Steve Barnes 50th hunt (`stevebarnes50.md` + `team1/2/3/`), being adapted for Wexford.

- Start page: `wexford.md` → links to `/wexford/team1/p1`, `/wexford/team2/p1`, `/wexford/team3/p1`
- Team pages: `wexford/team1`, `wexford/team2`, `wexford/team3` (20 pages each)
- Photos: `wexford/wx0.jpg` (front page, from IMG-20231231-WA0000) and `wx1.jpg`–`wx20.jpg` (page pN shows wxN), from `/media/sf_SF/bf pics`

## How it works

Five rounds, each: intro page → game page (3 games of Buddhle, a Wordle clone) → "put the 3 words into what3words" → task at the location with a password box that unlocks the next round.

| Pages | Role |
|---|---|
| p1, p5, p9, p13, p17 | "Play 3 games of Buddhle" |
| p2, p6, p10, p14, p18 (.html) | The game |
| p3, p7, p11, p15, p19 | "Go to the what3words location" |
| p4, p8, p12, p16 | Task + password |
| p20 | Finish |

Word sets live in `js/words.js` … `words5.js` (one set per location, identical in all three team folders). Each team's game pages load different `master*.js` scripts, so teams visit locations 1–3 in different orders and can't follow each other:

- Team 1: 1 → 2 → 3 → 4 → 5
- Team 2: 3 → 1 → 2 → 4 → 5
- Team 3: 2 → 3 → 1 → 4 → 5

Locations 4 and 5 are shared by all teams.

## Location status

| Set | Words | Location | Task page (team1/team2/team3) | Status |
|---|---|---|---|---|
| 1 (`words.js`) | parts.mouths.velvet | **The Arc Cinema, Wexford** | p4 / p8 / p12 | Words done. **Task still London** (limerick + treasures gallery, answer 3454) |
| 2 (`words2.js`) | tulip.hours.model | London (stone dedication) | p8 / p12 / p4 | Not started. Answer LOVEDOG |
| 3 (`words3.js`) | lines.bonus.caves | London (find a human) | p12 / p4 / p8 | Not started. Answer IAMAMAN |
| 4 (`words4.js`) | areas.swung.forms | London (Funland) | p16 (all) | Not started. Answer BINOCULARSOXYGENTRACKER |
| 5 (`words5.js`) | chips.match.brand | London (the Harrison, finish) | p20 (all) | Not started |

Note: team3's location-1 page (p12) has an extra "you're the last team here, it closes at 5pm" warning; reword or remove it.

## Done so far

- Copied the hunt and swapped in the Buddhafield photos (one per page, no repeats)
- Title "Wexford Buddhafield Treasure!"; game renamed Buddhle; Steve Barnes references replaced with Buddhafield ones
- Game counters use their own browser keys (`wexfordCurrentGame…`), so they don't clash with the Steve Barnes hunt
- Game supports any word length (number of boxes taken from the word); narrow-phone CSS so 6 letters fit
- All committed and pushed (last commit 048e098)

## Still to do

1. Write the Arc Cinema task and its answer (location 1)
2. Choose locations 2–5, their what3words, and tasks/answers
3. Replace front-page team names/meeting points (still the London ones, including "Steve")
4. Remaining London wording, e.g. "the Harrison" on p20, "Funland" on p19
5. Page titles: p7/p11/p15/p19 say "Location N" one lower than they lead to (cosmetic)
6. Maybe swap some Wordle rounds for other puzzles (anagrams, riddles, ciphers, counting things for lat-long digits), and show a direct what3words/Google Maps link once solved to avoid typos
7. Before the day: test each route on a phone; clear the browser's site data on test phones so the game counters start from zero

## Practical notes

- Pushing: this machine has no saved GitHub login, so `git push` must be run in an ordinary terminal (username + personal access token). `git config --global credential.helper store` would save it.
- Local preview needs Jekyll (not installed): `sudo apt install ruby-full build-essential`, `gem install --user-install jekyll jekyll-feed minima webrick`, then `jekyll serve` → http://localhost:4000/wexford
- Disk space was very low on 2026-11-15 (it filled up once during testing)
