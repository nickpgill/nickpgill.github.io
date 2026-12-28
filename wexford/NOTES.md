# Wexford Buddhafield treasure hunt — working notes

Not published: this file is listed under `exclude:` in `_config.yml`.
Last updated: 2026-12-28.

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
| 1 (`words.js`) | parts.mouths.velvet | **The Arc Cinema, Wexford** | p4 / p8 / p12 | Done. Task: three "third in a series" films showing Fri 1 January: picture-book date 1981 + 1965 hardcover pages 412 + Finnish studio's prior games 51 = answer **2444** |
| 2 (`words2.js`) | aware.dumbly.goodly | **Robert Brennan Memorial** | p8 / p12 / p4 | Done. Joke warm-up kept. Task: copy of the 1916 Proclamation on the floor; numbers 42 5 8 34 37 37 14 1 8 47 7 62 135 7 3 1 5 are letter positions in "In the name of God ... summons her children to her flag and strikes for her freedom" (letters only; spaces and commas ignored). The only K is 135, in "strikes"; L is 62, in "old". Answer **WEMISSDIMSALKATIE** |
| 3 (`words3.js`) | huddle.regards.diving | **Irish Mariners Memorial** | p12 / p4 / p8 | Done. Three numbers multiplied: letters in the surname of the M.V. Cymric's captain 7 × Patricks lost on the S.S. Irish Pine 2 × strings on the nearby Fleadh Cheoil harp statue 12 = answer **168** |
| 4 (`words4.js`) | voter.ships.scoreboard | **Wexford County Library** | p16 (all) | Game done: **4 games** (VOTER, SHIPS, SCORE, BOARD); p13/p14/p15 tell teams to join the last two into SCOREBOARD. `master4.js` now cycles `% WORDS.length`. Task done: find a human you know in the library, who gives the instructions. Answer **BEHERENOW** |
| 5 (`words5.js`) | imply.trance.forced | **Whites of Wexford** (finish) | p20 (all) | Words done. p20 now says "a beverage in Whites". **p19 meeting time is a placeholder "X:00pm": fill in once sorted.** |

Both location 1 (Arc) and location 3 (Mariners) are "get 3 numbers" tasks, so their intros depend on which one a team meets first:
- Team 1 (Arc first): Arc has no "another"; Mariners says "This is another time... 3 numbers"
- Teams 2 and 3 (Mariners first): Mariners says "This time you're going to need to get 3 numbers"; Arc says "This is another time... 3 numbers (but it's the last one!)"

Limerick kept as a warm-up (same wording for all teams); team 3's old "last team here, closes at 5pm" warning on p12 was dropped.

## Done so far

- Copied the hunt and swapped in the Buddhafield photos (one per page, no repeats)
- Title "Wexford Buddhafield Treasure!"; game renamed Buddhle; Steve Barnes references replaced with Buddhafield ones
- Game counters use their own browser keys (`wexfordCurrentGame…`), so they don't clash with the Steve Barnes hunt
- Colours follow the Wordle rule for repeated letters: greens first, then a letter is orange only while the answer still has unused copies of it (e.g. answer PARTS, guess SPITS: only the last S is green, the first S is grey). Same code in all 15 `master*.js`
- Game supports any word length (number of boxes taken from the word); narrow-phone CSS (≤440px: 40px boxes) so 7 letters (REGARDS) fit
- Committed 2026-12-28 ("Wexford hunt: Arc Cinema, Robert Brennan Memorial and library rounds"): Arc Cinema, Robert Brennan Memorial and library rounds, front page, titles. Push from own terminal.
- Speed (2026-12-28): photos resized to max 1200px (5.0 MB → 2.8 MB; wx13 was 1.8 MB); every page prefetches the next page's photo; game pages load a 3 KB `css/anim.css` instead of the 71 KB `animate.min.css` (still in the folder, unused), and the Google font no longer blocks the page
- Answer boxes: Enter now submits; typing is visible; capitals, spaces and punctuation are ignored; number answers open the number keypad; "Stuck? Message the WhatsApp group!" under each box
- Game rounds: "Game X of N" and "Your words so far" above the board; after the last game the button is "On to the next page" (with the join-the-last-two reminder in the 4-word round); revisiting a finished round offers "On to the next page" or "Play this round again". Popups have no Cancel or dictionary link and can't be closed by tapping outside. All 5 `master*.js` are generated from `master.js` (only the words file and storage key differ), so edit `master.js` and regenerate. Tested in headless Chrome, and 7-letter rows fit at 320px

## Still to do

1. ~~Arc Cinema task~~ (done)
2. Choose locations 2–5, their what3words, and tasks/answers
3. ~~Front-page team names/meeting points~~ (done: links now just read Team 1/2/3)
4. **Set the meet-up time on p19** (all teams): replace the placeholder "X:00pm".
5. ~~Page titles off by one~~ (done: p7, p11, p15, p19 now match the page they lead to)
6. Maybe swap some Wordle rounds for other puzzles (anagrams, riddles, ciphers, counting things for lat-long digits), and show a direct what3words/Google Maps link once solved to avoid typos
7. Before the day: test each route on a phone; clear the browser's site data on test phones so the game counters start from zero

## Practical notes

- Pushing: this machine has no saved GitHub login, so `git push` must be run in an ordinary terminal (username + personal access token). `git config --global credential.helper store` would save it.
- Local preview needs Jekyll (not installed): `sudo apt install ruby-full build-essential`, `gem install --user-install jekyll jekyll-feed minima webrick`, then `jekyll serve` → http://localhost:4000/wexford
- Disk space was very low on 2026-11-15 (it filled up once during testing)

## Clearing the game counters (site data)

Each phone remembers which Buddhle game it's on, stored in the browser for nickpgill.github.io. After testing, clear it or that phone starts mid-list on the day. Clearing resets every round to game 1.

- **iPhone (Safari):** Settings → Apps → Safari (older iOS: Settings → Safari) → Advanced → Website Data → search "nickpgill" → swipe left → Delete
- **Android (Chrome):** open the hunt page → tap the icon left of the address (padlock/"tune") → Site settings → Delete data (or Clear & reset)
- **Samsung Internet:** Settings → Sites and downloads → Manage website data → delete nickpgill.github.io
- **Firefox:** Settings → Delete browsing data
- **Easiest for testing:** use a private/incognito tab; closing all private tabs wipes it. But progress is lost if those tabs are closed mid-round.
- **On the day:** if a team's game starts on the wrong word, clearing site data on that phone resets it to game 1 (any round in progress must be replayed).
