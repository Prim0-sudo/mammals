# Mammals, Insects and Plants: what a user can open, side by side (13 Dec 2026)

Read from source on disk on 13 Dec 2026, read-only. Repos as they stood: Mammals `e9ef3ca3`, Insects `10476c7`, Plants `478687c` (other sessions are still committing, so re-check anything old). Sources: each `src/core/*.js` view and menu, each `src/topics/*.js` data file, `index.html`, `assets/` file counts, and the shared literacy pack (`vendor/literacy/v2`, the same release in all three: `literacy.lock.json` is identical).

Legend: ✓ = has it, ✗ = does not, a name or number = what the app calls it or how many. "Same" means the same code and data shape; only theme content differs. Games are matched **by role** (see the Games table). Content counts (words, slides, questions) differ by subject and are not gaps unless noted.

Structure note: Mammals and Insects are the same code base (core files identical or near identical, diffs are theme names). **Plants is a separate older code base** that has been partly ported (its own `game-engine.js` 1,775 lines vs 1,988, no `shell-controls`, `progress`, `topic-games-kit` or `families` modules), so almost every Plants gap below is a missing feature, not a content difference.

---

## 1. Home / menu / landing

| Item | Mammals | Insects | Plants |
|---|---|---|---|
| App title | Mammal Discovery Club | Little Bug Club | Plants (Plants Discovery) |
| Landing (Explore button) | ✓ savanna scene, animal sprites, jeep, gold-to-green grass cycle driven by the clock | ✓ garden scene, flying bugs, fireflies, water glints; ✗ grass cycle | ✓ garden scene, atmosphere, butterfly/bee, drifting seeds; ✗ grass cycle |
| Explore opens two doors (Lessons / Library) | ✓ | ✓ | ✓ |
| Home banner: featured game | Otter Dive | Pollinator Flight | Garden Patrol |
| Home banner: "Start here" (intro deck, 1 click) | ✓ 14 slides | ✓ 15 slides | ✓ 15 slides |
| Home tiles | 9 | 9 | 9 |
| Tile 1 | Meet the Words | Meet the Words | Meet the Words |
| Tile 2 | Activities (folder of 6) | Activities (folder of 6) | Activities (folder of 6) |
| Tile 3 | Knowledge & Safety | Knowledge & Safety | Knowledge & Safety |
| Tile 4 | Media | Media | Media |
| Tile 5 (games folder) | Mammal Games (6) | Insect Games (6) | Plant Games (6) |
| Tile 6 | Phonics & Sight Words | Phonics & Sight Words | Phonics & Sight Words |
| Tile 7 | Word Play | Word Play | Word Play (page lives inside the Phonics view, opened from its own tile) |
| Tile 8 | Arts & Sheets | Arts & Sheets | Arts & Sheets |
| Tile 9 | More Topics (link to Ludimi) | More Topics | More Topics |
| "Continue" badge on a tile with a saved round | ✓ | ✓ | ✓ |
| Top bar: Home, Mute (M), Full screen (F), Settings | ✓ | ✓ | ✓ |
| Visible Pause button | ✗ (house rule) | ✗ | ✗ |
| Saved to the device | rounds, Continue pointers, no-repeat cycles, game bests, sight and Word Play week ticks, lesson ticks, Teacher selection, Picture Pick style, Arts prefs | same set (+ `insectGames` bests) | rounds, Continue, cycles, Media bookmarks, plant game bests, sight and Word Play ticks, lesson ticks; **✗ Teacher selection, ✗ Picture Pick style** |
| Voice | Kokoro af_heart, 3,570 clips | Kokoro af_heart, 2,789 clips | Kokoro af_heart, 1,987 clips (narration-manifest.json) |

## 2. Activities (the folder of six, plus Meet the Words and Knowledge)

| Item | Mammals | Insects | Plants |
|---|---|---|---|
| Meet the Words: Listen, picture zoom | ✓ | ✓ | ✓ |
| Meet the Words: body-part arrows | ✓ 31 words | ✓ 28 words | ✓ but only 7 words (`part-pointers.js`) |
| Meet the Words: group picker | ✓ 10 groups | ✓ 10 groups | ✓ 10 groups |
| Meet the Words: **family picker** (group, then family cards) | ✓ 31 families, sectioned columns | ✓ 17 families, one plain grid | **✗** (no family layer at all) |
| Words (not counting group overview cards) | 374 | 284 | 205 |
| Sort It | ✓ 5 rules: Mammal or not / Land or water / Home or food / Body part or movement / Which family? | ✓ 5 rules: Insect or not / Six or eight legs / Home or food / Body or movement / Which family? | ✓ **4** rules: Food roots or stems / Parts and needs / Kitchen / Tools and places |
| Sort It painted rule icons (`sort-icons.js`) | ✓ 8 | ✓ 8 | ✗ (uses word pictures) |
| Detective (mosaic, pixel, silhouette; 30/45/60 s) | ✓ | ✓ | ✓ |
| Which One Is It? (10/20/30/60 words) | ✓ | ✓ | ✓ |
| Spelling skin | Homeward Trail (rabbit) | The Last Leaf | Dandelion Drift |
| Flip the Tiles: Mixed words or Pick a group, min 10 words, sizes 10/20/30 | ✓ (families toggle, top-up) | ✓ | ✓ (Pick a group by group only, not family) |
| Picture Pick (reel or container) | Field Basket | Bug Jar | Seed Packet |
| Knowledge & Safety: All / Staying Safe / group cards | ✓ | ✓ | ✓ |
| Knowledge questions | 134 (13 safety-flagged) | 134 (13) | 164 (15 safety ids) |
| Knowledge teaching scenes (own picture) | 14 + Staying Safe cover (15 files) | 16 (15 files) | 17 (18 files) |
| Hide question picture / Hide answer pictures | ✓ / ✓ | ✓ / ✓ | ✓ / ✓ |
| Round results, Next session, Choose another game | ✓ | ✓ | ✓ |

## 3. Games (matched by role)

All three have six games. Mammals splits them 3 education + 3 arcade, Insects 4 + 2, Plants 3 learn + 3 arcade-style (one is the Home banner game).

| Role / mechanic | Mammals | Insects | Plants |
|---|---|---|---|
| Home banner arcade game | Otter Dive (dive for fish, surface for air) | Pollinator Flight (bee flower to flower) | Garden Patrol (walk the garden, shoo birds) |
| Arcade: run and dodge | Burrow Dash (rabbit, eagle, fox) | Dragonfly Dash (catch midges) | Root Run (grow a root past stones) |
| Arcade: find by sense / timing | Bat Night Hunt (echo to moths) | (Pollinator Flight covers the second arcade role) | Bee Pollinator |
| Education: classify "is it one?" | Mammal Check-up (vet stamps) | Log Lift Safari (who lives under the log) | Plant Parts (label parts and jobs, hear a job and find the part) |
| Education: build or care | (none) | Build-a-Bug Lab (assemble from body parts) | Grow a Garden (water, sun, weather, visitors) |
| Education: homes | Home Before Dark (path switches) | Home Before Dark (same name) | **✗ no equivalent** |
| Education: parent and young / life stage | Nursery Round-up (baby to mother) | Who Will I Be? (baby bug to adult) | Seed Spreaders (match seed to way it travels), closest role only |
| Easy / Medium / Hard, 1 to 3 stars, best saved on device | ✓ | ✓ | ✓ (Garden Patrol picks its level on its start card) |
| "How to play" rules popout on each game's level page | ✓ (`*-rules.js`) | ✓ (`insect-games-rules.js`) | **✗** |
| Education / Arcade label on the game screen | ✓ | ✗ (kind is in the data, label left blank) | ✗ |
| Painted card in the games folder | ✓ | ✓ | ✓ |
| Games reachable from lesson steps | 15 steps | 14 steps | 24 steps |

## 4. Phonics & Sight Words (shared literacy pack, v2)

| Item | Mammals | Insects | Plants |
|---|---|---|---|
| Hub tiles (7): Alphabet names & sounds, Short vowels (CVC), Consonant blends, Sound families, Sound & Blend, Listen & Read, Weekly sight words | ✓ | ✓ | ✓ |
| Alphabet cards | 26 letter pictures | 26 | 26 |
| Blend cards / Sound-family cards | 37 / 49 | 37 / 48 | 37 / 49 |
| Short vowel (CVC) words | 11 | 12 | 5 plus 12 phonics-only (17) |
| Hand-written sound plans (words) | 436 | 333 | 159 |
| Listen & Read sentences | 19 | 16 | 12 |
| Listen & Read: types (Read together, Say together, Talk together, Read, draw & talk) | ✓ 4 types | ✓ 3 types (no "Read, draw & talk") | ✗ (one kind, plus a "draw" prompt) |
| Listen & Read: Hear the sentence, Stop, word highlight | ✓ | ✓ | ✓ (buttons named Hear / Replay / Stop) |
| Listen & Read: **Reading speed slider (0.6 to 1.2)** | ✓ | ✓ | **✗** |
| Listen & Read: **"Talk about it" teacher note** | ✓ | ✓ | **✗** |
| Pronunciation note | ✓ 31 notes | ✓ 18 | ✓ 11 |
| Weekly sight words (36 weeks, 4 to 15 words + 1 family a week, ticks) | ✓ | ✓ | ✓ |
| Sight-word family pictures (`sight-word-pictures.js`) | 96 | 96 | **11** (rest fall back to the pack's plain pictures) |
| Sound mats (A4, A4-landscape 2 per page) | 4 | 4 | 4 |

## 5. Word Play (shared pack)

| Item | Mammals | Insects | Plants |
|---|---|---|---|
| Own Home tile | ✓ | ✓ | ✓ |
| Sections: Opposites, Similar words, Two meanings, Doing words | ✓ | ✓ | ✓ |
| Weekly plan with ticks and full lists | ✓ | ✓ | ✓ |
| Printable Word Play sheets | ✓ | ✓ | ✓ |

## 6. Arts & Sheets

| Item | Mammals | Insects | Plants |
|---|---|---|---|
| Three cards: Worksheets / Draw, Trace & Colour / Crafts | ✓ | ✓ | ✓ |
| Worksheets list, whole packs first, Open and Download | ✓ | ✓ | ✓ |
| Worksheets (single, each A4 + A5) | 8: Label the mammal, Match the words, Trace the words, Mothers and babies, Animal homes, Mammal or not?, Make a fox mask, Draw your own mammal | 8: Label the insect, Count the legs, Match the words, Trace the words, Butterfly life cycle, Insect or not?, Make a ladybug mask, Draw your own insect | 8: Label the plant, Plant life cycle, What does a plant need?, Match the words, Trace the words, Fruit or vegetable?, Make a sunflower mask, Draw your own plant |
| Whole packs: worksheets, tracing (Easy/Medium/Hard), colour by number, sight-word take-home sheets, Word Play sheets | ✓ | ✓ | ✓ |
| Draw, Trace & Colour tabs: Trace, Draw my own, Colour, Pixels | ✓ | ✓ | ✓ |
| Outlines to trace | 30 (10 per level) | 30 | 30 |
| Hand-set named step plans for every outline (`draw-trace-plans.js`) | ✓ 30 | 27 (3 outlines without one) | **✗ none** |
| Pen draws in the owner's recorded order (whole shapes first, then open lines, anticlockwise loops; 25 Nov engine, `line-art.js` 847 lines) | ✓ | **✗** (older engine, 592 lines) | **✗** (older engine, 381 lines) |
| Pen speed, pen look, step by step, path look, timing options | ✓ | ✓ | ✓ |
| Colour wheel popout | ✓ | ✓ | ✓ |
| Pixels (colour by number) pictures | 6 | 6 | 6 |
| Crafts with step paintings | 6 | 6 | 6 |
| Craft names | Paper-plate lion, Tube rabbit, Paper-plate hedgehog, Kangaroo pouch, Paper whale, Sock elephant | Paper-plate ladybug, Egg-box caterpillar, Fold-print butterfly, Pipe-cleaner spider, Bug hotel, Pebble minibeasts | Leaf rubbing, Bean in a jar, Seed mosaic, Paper-plate sunflower, Pressed flowers, Potato print |
| Save picture | ✓ | ✓ | ✓ |

## 7. Media

Tabs in all three: Flashcards, Books, Videos, Songs, Presentation.

| Item | Mammals | Insects | Plants |
|---|---|---|---|
| Flashcard packs (11 scopes x 4 layouts: A4 x1, x2, x4, A4 landscape x8) | 44 PDFs | 44 | 44 |
| Sound mats | 4 (A4 + A5) | 4 | 4 |
| Presentation decks | 4 decks | 4 decks | 4 decks |
| Deck: Start here | 14 slides | 15 | 15 |
| Deck: whole topic | 147 slides | 130 | 93 |
| Deck: look-alike 1 | Dolphin or shark? (12) | Ant or spider? (12) | Fruit or vegetable? (12) |
| Deck: look-alike 2 | Bat or bird? (12) | Bee or wasp? (12) | Mushroom or plant? (12) |
| Deck player: Previous/Next, Jump to, Full screen, Teacher notes | ✓ | ✓ | ✓ |
| Storybook videos | 13 | 13 | 13 |
| Narrated lesson videos | 13 | 14 | 15 |
| Videos tab: one big player, list beside, Play all | ✓ | ✓ | ✓ |
| Storybooks / Books tab | ✗ "coming soon" (0) | ✗ "coming soon" (0) | ✓ **3 books**: A Bean's Journey, Look Before You Water, Seeds on the Move (page by page, Hear page, "Look below the soil" close-ups) |
| Songs tab | ✗ "coming soon" (0) | ✗ "coming soon" (0) | ✗ "coming soon" (0) |
| Printables: tracing sheets (Easy/Medium/Hard, A4 + A5) | 3 packs | 3 | 3 |
| Printables: all PDFs under `assets/printables` | 173 | 173 | 173 |
| of which lesson plans (20 + all-in-one) | 21 | 21 | 21 |
| of which sight-word take-home sheets | 75 | 75 | 75 |
| of which sound mats | 7 | 7 | 7 |
| of which worksheets | 20 | 20 | 20 |
| Unused video files left in `assets/media` | ✗ | 9 retired (36 mp4 vs 27 used) | ✗ |

## 8. Lessons (Explore, Lessons door)

| Item | Mammals | Insects | Plants |
|---|---|---|---|
| Planned lessons (4 weeks x 5 days) | 20 | 20 | 20 |
| Steps in total | 236 | 240 | 236 |
| Week tabs, day tiles with key-word pictures, one big picture on short tiles | ✓ | ✓ | ✓ |
| Lesson page (Script run sheet, Big question, Got it if, Look for, Swap) | ✓ | ✓ | ✓ |
| Step bar (Back to lesson, Next step), per-step Teacher scope | ✓ | ✓ | ✓ |
| Downloadable lesson plan PDF + all-20 PDF | ✓ | ✓ | ✓ |
| Lesson "Extras" | 84 | 87 | 80 |
| No repeated card picture in a week, look-alikes count as one, no white-box pictures (13 Dec) | ✓ | ✓ (already ported) | ✓ (already ported) |
| Step routes that open | songs (80), activities, media, slide decks (65), videos (39), words, games (15), phonics (27), word play (14), knowledge (26), arts (7) | same kinds; decks 75, videos 39, games 14 | same kinds plus **books (3)**; decks 66, videos 31, games 24; no family routes; phonics routes only by week |
| Songs: all 80 song steps open Media > Songs (12 song ids) | opens a "coming soon" page | same | same |
| Topic lessons in Teacher (Lesson filter) | 6 | 6 | 6 |
| Collections in Teacher | Pets, On the farm, Sea mammals, Wild mammals of the world, Lookalikes, Staying safe | Pollinators, Pond life, Under logs and stones, Butterfly life cycle, Lookalikes, Staying safe | Bean investigation, Food from plants, Garden tools & care, Nature walk, Flowers & seeds, Fruit or vegetable? |

## 9. Settings / Teacher

| Item | Mammals | Insects | Plants |
|---|---|---|---|
| Settings dialog tiles: Teacher, Full screen, All games (embedded only), Reload game (embedded only) | ✓ | ✓ | ✓ |
| Teacher: Level, Lesson, Collection selectors with word counts, Reset | ✓ | ✓ | ✓ |
| Teacher: selection kept on this device | ✓ | ✓ | **✗** (reset on reload) |
| Teacher: Draw & Trace options (pen look, steps, path look, speed, timing) | ✓ | ✓ | ✓ |
| Teacher: button wording | "Got it" / "Apply" | "Got it" / "Apply" | "Apply selection" / "Apply" / "Done" |
| Picture Pick style switch (reel / container) kept on device | ✓ | ✓ | ✗ |
| Game unavailable message when Teacher selection leaves no words | scope-empty screen with Change / Clear | same | ✓ (`activity-availability.js`, disables Plant Games with a reason) |

---

## Gaps

Each item below was checked by grepping the other repo, not just by comparing names.

### Plants lacks what Mammals has
1. **"How to play" rules popout** on the games' level pages: no match in any Plants game file (only the Draw & Trace tab has a "How to play" label). Mammals `topic-games-rules.js` + six `*-rules.js`; Insects `insect-games-rules.js`.
2. **Family layer**: `game-engine.js` has zero "famil" hits. No family picker for Meet the Words, Which One Is It?, Spelling, Sort It or Flip, no `families.js`, no "Which family?" Sort It rule (Plants has 4 rules, others 5), no `closeFamilies` fairness list.
3. **Listen & Read**: no Reading speed slider, no "Talk about it" teacher note, no Say together / Talk together / Read, draw & talk types. 12 sentences against 19 and 16.
4. **Teacher selection and Picture Pick style are not saved** (`device-progress.js` writes no scope or style; Mammals and Insects write `prefs.scope` and `prefs.pickStyle`).
5. **Draw & Trace pen engine**: no hand-set step plans (`draw-trace-plans.js`) and the older `line-art.js` (381 lines) without the 25 Nov owner-drawing-order pen (Mammals 847 lines).
6. **Weekly sight-word family pictures**: 11 entries against 96 (the rest show the pack's plain picture).
7. **Body-part arrows**: 7 words against 31 (Mammals) and 28 (Insects). Content gap.
8. **No "Home Before Dark"-type homes game.** Plants has six games but none about where a plant lives (closest role: Places and seasons content only).
9. **Sort It painted rule icons** (`sort-icons.js`): none.
10. **Game kind label** (Education / Arcade) on the game screen: none.
11. **Hand-written sound plans** 159 against 436 and 333, **pronunciation notes** 11 against 31 and 18 (scales with word count).
12. Landing **gold-to-green grass cycle**: not present (Mammals only; Insects lacks it too).

### Insects lacks what Mammals has
1. **Draw & Trace pen engine** from 25 Nov (owner's recorded drawing order, whole shapes first): `line-art.js` 592 lines, no "faces / half-edge / anticlockwise" code; and **3 of 30 outlines have no hand-set step plan** (slug, honeycomb bees, ant nest).
2. **Landing grass shade cycle** (clock-driven gold to green in `layered-scene.js`, 151 vs 113 lines).
3. **Sectioned family picker** (three balanced columns with section headings, "fits on one screen", 13 Dec). Insects shows a plain grid; with 17 families it may not need sections, but the Flip top-up also differs (Mammals uses a steady hashed order, Insects random).
4. **Game kind label** (Education / Arcade) on the game screen.
5. **Listen & Read type "Read, draw & talk"** (5 of Mammals' 19 sentences; Insects has 3 types).
6. **Silhouette fallback** in Detective ("coming soon" when a pool has no cut-outs): Insects has no fallback, but all its groups have outlines, so no visible gap.
7. Housekeeping: 9 retired video files still in `assets/media` (the manifest no longer uses them).

### Notable things the others have that Mammals lacks
1. **Books**: Plants has 3 picture books with page-by-page reading, Hear page and "Look below the soil" cut-away close-ups. Mammals and Insects show "coming soon".
2. **Book step route** in lessons (3 steps in Plants).
3. **Narrated lesson videos**: Plants 15 and Insects 14 against Mammals' 13.
4. **More Knowledge questions**: Plants 164 against 134 (Mammals and Insects).
5. **More Knowledge teaching scenes**: Plants 17, Insects 16, Mammals 14.
6. **Insects has four education games** (Safari, Lab, Home Before Dark, Who Will I Be?) and a build-a-creature game ("Build-a-Bug Lab") with no Mammals counterpart.
7. **Plants "Choose a plant" step** in Grow a Garden and a "game unavailable with reason" check tied to the Teacher selection.
8. **Landing atmosphere extras**: Insects fireflies and water glints; Plants drifting seeds.

### Common to all three (no one has it)
- **Songs**: Media > Songs is "coming soon" in all three, yet 80 lesson steps (12 song ids: hello 1 to 3, goodbye 1 to 3, theme 1 to 6) open it in each app.
- **Books** in Mammals and Insects (see above).

### How this was checked
Home tiles and modes from `topic.menu` / `topic.modes` (Mammals, Insects) and `menuFolders` + `renderMenu` (Plants). Counts by importing each topic module in Node. Media decks, videos and books from `media-view.js`, `presentation.js`, `intro-presentation.js`, `story-videos.js`, `books.js`. PDFs by listing `assets/printables`. Gap claims confirmed by grepping the other repo's `src/` for the feature string or module name (for example "How to play", "famil", "Reading speed", "Talk about it", `prefs.scope`, `draw-trace-plans`, "faces").
