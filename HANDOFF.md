# Continue here — 9 December 2026

A PHONE HELD SIDEWAYS, THE REST, 26 Dec 2026 (saved here, not pushed): the earlier sideways fix missed some pages. In Knowledge & Safety the answers lay over the question, a slide in Media was out of sight, and Activities were squashed. They now fit at 844x390 and 667x375 (last block of `src/styles/short-screens.css`; the same block is in all eight sister apps, change it in all). `layoutFlip` in `src/core/game-engine.js` picks the columns that make the biggest tiles there. Tablet and PC are unchanged.

TRIAL GAMES SPEAK AND SHOW, 26 Dec 2026 (saved here, not pushed): Beaver Dam, Squirrel's Secret Store, Bubble Net and Whose Footprints?. Every line the child reads is now also spoken (list in `src/pilots/voice-lines.js`, recorded; a test checks that each spoken line is on the list), and a pointing hand shows the first move as a round opens and again if the child waits (`teach()` in `src/pilots/kit.js`, `src/pilots/hand.js`). After a change to a spoken line: record again with `node tools/voice/build.mjs --make`.

GAME PICTURES THAT MAKE SENSE, 26 Dec 2026 (saved here, not pushed): in Burrow Dash the food grows on a clover plant or lies on the ground; nothing hangs in the sky.

PUSHED, 26 Dec 2026, 08:55 (owner's word): everything up to e7ebc375 is on GitHub main and live on ludimi.org. Lines below that say "not pushed" and are dated before this were true when written.

FASTER FIRST VISIT, 26 Dec 2026 (saved here, not pushed): cards and game pieces use small copies in `assets/small/` through `small()` in `src/core/small-pictures.js`; big views keep the full picture. Landing layers and menu pictures were made smaller in place, so `npm run check` now lets a web copy be smaller than its PNG (same shape, 320 px or more). After a new or changed word picture, make its small copy too (448 px wide); `tests/small-pictures.test.js` fails when one is missing. The older, larger files are in git history. On the same line slowed to 430 KB/s, from opening the app to Mammal Check-up, Easy: 9.8 s and 6.5 MB before, 3.4 s and 4.0 MB after.

SIDEWAYS PHONES, 26 Dec 2026 (saved here, not pushed): the game cards were squashed to strips with no name when a phone is held sideways. `src/styles/short-screens.css` (from Dinosaurs) puts Back in the top bar and keeps each card 116 px or taller; the page scrolls there. Lessons, the steps opened from a lesson, Meet the Words and the word, family and question groups are done the same way: each keeps its picture and name. The games themselves fit too: points, lives, time and Start share one line, the check-up visitor stands beside its checks, the matching games keep one row to match over one row of answers, Hard's name cards stand one up and one down, and the level pages show all three cards. In `homes-view.js` a stage under 300 px high gets smaller homes and starts beside the stars. Picture Pick no longer loses its top. The end-of-game card now covers the whole check-up and matching games on every screen size; it had been laid out beside the checks.

NEXT: the owner picks which pilots to keep (25 Dec 2026). Mammal Games has a "Try new ideas" button: Beaver Dam, Squirrel's Secret Store, Bubble Net and Whose Footprints?, one level each, drawn in code with the pictures the app has, no new narration. Code in `src/pilots/` (shared frame `kit.js`, the same file in all five apps), rules tested in `tests/pilots.test.js`, ideas in `docs/GAME-PITCHES.md`. The finished games are untouched. To drop a pilot, take it out of `src/pilots/index.js`. They fit upright phones; a phone on its side shows a hint to turn it. The finished games were audited the same morning: Home Before Dark and Nursery Round-up were fixed, and the design points wait for the owner in `docs/GAME-AUDIT.md`. Nothing is pushed.

RELEASE, 24 Dec 2026: the owner asked for everything to go to main today. This commit is the one to push; if `git status` shows main ahead of origin, the push is still waiting for the owner's yes. Pushing main is the release (ludimi.org's auto-release picks it up); never deploy by hand. Lines below that say "not pushed" were true when written.

SHARED FAULTS FIXED, 24 Dec 2026, morning (on this PC, not pushed), from the list in Reptiles' `docs/SISTER-FIXES-TODO.md`. One commit each. 89 tests, check, 30/30 in the browser.
- Knowledge & Safety: answers, picture, Hide buttons and Next no longer cover each other on phones and on low, wide screens.
- Phones: Activities tiles have no white strip; Meet the Words pictures are big enough to see; family pages stay clear of the Play bar.
- Lessons: the first drawing step opens its own picture. "Spin again" is now "tap Next, then Start again" (LESSON-FRAME too, so every PDF was remade: the routine cards are in each plan).
- Level cards line up; the basket picture stops short of the tabs; matching families no longer cover the title; a best score of 0 no longer says "undefined".
- Mammal Games: in the Nursery the baby stands beside its mother with its name on the card; Dash Play again starts clean; confetti stops when you leave; Check-up cards stay put, and on Hard a right stamp says what settles it.
- Seen, not fixed: Check-up writes names in small letters, so "a nile crocodile" (the `name()` helper in checkup-view.js). Its spoken lines would need recording again.

NEXT: nothing left here for the sister-fixes job; next is this app's debloat, when its turn comes.

LESSON CHECKS, 24 Dec 2026 (on this PC, not pushed): all 20 plans, lessons.js and PDFs updated. 88 tests, check, 29/29 in the browser.
- Accuracy: no "tap Continue"; Picture Pick says Start, not Spin; game steps start on Easy, so How to play is Levels > How to play > Got it; Other Animals opens on the family picker (tap All Other Animals); print button and tick names; 18 Food & Feeding questions.
- Teaching: 24 of 25 suggestions taken, some reworded. Endings use a new example and do not hold their own answer. Facts put right: an aardvark digs with its claws; leave gates as you find them.
- Lesson 17's lookalike pairs lost platypus and duck (it lays eggs too) and seal and penguin (now the ending); hedgehog and sea urchin added.

MAMMALS DONE (23 Dec 2026): last commit d09fd689. Committed on this PC only, NOT pushed. Brought over from Birds:
- A selection left on in Settings no longer empties a lesson step (`begin` in lesson-player.js).
- With a selection on, Flip lists only groups that can be played (`categories` in game-engine.js).
- `tests/browser.html` on the preview server: 29 checks, opens every step of all 20 lessons.
- Lesson plans: Hide middle picture, Start reveal and Guess, no waiting for a quiz question, no same-answer runs, tickets out. PDFs rebuilt.
- Not copied: the new Worksheets screen and the one-page crafts (they wait for the owner).
- Left as found, not from this job: .claude/launch.json (modified).

## Lesson plans rewritten for flow (19 Dec 2026, owner: "good, not good enough")

All 20 lessons rewritten from docs/lessons/REVIEW-2026-12-19.md: shared routine cards in LESSON-FRAME.md (Hello and
Goodbye chants, one Class vote scheme "whisper, then 3-2-1 show", Picture Pick job, picture-first slides, ticket out),
a Big question each wrap-up answers, topic moves in every song break, sheet day = day 5; INVENTORY counts refreshed;
lessons.js and teacher PDFs rebuilt (Fish, Plants and Insects had the same pass). Note: Detective ignores `group` in
the lesson player, so L2 step 8 keeps its Lesson 1 scope.
- Finished 19 Dec: Meet the Words card now freezes after every four words; the Class vote scheme is one line (no table)
  so it prints. Owner, 19 Dec: children MAY make animal noises in class games;
  "no sound words" covers only what the app plays. The class noises are back in the plans (moo, baa, growl, snore,
  roar, howl, squeak, buzz, whoosh, shh; "Find your mum" mother calls "Baa!"). L8 "soil" -> "ground".
- create-lesson-plans.py: every PDF ends with the routine cards (cards_story(), from Fish a0470f3) and long step cards
  split over pages (splitInRow=1, from Insects). Checked the last two pages of lesson-07.

## Check-up: calmer narration, bigger feature pictures, stray stamp frame (15 Dec 2026, owner)

- Narration: the first two finished games (per device, localStorage checkup-rounds-heard) talk a child through in
  full; after that a right Yes/No check gets one quick cheer word (CHEERS: Yes!, Yep!, Yeah!, Correct!, That's
  right!, You got it!, never the same twice running), wrong answers are still explained in full, and arrival says
  just the name. Lines wait their turn (new audio.say: never cuts off the line playing; a newer waiting line
  replaces an older one), so quick taps no longer give "yes yes yes".
- Feature pictures (gills, fin, backbone) 64 -> 104 px (76 px on phones), rounded squares.
- The "pin" on the visitor was the last stamp's empty frame (its pop-in left inline styles); cleared each visitor.
- "an European ..." -> "a European ..." (withA); new lines recorded with the local Kokoro.
- Not done (proposed, owner undecided): "stamp first, then why" redesign.

## Family picker: big pictures, one section per page (14 Dec 2026, owner: "go back to the old big thumbnail style … left and right buttons") — PUSHED

The 13 Dec list of small rows needed reading. Meet the Fish / Meet the Mammals (Meet the Words, Flip the Tiles, Picture
Pick) now show big picture cards, one page at a time: All … alone first, then one page per section. Big ‹ › buttons with
page dots, swipe, and the arrow keys turn the page (it wraps round). Coming back from a game opens the page you left.
Flip picks stay ticked across pages. Checked at 1280x800 and 390x844: no page scrolls (largest page 9 cards).
Same code in both apps.

## Six more missing ideas (14 Dec 2026, owner: "Add all six") — PUSHED

An audit after warm/cold found six gaps. Mammals now teaches:
- **grow**, **adult** and **life cycle** (end of Mothers & Young, Lesson 6) with slide "A mammal's life cycle".
- **omnivore** and **food chain** (Food & Feeding, Lesson 8) with "Plant-eater, meat-eater or both?" and "A food chain"
  (grass, rabbit, fox).
- **migrate** (end of Senses & Survival, Lesson 15) with slide "Three ways through winter".
- **endangered** (end of Animal Watching, Lesson 18) with slide "Mammals in danger"; an extinct question (mammoth).
- Start here slide "What every mammal needs" (Lesson 1). 16 new quiz questions at the end of the bank.
Also fixed: the warm-blooded renumbering had missed lesson lines starting "Slides" (capital S), so some pointed one
slide early; all lesson numbers are now checked against slide ids, and quiz-slide mentions land on quiz slides.
The robin quiz question moved to the end so the Other Animals quiz slides are as before.

## Warm-blooded added (14 Dec 2026, owner: "Yes, add all five") — PUSHED

1. Word **warm-blooded**, last word in Bodies Up Close (375 words). Stand-in "picture coming" card until Codex art:
   new docs/word-art-status.json lists it; the check and the flashcard-count test let listed words through until the
   real picture lands (then rebuild the printable flashcards and drop it from the list).
2. Three new quiz questions (which animal is cold-blooded, how a polar bear keeps heat in, birds are warm-blooded but
   not mammals) on top of the old "What does warm-blooded mean?" (137 questions).
3. Start here: bonus clue renamed **Warm-blooded**; new slide "Every mammal, most mammals" before Remember the clues
   (now slide 15). Whole topic gains the warm-blooded word slide at 64, so every later lesson link moved up one;
   all 63 links checked to open the same slides as before.
4. Lesson 1: shiver / rub-hands moment on slide 7 and a talk on slide 14. Lesson 3 teaches warm-blooded last.
5. Sort It: **Warm-blooded or cold-blooded?** (familiar mammals plus birds vs reptiles, amphibians and fish, 15 each).
   Drawn sun and snowflake icons for now.
Not redone (no Python on this PC): lesson PDFs, presentation images, printable flashcards.

## Check-up levels made harder (14 Dec 2026, owner: "too easy, the level doesnt really change") — PUSHED
- Easy is unchanged: tap a check and it shows the answer, and the next check glows.
- Medium ("You decide"): each check has Yes and No buttons. A wrong answer is a slip, so 2 slips still earn 2 stars (SETTINGS.medium.slips). The Y and N keys answer the next check.
- Hard ("One check only"): after one check the others lock, so the child has to pick the check that settles it.
- Five new lines were recorded with the local Kokoro. Rules, level notes and Lessons 16, 17 and 20 were updated, and tests added. The stamp buttons are solid light while waiting, with no M/N letters on the face.
- The same change was made in Fish.

## Lesson review follow-up (11 Dec 2026)
- Outside review distilled in docs/lessons/REVIEW-NOTES-2026-12-11.md (owner doesn't necessarily agree).
- Cheap fixes done (f5d20d2e): L5 born/eggs rule matches step 3; L1 exit asks two clues (breathes air alone not enough); L18 exit asks three watcher rules; L20 worksheet step rings its sheet ("This lesson") and focuses Open. Lessons and PDFs rebuilt. Not pushed.
- Pilot mockups for the rest: docs/mockups/lesson-review-ideas.html (Big question box A/B, "Got it if" line, balanced L17 sort, L10 homes choice, L4 cousin, small text changes). **Owner question:** which to build.
- **Wrapped aims fixed (12 Dec, found by Insects):** build-lessons.mjs dropped the indented second line of any wrapped list item (aims, Get ready, Support), so 47 lines were cut short in the app and PDFs. Rebuilt lessons.js and the PDFs.
- **Landing grass follows the clock (12 Dec, owner: "I only see yellow"):** the 21-minute gold-to-green-and-back cycle used to restart at gold on every visit or reload, so green (about 10 min in) was rarely seen. Now each visit joins the cycle where the clock is, and the shades are set from the clock every second instead of a GSAP tween (a background window draws no frames, so the tween stalled and lost that time) (layered-scene.js). Still 3-minute steps with 30-second fades; owner wanted about 10 minutes later.
- **Full check round (12 Dec), five checkers (layout, consistency, logic, media, text), fixes done:** close families never offered as wrong in Which family?; minibeast, pouched, dolphin, raccoon explanations; Check-up hard help text; moose and tapirs sort as both land and water; L5, L7, L11 wording; L20 step names capitalised; L13 card shows one horse; Extras label "Draw my own"; Burrow Dash help names W and S; straight apostrophes in draw-trace-plans; centred last row of lesson tiles and Extras; 11 orphan voice clips removed. Blueprint: docs/BLUEPRINT-DELTA.md "Added 9–12 Dec 2026".
- **Owner questions from the check round (not changed):**
  1. Backbone is taught as a mammal clue, but fish, birds and reptiles have one too; the shark is called "no bones" (it has cartilage). Fixing means re-making the "What is a mammal?" and "Dolphin or shark?" videos.
  2. Word "baby" has no picture of its own (it is a copy of the mother photo). Make one with Codex?
  3. Consistency choices: blue "Listen" vs cream "How to play" in the same spot; only Detective has a Start button; back labels differ (Home, Explore, Games, Activities, Word count); Library has no back pill; Activities and Library titles sit outside the cream panel; "Staying Safe" tile is a photo among painted tiles; More Topics leaves the app.
  4. Small: "12 tiles" count on Flip board cards; Books and Songs "coming soon" panels; video thumbnails small on tablet.
- **Lessons list on common viewports (12 Dec):** short cards (≤1000px wide or ≤560px tall: tablets, phones) show only the lesson picture, big, instead of four tiny stacked ones; 1001–1279px tiles get smaller titles so "Celebration" fits; phone week tabs go 2×2 (were cut off). Checked 768×1024, 1024×768, 375×812; layout suite fine. Note: the layout suite only catches overflow, not pictures that are too small, so this needs eyes at each size. Not pushed.
- **Lesson card fix (12 Dec):** Lesson 5 card showed the orangutan twice: baby.webp is the same photo as mother.webp. lesson-pictures.js `samePicture` maps baby to mother so the card skips it. Only duplicate pair in the vocabulary folder. Not pushed.
- **Built (owner: "choose the ones that look best"):** Big question banner (6 steps: L3, L6, L8, L11, L17, L20) and a "Got it if" line on every lesson's exit step: new `**Big question:**` / `**Got it if:**` step fields in docs/lessons, read by build-lessons.mjs, shown on the page and in the PDFs. L17 sort now uses a new Lookalikes collection (dolphin/shark, bat/owl, platypus/duck, whale/salmon, seal/penguin); routes may scope to a collection. Text: L7 blue whale and krill, L12 local weather, L16 name the pair, L19 ask one child before the vote. Skipped: L10 homes choice, L4 cousin. Tests: unit, check, build, browser pass. Not pushed.

## Lessons list on one page (9 Dec 2026, owner: "too much text… stay on one page at 1280x800… thumbnails")
- **Mockups:** docs/mockups/lesson-list.html (open at localhost:4186/docs/mockups/lesson-list.html, 1280x800). Real titles, one realistic word picture per lesson (from its own key words; map in the file). All three fit with no scroll and no cut titles; a red outline and "over Npx" show if not.
  - **A · Picture cards:** Week strip left, Day 1–5 across the top, picture over title.
  - **B · Thumbnail rows:** same grid, small square picture beside the title.
  - **C · Week tabs:** four week buttons (picture mosaic + progress) left, the chosen week's five lessons as big tinted cards.
- Text dropped: "Day N" on every card (now one header row) and "N steps" (now a tick when done, a thin bar when part done).
- **Owner picked C (9 Dec). Built:** lesson-player.js list(), lessons.css, src/topics/lesson-pictures.js (word id per lesson). Pictures fitted whole in each card (owner: some were too large). Fits 1280x800 and 1024x768; phone and portrait tablet stack and scroll. npm test, check, build, browser and homeward pass; layout suite not rerun (owner stopped the tests to save usage). Not pushed. Week buttons then changed (owner picked "Picture and dots", mockup docs/mockups/week-tabs.html): painted group picture (weekPictures in lesson-pictures.js) + one dot per lesson (green done, half yellow part done). Small week titles over "Week N" (weekTitles; owner asked; my wording, from each week's lessons). Lesson cards stack four pictures, each ~10% smaller (lesson picture + first key words with pictures; owner idea). Lesson page now the script layout (owner picked mockup B, docs/mockups/lesson-page-polish.html): How large on the left, Why / Look for / Swap callouts on the right, step cards with a coloured left edge; all text kept. Checked by eye only; no tests run after these changes (owner low on usage). **Lesson plan PDFs (9 Dec, owner):** scripts/create-lesson-plans.py writes assets/printables/lesson-plans/lesson-NN-a4-v1.pdf and mammals-lesson-plans-all-a4-v1.pdf (script layout, all text); the lesson page has Download plan (PDF) and All 20 plans. Re-run the script whenever docs/lessons change (after build-lessons.mjs). Landing grass now changes every 3 minutes with a 30-second fade (owner kept it, 9 Dec). Run npm test and the browser suites before the next push. Port to Insects and Plants still to send.

## Guided lessons (9 Dec 2026, owner idea; owner: "Lets start")
- **Idea:** Explore splits into Lessons and Library. Lessons = 20 one-hour lessons (4 weeks x 5 days); each step is a button that opens that screen, with a bottom bar (Back to lesson / Next step). Teacher PDFs come from the same data.
- **Hour (owner):** Hello song 2 min, two song breaks of 3–4 min, Goodbye song 2 min; the rest is teaching blocks. Core and extra steps.
- **Written:** docs/lessons/LESSON-FRAME.md (frame, step fields, routes, 20-day outline), docs/lessons/INVENTORY.md (everything a lesson may use, read from the code), docs/lessons/LESSON-01.md (model lesson, waiting for the owner OK).
- **Done 9 Dec (owner: "Yes, run the team"):** OUTLINE.md, LESSON-02..20 drafted by four writers, reviewed (REVIEW-COVERAGE.md, REVIEW-TEACHER.md: "would teach after one round of fixes"), fixes applied. FRAME now has the only allowed route shapes and the post-review decisions. Owner: eggs ARE a not-a-mammal clue (platypus only a fun fact). Also fixed from the writers' finds: Land or water? sort (water from families), baby slide picture. Lesson player still to build: scope per step restored after, recall order, step progress per lesson.
- **Owner rulings 9 Dec (after the reviews):** never cut steps for sitting time; no caps on words or questions ("it shouldn't be the teacher that stops the amount of learning"). Picture Pick looks at three or four animals; Lessons 15–19 back to the outline ranges; every step cut for pacing restored.
- **Lesson player built 9 Dec (all pushed, last cb8ac21):**
  - Explore opens two doors: Lessons and Library (the old menu). src/core/lesson-player.js; styles src/styles/lessons.css.
  - Lessons: 20 lessons by week; a lesson page is a run sheet (owner picked mockup C, docs/mockups/lesson-plan.html): cards for aims, key words, get ready; one row per step with a type tag, Open, Swap; a row opens to Why / How / Look for / Swap; lines to say are highlighted.
  - While a step is open a bottom bar gives Back to lesson / Next step; a step's own Back goes to the lesson. A step's Teacher scope lasts only for the step. Opened steps are ticked (prefs.guided on the device).
  - Data: node scripts/build-lessons.mjs turns docs/lessons/LESSON-NN.md into src/topics/lessons.js. Re-run after editing a lesson; tests/lessons.test.js fails if it is stale and checks all 476 step/swap/extra routes exist (src/core/lesson-routes.js).
  - Browser test "Guided lessons" opens one route of every shape for real.
- **Also 9 Dec:** Listen & Read sentence words no longer giant (main.css .reading-word clash). Short vowels (CVC) play word-alone clips ("The word is... cat." cut): 9 from the pack, rat and run recorded in Mammals (tools/voice/build.mjs now cuts these lines; src/topics/cvc-words.js). Weekly sight words unchanged (owner: do not touch).
- **Next for lessons:** owner reviews more lessons in the app; teacher PDFs from the same data; recall of taught words only; songs; port to Insects and Plants.
- **Was next (done):** four agents draft one week each from the inventory and Lesson 1; two review (coverage, teacher view); then merge, build the lesson player and the PDFs. Owner may send the school lesson plan template.
- **Done 9 Dec:** Sort It and Detective ask How many words? (10/20/30/All); the six games carry lesson tags (tests/games-lessons.test.js); Lesson 1 revision 3 in full teacher style (owner notes: questions and leading questions per step, no age notes). Picture Pick Listen plays name and description (checked). Port the word count to Insects and Plants.
- **Gaps found:** videos have no id (use the file key); no readers in the app.
- **Later (owner, 9 Dec):** 3 Hello + 3 Goodbye songs (new songs in the feel of the school's three; owner will share them), phonics, ABC and theme songs; optional review decks (supplementary, not one of the 20); CVC and CVCC worksheets in a style the owner will show.

## Insects and Plants on the shared pack (8 Dec 2026, owner: "Start Insects and Plants") — PUSHED 8 Dec (owner: "Yes, push in order")
- **Now (8 Dec):** all of it is pushed and ludimi.org serves pack v2 (manifest 200). The "not pushed" notes below are history.
- **Pushed 8 Dec:** pack 8158c3a; site design/field-guide 8478302 (v2 pin); Insects main 1363bab (merge; phonics tiles keep main's new pictures); Plants main ba8eef4 + dd147cf (dist rebuilt). Temporary literacy branches and worktrees removed (Plants is main only). At push time ludimi.org served /_shared/literacy/v1/ (200), not yet v2 (404); v2 was live (200) by the time this was merged.
- **Pack v2** (ludimi-literacy main, 0e6a239 + 19d123d, not pushed): optional adapters for apps built like Plants (week ticks on the game, refreshBackButton, "button secondary"), week tiles show the first family word with a picture, and an app's own clips may sit in assets/audio/ or assets/audio/polly/. Same manifest as v1 apart from the release name. Tests 19/19. Mammals (still locked to v1) passes 81/81 on it.
- **Site** (worktree E:/Projects/Codex/ludimi-field-guide-literacy, branch literacy/shared-pack; 8f57fbf + 8a8b274, not pushed): pins pack v2 19d123d, and a game's lock now has to match the major only, so one pin moves every theme.
- **Insects** (worktree E:/Projects/Codex/insects-literacy-wt, branch literacy/shared-pack; c66a86d + 511c5fa): 3,040 files out. npm test 70/70, check passes, browser.html 50/50, npm run build works without the pack (as the site builds it). flying-bugs is 4/6, the same on Insects main. In the browser: Word Play, all 36 sight word weeks with pictures, no broken pictures.
- **Plants** (worktree E:/Projects/Codex/plants-literacy-wt, branch literacy/shared-pack; e8b4bec): about 2,960 files out, dist rebuilt (Plants commits its dist; the pack is left out of it). npm test 55/55, check, build, check:build pass, browser check 13/13. In the browser: week ticks save, the pack's sight word clips and Plants' own clips both load, alphabet buttons keep "button secondary". Week tiles with a picture went from 20 to 23.
- **Plants voice:** its own renders of the 2,405 sight word and Word Play lines are gone; it now plays the pack's (same af_heart voice, slightly different takes).
- **Owner question:** push in this order: pack (19d123d), then site (8a8b274), then Insects and Plants (merge each literacy/shared-pack into main, then push). Plants has an owner rule (10 Nov): main only. So its branch stays local: on the yes, merge it into Plants main, push main only, then delete the local branch. Mammals goes on v2 by itself once the site pin is live.
- **Update 8 Dec (owner via Mammals: "Yes, ask Literacy"):** pack main merged with origin 9b6941c (Release v2: words play alone) as 8158c3a, manifest b6b9d7b9, tests 19/19. New heads to push: pack 8158c3a, site 8478302 (pin 8158c3a), Insects 335e064, Plants 27249ba (tests and check pass on both).



## Measured faults fixed (8 Dec 2026, owner: "Only if it werent things we changed for a reason") — PUSHED 8 Dec (owner: "Yes, push both")
- **Now 16 px:** Start here banner button (shell.css), Worksheets level badges, size line and print note (draw-trace.css), sight words and Word Play week cards: count circle (now 32 px), words, "Up next", family pill, ↔ (look-c.css, phonics.css), video playlist titles, "1 of 13", credit (media.css), Teacher scope note and drawing choices, phone Flip tile number (`max(16px, …)`).
- **Sizes:** phone Knowledge picture toggle 36 → 44 px. Phonics menu fits at 1024 × 768 (picture box `clamp(110px, calc(24vh - 18px), 190px)`, was 33 px over). Presentation side column: tighter padding and gaps on wide screens ≤ 900 px tall, so the Start here deck fits at 1024 × 768 and every deck fits at 1366 × 900.
- **Left alone on purpose:** Meet the Words 15 px sentence and 44 px actions on short wide screens, and the phone top pair at 41 px (8 Dec word card fit); phone Home/Activities tile names at 15 px (5 Dec phone menu fix); Flip tile words (21 Nov exception). The Field Basket chips aren't buttons (aria-hidden), so they aren't a fault.
- **Fixed 9 Dec (owner: "Lets check these final things"):** the Start here bar above the Media tabs is removed everywhere (owner: "its redundant"; Start here is the first deck in Presentation), the look-alike description is shorter, and the side-column title is 19 px on wide screens up to 900 px tall. Every deck fits at 1024 × 768, 1366 × 900, 1920 × 1080, 768 × 1024 and 375 × 812. Week buttons then changed (owner picked "Picture and dots", mockup docs/mockups/week-tabs.html): painted group picture (weekPictures in lesson-pictures.js) + one dot per lesson (green done, half yellow part done). Small week titles over "Week N" (weekTitles; owner asked; my wording, from each week's lessons). Lesson cards stack four pictures, each ~10% smaller (lesson picture + first key words with pictures; owner idea). Lesson page now the script layout (owner picked mockup B, docs/mockups/lesson-page-polish.html): How large on the left, Why / Look for / Swap callouts on the right, step cards with a coloured left edge; all text kept. Checked by eye only; no tests run after these changes (owner low on usage) — run npm test and the browser suites before the next push. Port to Insects and Plants still to send.
- **Was open:** at 1024 × 768 the Whole topic and look-alike decks run 77–128 px past the card in Presentation. The 2–3 line deck titles and descriptions, plus the Start here bar, are taller than the slide. One option is shorter deck descriptions.
- Checked: re-measured every screen at tablet, upright, PC and phone; nothing new under 16 px; week-card words already clipped to two lines before (30 of 36 → 33 of 36). npm test 81/81, check, browser (0 fail), homeward 8/8, layout no overflow. The blueprint benchmark is updated (claude-blueprint 9a834bc, pushed).
- **Port:** Insects done (f035900, pushed; 70 tests, browser 49/49; its Whole topic deck runs over at 1024 × 768 too). Plants done on tablet and PC (a792bf7, pushed). Its phones keep the compact Plants sizes; its Presentation still scrolls inside the card.

## Final blueprint v8.0 written (8 Dec 2026, owner: "make this the best blue print ever") — blueprint PUSHED 06fb3d6; Mammals docs pushed (owner: "Yes, push both")
- E:/Projects/claude-blueprint/blueprint/curriculum-game is now v8.0: **Mammals is the benchmark.** New: MAMMALS-BENCHMARK.md (every number measured from this repo at 2b595da: content, menus, settings, design tokens, screens at five sizes, art, narration, tools, owner calls 21 Nov–8 Dec, open items) and WHATS-NEW-v8.0.md (incl. "Build it right first time" lessons). START-HERE and NEXT-APP-PROMPT rewritten; RELEASE-AND-HANDOFF has the ludimi.org release section; manifest v8.0, 83 files. docs/BLUEPRINT-DELTA.md is folded in.
- **Faults the measurement found in Mammals (documented as "don't copy", not fixed yet):** text under 16 px (Start here 14, phone tile names 15, Worksheets badges 11.5–14.4, week cards 10.4–14.1, video playlist 13.3–15.2, Teacher scope note, Meet the Words sentence at 1024×768); phone targets under size (Knowledge toggle 36, Meet the Words top pair 41, Field Basket chips 40); Phonics and Presentation overflow by 33–34 px at 1024×768. Fixing these is the next Mammals job (then port to Insects and Plants).
- Pushed after npm test 81/81, check, build, browser (0 fail), homeward 8/8, layout no overflow.

## START HERE AT HOME (owner left the laptop, 8 Dec afternoon)
- **Sight words play the word alone: pack v2.** ludimi-literacy 9b6941c is pushed (release v2): each sight and family word is recorded as "The word is... cat." and the clip keeps only the last word (tools/voice/cut-word.mjs; recut.mjs cuts again from the WAV masters, which are only on the laptop in ../ludimi-literacy-audio-masters). 474 clips, 0.24 s (a) to 0.73 s (sometimes); 369 old sentence clips removed.
- **The Mammals switch to v2 is on branch literacy-v2 (67a721c), not main.** Merging it before the site serves v2 would break the auto-release. Order: (1) owner OKs it, then the site pins ludimi-literacy 9b6941c9d09d186b1ccf32448a7939ef26903538, release v2, manifestSha256 b6b9d7b949cdf6b3cd5180a65a67903492b0a0979b8dda11c2f660dde416e1e7 in src/data/shared-releases.json, check-build, deploy; (2) then merge literacy-v2 into Mammals main and push. The site serves one pack version to every app, so the old v1 path goes away; only Mammals is on the pack so far. Insects and Plants move their locks to v2 when they adopt it.
- On the laptop: no Python (sheets and png-to-webp.py can't run there; ffmpeg was used for WebP), and the browser suites need tools/test/cdp.mjs's ws from E:.

## Release fixed, pack v2 live, Mammals on v2 (8 Dec 2026, owner: "Fix the fucking release check") — PUSHED
- Why releases stalled: GitHub dropped the scheduled runs (the 30-minute cron fired once in 29 hours). The one run that did fire failed, because the release never checked out the shared literacy pack (prepare-shared is not part of npm run build). The build cache also dropped each game's literacy.lock.json.
- Fixed on site main: 3781d4c (prepare-shared before the build; the lock is kept in the cache; cache format :2). The release run at 13:49 deployed site 572dea9 (14:04 UTC): /_shared/literacy/v2/ returns 200, and Mammals gets data-literacy="/_shared/literacy/v2/".
- **Kicker:** Windows Task Scheduler "Ludimi auto-release kick" runs ludimi-field-guide-main/tools/auto-release/kick.vbs → kick.mjs every 10 minutes. It starts the workflow when a game main or the site branch differs from live, never while a run is going, and never again for the same state within 3 hours. Log: tools/auto-release/logs/kick.log. It only works while the PC is on; the GitHub cron stays as a backup.
- Mammals main: literacy-v2 merged (lock on pack 8158c3a, v2). Tests 81, check, build, browser, homeward and layout all pass.

## Knowledge toggles, Worksheets preview, phoneme cut test (8 Dec 2026, owner screenshots) — PUSHED 8 Dec
- Knowledge: with both "Show question picture" and "Show answer pictures", the stacked toggles hung about 35 px over the answer cards. The heading now grows to 104 px when two toggles stack (shell.css; reset on phones, where they sit in the flow). Checked at 1280×800 and 1024×768.
- Worksheets: "Take-home sight words: one page a week" had a broken preview; tools/art/worksheet-previews.py now also renders sight-words-all-compact.webp.
- **Port:** Insects and Plants have the same Knowledge toggles and Worksheets cards; check both there.
- **Phoneme cut test:** tools/voice/phoneme-cut-test.py cuts a–z from the pack's word-alone clips (b from bat, s from sit, a from cat, x from six, z from his; q uses the k of keg). Stops have a tight cut and a soft cut with 45 ms of vowel. Listen at http://localhost:4186/docs/voice-tests/phonemes/ (WAVs not committed). Owner, 8 Dec: "it didnt work"; the owner's wife will record the a–z sounds instead. The script stays as a reference only.

## Word card buttons stay put (8 Dec 2026, laptop, owner: "pinned to the bottom of the container in line with the bottom line of the photo") — PUSHED 8 Dec
- Meet the Words: the four buttons sit at the bottom of the copy, level with the picture's bottom edge, so Next never moves however long the meaning is. All CSS in src/styles/shell.css ("Meet the Words word card").
- Side by side: the copy is as tall as the picture and the grid row is the card's height (the picture used to run off the bottom of short screens). Screens 800 px tall or less get slightly smaller text so the longest meaning fits.
- Upright tablet: buttons are 80 px tall (the longest "Say …" wraps to three lines), copy 300 px. Phone: the copy keeps one height at the bottom; the picture takes the space above (207 px, a little smaller for 27 long words).
- Checked all 374 words at 1920×1080, 1440×900, 1366×640, 1280×800, 1280×720, 1024×768, 768×1024 and 375×812: one Next position at each size, nothing off screen. npm test 81/81, check, build pass.
- **Browser suites can't run on the laptop:** tools/test/cdp.mjs loads ws from E:/Projects/Codex/city-hunt. Run them at home, or point it at a local ws.
- Port note sent to Insects and Plants.
- **Sight word clips (owner liked the pilot):** "The word is... cat." then cut the last word: clean for cat, hat, mat and bat; plain "The word is hat." merges. Next: do every sight word and family word in the shared pack (ludimi-literacy). Pilot script: none in the repo yet.

## Auto-release every 30 minutes (8 Dec 2026, owner: "this six hour bullshit during development isnt working") — PUSHED d453ff1 on site main, 8 Dec 02:15 UTC

- Site main (E:/Projects/Codex/ludimi-field-guide-main): cron changed from `17 */6 * * *` to `7,37 * * * *`. The cheap `--check` step still skips runs where no game moved (private repo, so idle runs cost a few Actions minutes).
- Held back on purpose: Mammals main (eda3779, pushed) needs /_shared/literacy/, but ludimi.org still runs site 389477c (7 Dec). The auto-release builds from the LIVE site, so a run now would ship Mammals without the pack. Web was asked to hand-deploy design/field-guide f03debe. Web hand-deployed 36487d0 (02:12 UTC, pack live), then d453ff1 was pushed on top of Web's a2fd2fd.
- Next 6-hour run is 06:17 UTC 8 Dec; the site must be live before then.

## Shared literacy pack built, Mammals first (8 Dec 2026, owner: "start building the literacy pack") — pack and site PUSHED 8 Dec (owner: "Yes, push in order"); Mammals waits for the site deploy
- **Pack:** new local repo E:/Projects/Codex/ludimi-literacy (main, cfc7878). It holds Weekly sight words, Word Play, the phonics sounds, the voice player, 2,405 shared clips, the phonics recordings, 48 plain pictures and 38 Word Play sheets with a Ludimi footer. 19 tests pass. No GitHub repo yet.
- **Mammals (9255b4f):** src/core/literacy.js loads the pack, and literacy.lock.json pins it. npm start, test and check link vendor/literacy to the pack (scripts/link-literacy.mjs). 3,041 files are out of this repo. npm test 81/81, browser tests 28/28 and 9/9, and check all pass. Checked in the browser: Word Play, sight words (all 36 weeks, no broken pictures) and the alphabet.
- **Site (ludimi-field-guide, worktree E:/Projects/Codex/ludimi-field-guide-literacy, branch literacy/shared-pack, 04da868, from design/field-guide):** serves the pack at /_shared/literacy/v1/ and /_shared/literacy/assets/, tells each game with a lock where it is, and check-build checks it. Built with Mammals on the pack: check-build passes, and Mammals on the built site loads its code, clips and sheets from /_shared/.
- **Pushed 8 Dec:** pack to the new private repo Prim0-sudo/ludimi-literacy (cfc7878); site design/field-guide f03debe (with Web 80efca2 offline shared packs). Web asked to deploy (local Node too old for Astro). Mammals pushes main only after that deploy is live: the auto-release builds on the live site commit. Owner said yes to Insects and Plants next.
- **Owner questions:**
  1. May I create the GitHub repo Prim0-sudo/ludimi-literacy (private) and push the pack?
  2. The push order must be pack, then site, then Mammals. If Mammals main goes first, the auto-release ships a Mammals that can't find the pack. OK to push in that order when you say?
  3. Insects and Plants next (same move; their own pictures and sheets stay)?
- **Offline:** the site's offline saving (the Web session's work) must also save /_shared/literacy/ for games that use it. The Mammals session has been told.
- **Merge note:** the main checkout has uncommitted changes to src/audio/heart-manifest.json. After merging this branch, rerun node tools/voice/build.mjs to regenerate it.
- Side finding (not caused by the pack; same on main): in the browser pane, Sound it out fetched only the first phoneme clip. **Checked 8 Dec (laptop): not a bug.** All 7 sounds of "house cat" and the blend play. The gap between sounds is a GSAP delayedCall, which runs on requestAnimationFrame. A hidden browser pane slows that down, so the 200 ms gap stretched to 1–7 s and the run looked stuck. Test it only with the pane in view.

## Nursery Round-up: four more pairs (8 Dec 2026, owner: "do the no 4") — PUSHED 8 Dec
- New pairs: hedgehog–hoglet, rabbit–kit, hare–leveret, llama–cria. That makes 15 pairs, so every round is all new.
- The babies are game pictures, not word pictures: assets/topics/mammals/games/babies/<id>.webp (BABY_ART in nursery.js). Codex made them from docs/game-art/codex-nursery-babies-2.md; originals are in docs/game-art/babies-2/.
- 117 new af_heart lines recorded. All checks pass (tests 88, check, build, browser, homeward, layout).
- No port needed: Insects and Plants have no Nursery Round-up.
- Literacy pack: the owner said build it (8 Dec). That work is in its own session.

## Debloat run (7 Dec 2026, owner) — PUSHED (3fa8caf)
- 252 unused files removed: 209 orphan voice clips, 31 sprite frames (games use the sheets), detective/, landing-animations/, two old woodland backgrounds, club-badge.
- The Homeward Trail background went from 2.2 MB to 0.4 MB.
- All checks pass. Port note sent to Insects and Plants.
- Not done: menu and vocabulary pictures are 1024–1254 px (about 0.4 MB each). They could be resized; that's left for the owner to decide.
- Next: the final blueprint, after the readers (waiting on StoryLoom).

## Offline play and "Save for offline" button (7 Dec 2026, owner) — pushed by Web (197023b)
- Done in ludimi-field-guide, not this repo: worktree E:/Projects/Codex/ludimi-offline-wt, branch offline-games (35baffd, a2ccc5e). Not pushed, not deployed.
- Each topic page (/games/<topic>/) gets a Save for offline button. It saves the game minus videos and PDFs (Mammals is 250 MB) and has a Remove button. Games already played also open offline.
- Tested locally: saved, server off, Mammals menus and games never seen online all opened with pictures.
- With the Web session now: merge it, decide whether the /app/ library gets the button, and push when the owner says.

## Owner answers, 7 Dec 2026 (later)
- **New rule:** every theme gets a debloat and efficiency run just before its final blueprint is written and work moves to the next app (also in E:/Projects/AGENTS.md). **Task for Mammals:** do this run before its final blueprint.
- Books: wait for StoryLoom. Owner watched the new videos: "much more consistent quality", better than the old ones by far. Insects video scripts approved (sent to Insects).
- Nursery Round-up young-animal art: later, when there's a chance. Owner's own art: drop it from the list; the owner will raise it.
- **Done:** Media > Presentation lesson picker is now a "Lesson" dropdown, not four buttons (owner: "this should probably be a drop down"). Port note sent to Insects and Plants.
- Shared literacy packs: discussed in their own session from now on (the plan session needs the repository trusted first).
- **Shared literacy plan written (7 Dec):** docs/SHARED-LITERACY-PLAN.md. Nothing moved; for after all themes are done and debloated. About 2,930 files and 104 MB per app are shared (36% of what Mammals ships); at 20 themes the site would hold about 55,700 fewer files (about 76,600 down to about 20,900). **Owner questions** (section 9): neutral "Ludimi" footer on Word Play sheets; does any standalone copy still need to run alone; should shared fixes go live in all apps at once; offline play later?

## Owner answers and new tasks (7 Dec 2026)
- Readers switch to the past tense from level 7 (week 19); StoryLoom told.
- The new video scripts (docs/NEW-VIDEO-SCRIPTS.md) are approved.
- Retired videos: the video session (7 Dec) found 6 of the 7 already replaced by the new one-animal storybooks; What Is a Mammal? is skipped (it would repeat the lesson). All 8 approved videos were already wired in. Bat or bird? is now v2 (ludimi-video-production 3ef4330), dropping a line that wasn't in the approved script.
- **Done:** the Word Play and Weekly sight words week lists are now Look C cards (src/styles/look-c.css, end): white card, framed art (the family's first picture, or the opposite pair), the family and word count on it, a green "Week n" band. Six to a row on PC, four on tablet, two on phone. Week pages have Look C panels and smaller word buttons that fit 15 words. Owner said the old look was "really bad compared to the rest of the app".

## Sight words: 36 weeks, 330 words, new sheets (7 Dec 2026, owner) — live 7 Dec (c438e62)
- SIGHT_WEEKS copies storyloom-books 840fc78: 36 weeks, 4 to 15 words a week (300 high-frequency words at the per-level counts plus 30 Year 1/2 exception words, marked extra), a pj field and one family a week (no family word repeats a sight word).
- Sheets v2 (scripts/create-sight-sheets.py): full sheets of 2 or 3 pages a week (up to 8 words a page, then a family page with every word and a sentence to write) and a one-page version. The week page has two print buttons; Media has both packs (A5 is the one-page version). The v1 PDFs are removed.
- 221 new voice clips. Pictures: set, big, man and back dropped; pig, fin, crab, kid, fish and swing reuse vocabulary pictures; 42 new pictures come from Codex (docs/word-art-redo/2026-12-07-sight-families, 2 batches), all in (batch 2 done 7 Dec).
- Owner: redo Books 1–12 to the new weeks (StoryLoom is on it). The new 2023 books need not be bought; the list comes from the old edition.
- Port note sent to Insects and Plants 7 Dec (side-session-notes mammals-port-2026-12-07.md); waiting on their replies.

## Word Play goes to 36 weeks (7 Dec 2026, owner) — live 7 Dec (c438e62)
- WORD_PLAY_WEEKS is now 36 long (the lists already had enough items). There are 36 week sheets plus rebuilt all-weeks packs in A4 and A5, and 68 new voice clips.
- Insects and Plants need the same change (port note to follow with the 36-week sight words).
- Owner: "We will replace the images with own art later" (for selling).

## Readers move to 36 books and all ~300 Peter and Jane key words (7 Dec 2026, owner) — planning
- Owner: "moving to 36 books and with all the 300 total keywords". Told StoryLoom (Weekly readers session) and sent it a proposal; waiting for its reply.
- Plan and the list of app changes: docs/READERS-36-PLAN.md. Nothing in the app has changed yet.
- Owner answered (7 Dec): 2-3 sheets a week plus one compact all-words sheet, less wasted space; 36 word families; Word Play to 36 weeks; get the full key word list right. Told StoryLoom; it picks families 26-36 and builds the list. I check 7a/12a.
- c books are writing/phonics workbooks in Peter and Jane, not story. Proposal: every week keeps a story; our sheets, family and Word Play do the c-book job.
- StoryLoom (7 Dec): families 26-36 chosen (og, in, ab, id, ob, ud, ish, ash, ing, amp, ump; notes word-families-26-36.md). Agrees with the c-book plan. Without names/nouns the books teach ~600 words, not 300.
- Owner decided (7 Dec): the 2023 edition is the backbone, plus the curriculum's Y1/Y2 tricky words and a word family a week; 36 stories. Wants to sell on Amazon/TPT/Etsy (no P&J/Ladybird names). See docs/READERS-36-PLAN.md.
- **Owner questions:** can they get the 2023 a books or the flash cards for the official list? (Old: A) official 300 Key Words (~8 a week, StoryLoom recommends) or B) all ~600 book words? Readers switch to past tense from level 7 (StoryLoom leans yes)? OK with the c-book plan? Keep Books 1-12 as they are (StoryLoom recommends) or redo them? Approve the key-word vs names/nouns sort when StoryLoom sends it.

## Pixel pictures fill the whole square (6 Dec 2026, owner) — pushed 6 Dec (2b77dbc)
- Owner: pixel art "should be a full cube, not just the animal". Their example is the KS1 pixel art colour-by-number sheets: every square has a number, the background too.
- All six pictures are now 16 x 16 with no blank squares: light blue sky above, green grass below (the whale has sea green water, and its belly and spout are now white). Sky and ground are the last two colours in each key.
- Colour by number sheets rebuilt, with a bigger gap above the key. All checks pass. Insects and Plants were told to do the same.

## Sight words now follow Peter and Jane (6 Dec 2026; asked by the Weekly readers session for the owner) — pushed 6 Dec (086aa8e)
- SIGHT_WEEKS in src/topics/sight-words.js now matches storyloom-books readers/sight-words.json (dd5a930): four words a week in the order Peter and Jane first uses them. Week 1 is now and, here, is, the.
- Family words changed: week 1 mat (was sat), week 3 tip (was hip), week 7 set, pet, net, wet; week 11 van, man, pan, fan; week 22 bell, sell, tell, well. The dropped words are gone from sight-word-pictures.js.
- Pictures painted by Codex (studio photo style) for mat, tip (fox's white tail tip; the trunk version was rejected), pet, net, wet, fan and well; sight sheets rebuilt with them. Brief: docs/word-art-redo/2026-12-06-sight-families/.
- Sight sheets rebuilt; 28 new "The word is ..." clips recorded. Port note section 8 sent to Insects and Plants.
- Tests 88 (87 pass, 1 todo), check, build, browser, homeward 8/8, layout all pass.

## More game content (6 Dec 2026, owner via Insects: "if a kid plays it 5 times he knows everything")
- **Home Before Dark:** 13 → 28 walkers, all with existing pictures. Den now has fox, arctic fox, fennec fox, wolf, coyote, African wild dog, spotted hyena, bear and polar bear; roost has four bats; tree hollow adds sugar glider and kinkajou; stable adds pony and donkey. ALSO entries keep every round fair (bats also tree hollow; sugar glider also nest).
- **Nursery Round-up:** each pair now has 3 facts (the milk line plus `more`); `rightLine(baby, rand)` picks one, and with no rand it gives the milk line, so tests stay steady. New baby pairs need new young-stage art (Codex).
- **Mammal Check-up:** 27 → 48 visitors (cat, pig, sheep, goat, lion, giraffe, zebra, mouse, gorilla, camel, walrus, sea lion, manatee, porcupine, sugar glider; robin, eagle, toad, octopus, crab, seahorse).
- 301 new af_heart lines recorded. Checks: npm test 88/88, check, build, browser 27/27, homeward 8/8, layout no overflow. Not pushed.

## Word Play, Word Play sheets and tracing letters (6 Dec 2026, owner via Main) — pushed 6 Dec (086aa8e)
- **Word Play** is a new Home tile (Home now 9 tiles: PC 5 + 4 centred, phone 2 columns with More Topics centred). 25 weeks (2 opposites, 1 similar pair, 1 two-meaning word, 1 verb + past; Find the word; "The class knows week N" tick) and the four full lists with search and tap-to-hear popouts. No pictures. Data in src/topics/word-play.js, shared by all 20 apps.
- **Voice:** ~1,910 af_heart clips recorded for it.
- **Tile picture painted** (6 Dec): elephant calf and mouse on a seesaw (big/small, up/down). Codex can write again (fixed 6 Dec): run `codex.exe exec -s workspace-write -c 'windows.sandbox="unelevated"'`; without that flag its Windows sandbox is off and it falls back to read-only. Brief and output are in docs/menu-art/2026-12-06-word-play/.
- **Take-home Word Play sheets:** `python -I scripts/create-word-play-sheets.py` makes 25 weekly A4 sheets plus all-weeks A4/A5 packs; print link on each week page, card in Worksheets > Whole packs.
- **Tracing letters: done (owner picked dots, 6 Dec).** scripts/school_print.py is the one shared set (all 52 letters, small even dots, sitting on the lines). The owner said the red start dots and arrows spoil the tracing, so they are off (`guides=False`). Now used by the Word Play sheets, the take-home sight word sheets and Trace the words (`word_image` for its Pillow pages); all PDFs and previews remade.
- **Port to Insects and Plants:** docs/PORT-NOTE-2026-12-06.md sections 6 and 7, sent to both sessions 6 Dec.
- Insects and Plants have the Take-home button fix (committed, not pushed).

## Remaining Mammals items (6 Dec 2026, owner: "lets start with our remaining")
- **Mammal neighbours shark swap: done.** The lesson's shark scene is now a salmon ("A salmon is a fish too. It swims up rivers to lay its eggs."), so the shark is no longer in three lessons. Re-rendered (86.8 s, 15 captions) and shipped as mammal-neighbours-lesson-v2.* so no browser keeps the old copy; the v1 files are gone. Script: ludimi-video-production 04-scripts/mammals-lessons/mammal-neighbours.json (the change went in with another session's commit there, 97b3d0b "Intro plan"; not pushed).
- **Take-home sight word sheets: done.** `python -I scripts/create-sight-sheets.py` makes one A4 sheet a week in assets/printables/sight-words/:
  - read, trace (dotted letters, red start dot) and write the 4 sight words;
  - the word family with its 4 pictures and dotted words;
  - "I read my words to a grown-up": Mon to Fri boxes and a grown-up line.
  - Each week page has a "Take-home sheet" panel with "Print this week's sheet"; Worksheets > Whole packs has "Take-home sight words" (25 weeks, A4 and A5). src/topics/sight-sheets.js is generated. Re-run the script, then tools/art/worksheet-previews.py, when sight-words.js or a family picture changes.
  - **Port to Insects and Plants:** sight-words.js is shared, so copy the script, change APP and the pictures come from their own sight-word-pictures.js.
- **Weekly readers Books 1–5 ready (6 Dec, StoryLoom readers session):** storyloom src/book/readers/reader-01..05.js (a0fcfa2), storyloom-books readers/book-01..05.json (db23335); check-readers passes. Next here: wire them into the week page Book panel and Media > Books, then port to Insects and Plants. Book 6 not written yet.
- **Books (StoryLoom reports the owner agreed a plan, 6 Dec):** StoryLoom draws and writes pilot versions in plain ink; the owner's wife redraws and rewrites them later. First the 25 weekly readers (one shared set for every app, 5 levels of 5; cast Sam, Pip, their dog Rex, Mum and Dad; book N uses only wordsUpTo(N) plus names and a few picture words, checked by a script in storyloom-books). Theme books for Mammals, Insects and Plants come after. Delivery: StoryLoom's Ludimi export (book/ludimi.js: id, title, summary, cover, pages with picture, text, question, adultNote). StoryLoom will say when Book 1 is ready; then wire it into the week page's Book panel and Media > Books, and port to Insects and Plants.
- **Sight words listen check: done 6 Dec.** the, Mr ("Mister") and Mrs ("Missus") were right. **a** now says "uh" as in "This is a dog" (owner): an exact-line rule in tools/voice/pronunciation-fixes.json, one clip re-recorded, the old clip removed. Sent to Insects and Plants. Insects done (f74b283, not pushed). Plants done (7e06cb6, not pushed); it found its Mr/Mrs rule never ran ( saved as backspace bytes), fixed it and re-recorded Mr and Mrs (not pushed).
- **Port note sections 4 and 5** (dadf034) sent to Insects and Plants: take-home sheets and the repeated-subject swap. Plants done (cbe886c, ludimi-video-production b36ddfb, not pushed): sheets, print panel, Worksheets card; potato was in 3 lessons, so Fruit or vegetable? now uses a beetroot (-lesson-v2); npm test 56/56.
  - **Insects done (fa32563, not pushed):** sheets, print panel and Worksheets card; 71/71 tests. Only 4 family pictures are on its main, so other cards print the word alone until its family art branch merges. Repeats: woodlouse in 4 lessons; ant, ladybug and butterfly in 3. Swaps change narration, so they wait for the owner's okay on new lines (candidates in Insects HANDOFF).
- **Books:** can't be finished before a push: StoryLoom plans with the owner first, art is hand-drawn and the owner writes the text.
- Checks: npm test 83/83, check, build, browser 27/27, homeward 8/8, layout no overflow. **Pushed 6 Dec (owner).**

## To do at home (owner, 2 Dec 2026)
1. **DONE 5 Dec (5948c2b in ludimi-video-production, not pushed; mammal-kit-briefs left untracked):** Commit the storybook and lesson working files in E:/Projects/ludimi-video-production:** the storybook scripts (06-automation/storybook/m-*-A.js), the lesson JSON (04-scripts/mammals-lessons/*.json) and the renderer (06-automation/mammals-lessons/render-mammals-lesson.mjs). Commit only those files, carefully, because another session runs Flow jobs in that repo.
2. **DONE 5 Dec: the CDP helper is now tools/test/cdp.mjs, imported locally.** Was: **Make the browser test runner work on any PC:** tools/test/run-browser.mjs imports its CDP helper from E:/Projects/Codex/hunt-club/docs/deck/tools/cdp.mjs, which only exists at home. Copy the helper into tools/test/ and import it from there. (On the work PC on 2 Dec the suites were run in the built-in browser instead: browser 27/27, homeward 8/8, layout clean.)
3. **Tonight, tell StoryLoom: redesign the theme books (owner, 2 Dec 2026).** Media > Books is "coming soon" in Mammals and Insects; Plants has 3 simple books (7, 3 and 5 pages, with a Hear page). Ask the StoryLoom session to redesign the books for all three themes, drawn and narrated in the style the Books repo (Prim0-sudo/storyloom-books, C:/Users/User/Documents/Claude/storyloom-books) made for StoryLoom. Settle with StoryLoom first: that repo's rule is hand-drawn art only, no AI images, and the owner writes the story text. Once the books exist, wire them into Media > Books here (Plants' book reader is the model: src/topics/books.js there). Comparison: docs/THREE-APP-COMPARISON.md.
   **Also tonight: the weekly reader series (owner, 2 Dec).** The new Weekly sight words section (below) has a slot for one book a week, 25 in all, our own series in the spirit of Peter and Jane but with our own characters and text. Ask StoryLoom to plan it with the same rules (hand-drawn, owner writes the text, Heart narration). Each book may use only words taught up to its week: `wordsUpTo(week)` in src/topics/sight-words.js, plus names and simple decodable words the owner agrees. Suggest a small checker script in the books repo that fails a book using a word not yet taught. Group the 25 in 5 levels of 5.
4. **Sight words recorded: DONE 4 Dec 2026, on the work PC.** Kokoro is now installed outside the repo at C:/Users/User/Documents/Claude/tools/kokoro-voice (model in model-cache). Run with KOKORO_INSTALL, KOKORO_MODEL_CACHE and FFMPEG (C:/Users/User/AppData/Local/Microsoft/WinGet/Links/ffmpeg.exe) set: 189 clips made, 3,350/3,350 lines recorded. Owner: listen to Mr, Mrs, a and the in Weekly sight words; add a pronunciation rule if one sounds wrong.
5. **Paint the 91 word-family pictures, one Codex batch at a time:** briefs in docs/word-art-redo/2026-12-02-sight-families/BRIEF-batch-1..4.md (generator make-briefs.mjs; Mammals subjects where a word fits, else generic). Install each batch like the 28 Nov phonics pictures (into assets/topics/mammals/phonics-pictures/, WebP twins), then add them to src/topics/sight-word-pictures.js. Until then those cards show the word only, which the no-blanks rule does not allow for long. **DONE 5 Dec (home PC): all 4 batches installed (91 pictures); every one of the 100 family words now has a picture.** install each batch with `python -I tools/art/install-family-art.py <batch folder>` (fits, copies to phonics-pictures/ and adds the map entries), then `python -I tools/art/png-to-webp.py`.

## Pixels: Save picture and printable sheets; port note sent (5 Dec 2026, owner)
- Pixels has **Save picture**, like Colour. It downloads a PNG of the picture as it is: coloured squares in colour, the rest as numbers.
- The six pixel pictures are a printable **Colour by number** pack, made by `python -I scripts/create-pixel-sheets.py`:
  - A4: one picture per page with its colour key.
  - A5: two to a sheet.
  - It is in Worksheets > Whole packs and is the "Print them" card at the end of the Pixels list.
  - Re-run the script, then `tools/art/worksheet-previews.py`, after changing a picture. A test catches a stale pack.
- **Port note:** docs/PORT-NOTE-2026-12-05.md lists every 4–5 Dec change. It was sent to the Insects and Plants sessions to make in their own apps.
- **Blueprint:** the same changes were added to docs/BLUEPRINT-DELTA.md ("Added 4–5 Dec").
- Pushed 5 Dec (6de1c53).

## Parity and cleanup (5 Dec 2026, owner)
- **Insects parity done** (25e2829, 2cdfd75, not pushed). Insects added three games ported from Mammals (Home Before Dark, Who Will I Be?, Dragonfly Dash), with code-drawn art until its Codex art lands. Insects also found that Mammals Home Before Dark Medium could not be won (about 108 s needed, 100 s of light); Mammals Medium is now 130 s.
- **Plants parity done** (5cf2b9d, 078589b, not pushed). Plants added the Look C bands, the back arrow and the Songs tab. Still different, waiting on the owner: Plants has 3 games without painted stages against Mammals' 6.
- **Phone home menu fixed in Mammals** (ccaa8cc). Plants flagged it. Tile pictures keep a real height, and the menu scrolls at 640 px or less. Sent to Plants and Insects. Plants copied it in 34851d1 and also hid picker progress and score like Mammals. Insects copied it (25e2829). Insects also found the same squash in the phone Games and Arts & Crafts menus; Mammals fixed that in 779a74a and the fix was sent to Plants.
- **Art:** Codex kit batch 6 (lamb, squirrel, otter: 15 pieces) was started on 5 Dec. Its brief is in ludimi-video-production/03-video-planning/mammal-kit-briefs/mammal-kit-batch-6-codex.md. Batch 7 (Arctic fox, polar bear, cheetah) and the Bat or bird? pictures come next.
- **Owner:** Insects and Plants still lack the newer Mammals layout and features.
  - The 4-5 Dec port note was too narrow.
  - The animated landing scene, the education games with painted planes and other earlier Mammals work never went across.
- **Insects and Plants:** both sessions were briefed on 5 Dec for a full screen-by-screen parity pass against the local Mammals repo, using BLUEPRINT-DELTA.md.
- **Ludimi Web session:** asked to clean out the old pinned builds and pages.dev links and the stale cached app. game-releases.json pins old immutable builds.

## Video plan: 13 storybooks, 13 lessons (5 Dec 2026, owner)
- **Owner's standing rule:** Mammals is the blueprint, and every Mammals fix goes to Insects and Plants too.
- **The plan:** docs/VIDEO-PLAN.md.
  - All 7 storybooks and all 11 lessons stay. The 8 retired concept videos stay retired.
  - New storybooks, each about one animal: lamb, squirrel, otter, Arctic fox, polar bear cub and cheetah cubs.
  - New lessons: Bat or bird? and Mammals through the year.
  - Scripts, art and renders are made at home.
- **Scripts drafted on 5 Dec in docs/NEW-VIDEO-SCRIPTS.md, waiting on the owner's okay.**
  - The 6 storybooks have 12 lines each.
  - Bat or bird? has 18 scenes. Its JSON is docs/lookalikes/lesson-2-bat-bird/script.json, and it needs 13 new Codex pictures.
  - Mammals through the year has 16 scenes, all with existing pictures.
  - The machine copies sit uncommitted in ludimi-video-production (narration-lines/m-{lamb,squirrel,otter,arctic-fox,polar-bear,cheetah}-A-storybook-lines.json and mammals-lessons/mammals-through-the-year.json).
  - None of the scripts has been test-rendered yet.
- **Owner okayed the 8 scripts and said "start art" (5 Dec, evening).**
  - Kit batches 6 and 7 are done and approved.
  - The 6 storybook scenes are written: ludimi-video-production/06-automation/storybook/m-{lamb,squirrel,otter,arctic-fox,polar-bear,cheetah}-A.js plus .html, each checked on a contact sheet. They were rendering with mk.sh at 22:22.
  - **Mammals through the year is rendered:** exports/mammals-lessons/mammals-through-the-year-lesson-v1.mp4, 98 s.
  - **Bat or bird?:** Codex art is in docs/lookalikes/lesson-2-bat-bird/art/ (brief: BRIEF-art.md here). 12 of 13 pictures were done at 22:25; flying-squirrel was last.
    - The render config is 04-scripts/mammals-lessons/bat-or-bird.json. Its pictureDir includes lesson-1's art for child-hand-xray.
  - **Done on 6 Dec, early hours:**
    - All 8 videos are rendered, checked on contact sheets, copied into assets/media and listed in src/topics/story-videos.js. Videos now has 13 storybooks and 13 lessons.
    - Bat or bird? runs 3 min 9 s.
    - Storybooks were re-encoded with crf 23 and a 4 Mb/s cap, about 15–16 MB each.
    - Two fixes before the final render:
      - Squirrel: the winter beat now shows the squirrel searching, and the snowflakes are visible.
      - Polar bear: the dig beat is a wider shot, so the cub is no longer cut off and the light rays show.
    - Lesson: the Arctic fox render hung when a contact-sheet check ran at the same time. **Run only one headless Chrome job at a time.**
    - **New deck:** "Bat or bird?" in Media > Presentation, 12 slides (`batBirdPresentation` in scripts/create-presentation.mjs). `lookIsIt` now takes an `other` group ("fish" or "bird"). The 13 pictures were copied into assets/presentation/.
  - **Still to do:**
    - the owner watches the videos;
    - committed 1c7e5fe here and 6a0fd74 in ludimi-video-production. **Mammals pushed 6 Dec (owner said push)** after npm test 83/83, check, build, browser 28 PASS, homeward 8/8, layout no overflow. ludimi-video-production is not pushed (house rule);
    - **Port note sent 6 Dec:** docs/PORT-NOTE-2026-12-06.md went to the Insects and Plants sessions.
      - **Insects replied (a071525, not pushed):** its scripts are ready in the Mammals format:
        - 7 storybooks of 12 lines each: dung beetle, bee's first flight, pond skater, stag beetle grub, wasp at the picnic, stick insect and firefly;
        - Ant or spider?, 17 scenes, with a Codex brief for 8 pictures;
        - Insects through the year, 17 scenes.
      - **Owner:** Insects is holding its art and renders until you okay the Insects wording.
      - **Plants replied, port done.** Commits: Plants bb7456d and ludimi-video-production 3177eaf (Plants files only). Nothing pushed.
        - Added the Fruit or vegetable? lesson and deck (10 Codex pictures).
        - Added 4 storybooks: Dandelion, Carrot, Cactus and Pumpkin. Plants now has 13 storybooks and 12 lessons.
        - Its checks pass, npm test 56/56.
        - Still open: Plants We Use, which needs Codex art batch 2.
- **Insects and Plants:** both sessions were briefed on 5 Dec. Each will do the same split, write its own VIDEO-PLAN.md, plan a lookalike lesson and check the 4–5 Dec port note. Status: waiting on their replies.
  - Insects done (ae40c09, not pushed): 6 storybooks, 11 lessons, 9 retired; its plan adds 7 storybooks and 2 lessons, including Ant or spider?. Plants done (6555574, not pushed): 9 storybooks, 11 lessons, 6 retired; its plan adds 4 storybooks plus "Fruit or vegetable?" and "Plants we use".

## Videos: only lessons in Narrated lessons (5 Dec 2026, owner)
- Owner asked why storybook-style videos sat in Narrated lessons. **Mammal or Not?** is retired (What is a mammal? and Dolphin or shark? teach the same clues; file kept in retiredVideos). **Who's Awake at Night?** moved back to Storybook videos as the one three-animal story. Videos now shows 7 storybooks, then 11 lessons. Not pushed.
- Count: the 1 Dec plan made 15 storybooks; 8 are now retired (they repeated a lesson), so 7 show. Redoing the retired ones as one-animal stories (in ludimi-video-production) is still on the home list; waiting on the owner.

## Mammal or lookalike? lesson plan (5 Dec 2026, owner)
- Owner asked for teaching material showing why a whale is a mammal and a shark is not, beyond "breathes air, feeds milk". Plan in docs/LOOKALIKES-PLAN.md: Dolphin or shark? pilot (tail, breathing, skin, flipper bones, babies, warm or cool), a narrated video plus a matching deck, then bat/bird, seal/penguin, pangolin/lizard, platypus.
- **Owner said yes to the pilot (5 Dec).** Step 2 started: Codex art brief docs/lookalikes/lesson-1-dolphin-shark/BRIEF-art.md (13 new studio-photo pictures; the dolphin, shark, orca and manatee word pictures are reused). Output in art/ there, with a contact sheet for the owner. Owner approved the sheet (5 Dec) with the dolphin tail redone smooth (BRIEF-fix-1.md, done). Script draft: script.json and script.md there (new `compare` scene type, two pictures side by side; the renderer in ludimi-video-production needs it before rendering). Owner okayed the wording and asked to trim it (5 Dec): the teeth fun fact and the manatee question are out. **Video rendered** (3 min 38 s, 5.9 MB): ludimi-video-production/exports/mammals-lessons/dolphin-or-shark-lesson-v1.mp4 with poster and .vtt, from 04-scripts/mammals-lessons/dolphin-or-shark.json (a copy of script.json here). The renderer there gained a `compare` scene (two cards with DOLPHIN/SHARK tags, the tails rock up-and-down and side-to-side on the Try it! scene) and `pictureDir` (transparent PNGs from this repo, flattened onto the card colour). Those files are untracked in that repo, like the other lesson files; nothing committed or pushed there. The side views reuse the vocabulary dolphin and shark (the shark is a blacktip, while the Codex close-ups are great-white grey; the script just says "shark"). Owner watched it and said add both (5 Dec):
  - **Video in the app:** assets/media/dolphin-or-shark-lesson-v1.mp4 (+ poster, .vtt), last in Narrated lessons (src/topics/story-videos.js, 13 lessons now).
  - **Deck:** a third deck in Media > Presentation, "Dolphin or shark?" (12 slides, `lookalikePresentation` from scripts/create-presentation.mjs, after the Start here code). Same clues and order as the video. Each clue slide asks a question; the answers pop one card per click, so the class votes first. Then the answer, orca and tuna "mammal or fish?" checks, and a recap. The 14 new pictures were copied into assets/presentation/*.jpg (trimmed, on white, 640 px). Speaker notes on every slide.
  - Checks: npm test 83/83, check, build, browser 28 PASS, homeward 8/8, layout no overflow; the video loads in Videos (3:38, captions) and every slide was viewed at 1920 × 1080.
  - **Pushed 5 Dec (f3b5e59)**; live with the next 6-hourly auto-release. Next, if the owner likes the pilot: Lessons 2–5 the same way (bat/bird, seal/penguin, pangolin/lizard, platypus).

## Narrated lessons moved into Media > Videos (5 Dec 2026, owner)
- Owner: narrated videos are not narrated presentations. Videos now shows two playlists, Storybook videos (6) then Narrated lessons (12); Presentation keeps only the two slide decks. The 7 retired storybooks (story-videos.js `retiredVideos`) are still off the list; owner asked why Videos had only 6, the answer is the 4 Dec story-vs-concept split. Pushed 5 Dec.

## Colouring moved into Draw, Trace & Colour; tracing sheets into Worksheets (2 Dec 2026, owner)
- Arts & Crafts cards are now **Worksheets**, **Draw, Trace & Colour** and Crafts. The standalone Colouring page and its blank page are gone (owner: no redundant pages).
- Draw, Trace & Colour has two tabs: **Draw & Trace** (as before) and **Colour** (levels plus My pictures). Ready-made line-art pictures get every tool including Fill. My pictures, and the "Colour it in" button on the finish row after a trace or Draw my own, give the brushes only, with no Fill, because hand-drawn lines have gaps.
- Worksheets holds the worksheets and the **Tracing sheets**, which moved out of Media > Printables. A single A4/A5 switch covers both. Media keeps the flashcards and sound mats.
- Code: src/core/colouring-view.js now exports ColourBoard and WorksheetsView; draw-trace-view.js holds the Colour tab, colourSource() and colourIn(). The card art (card-arts-sheets.webp) is unchanged; it may want a worksheets picture.
- **Insects and Plants still use the old layout.** Port this change there if the owner wants them to match.
- Checked: npm test, check and build passed; browser 29 pass lines, homeward 9; layout showed no overflow. Pushed (1616167).

## Owner list of 4 Dec 2026 (all done, pushed 5 Dec to 6de1c53)
- **Homeward Trail:** the keyboard is always at the bottom, full width; the picture and the trail scene share the rest (side by side on wide screens, stacked on upright ones). No empty feedback strip under the keyboard.
- **Flip card backs:** a savanna card in CSS (paw prints, cream frame, the number in a gold-edged diamond).
- **Field Basket:** the basket fills the stage on a sunny grass patch, bigger chips, the animal rises higher; the reading card puts the animal big on the left on wide screens.
- **Media > Printables is now Flashcards.**
- **Videos and Narrated lessons:** one big player with the list of titles beside it (below it on upright screens). Tap a title and it plays; Play all (on by default) moves to the next one when a video ends; captions and Download stay. Skipping back failed because scripts/serve.mjs did not answer byte-range requests; it now does (206). The live host was not checked for ranges.
- **Story vs concept:** Videos keeps the six one-animal stories (cat, joey, hedgehog, whale, badger watcher, badger year). Mammal or Not? and Who's Awake at Night? moved to Narrated lessons (12 now). Seven concept videos that repeat a lesson are off the lists as retiredVideos in src/topics/story-videos.js (files kept, still checked): What Is a Mammal?, Where Is My Mum?, Who Eats What?, Home Before Dark, Run Swim Climb Fly, Hide and Stay Safe, Hot Places Cold Places. To do at home: redo them as one-animal stories in ludimi-video-production, or delete the files.
- **Start here deck:** now matches the narrated lesson: four clues in its order (hair or fur, a backbone, lungs to breathe air, babies drink milk) plus a bonus clue (a warm body). Clue 3 shows the lungs picture, not a dolphin blowhole. Shark answer says gills and no fur, as the lesson does. Fixed in scripts/create-presentation.mjs and regenerated (the whole-topic deck is unchanged).
- **Education game backgrounds:** Check-up, Home Before Dark and Nursery Round-up had no scenery (the other three do). The code is ready: SCENES in src/topics/painted-art.js lists two planes per game, and all three views mount them behind the play pieces once the ids are in READY (checked with stand-in pictures). Codex painted all three (briefs docs/game-art/JOB-scenery-*.md, originals in docs/game-art/originals/scenery/education/) and they are installed as WebP in assets/painted/games/scene-*-back/front.webp and listed in READY. Check-up crops its room around the mat (78%) so the visitor stands on it at any width; on upright screens the room is drawn smaller from the top with plain floor colour below. Checked at PC, tablet and phone; Home Before Dark still darkens. Pushed 4 Dec (790bb0a..85cc8f2).
- **Home Before Dark:** owner option 1. Easy and Medium send one animal at a time; Hard sends two at once (it was three). The rules text follows SETTINGS.
- **Home Before Dark, later the same day:** the trail always runs top to bottom (it was left to right on wide screens), homes along the bottom. An animal at the wrong home walks back only as far as the first arrow, turns there and follows the arrows as they stand; it never goes back to the start.
- **Family picker (Meet the Mammals):** each section is a column (Cats, dogs & cousins; Small mammals; ...) with its families listed under it as the usual picture cards stacked under it (the owner found the small rows too hard to see); All Mammals sits above. Two group columns on phones. Flip the Tiles picking still works. Other Animals keeps its cards (no sections).
- **The last 7 items, done 5 Dec (home PC), pushed 5 Dec.** The owner's full wording is only on the work PC; these follow the short names above.
  - **Phonics tile size:** the seven Phonics & Sight Words tiles sit four across then three centred, like the Games menu, all on one screen at PC size (look-c.css).
  - **Sight words polish:** each word is spoken in a sentence, "The word is in." (198 new Kokoro clips; Kokoro said single words badly); the tapped card glows while it speaks; the week arrows are hidden, not greyed, on weeks 1 and 25; Find the word flashes green before the next word.
  - **Reading highlight sync:** tools/voice/reading-timings.mjs finds the real gaps in each Listen & Read clip with ffmpeg and writes src/audio/reading-timings.js (386 sentences). Run it again after recording new reading clips.
  - **Worksheets packs:** picture cards showing page 1 of each PDF (assets/printables/previews, made by tools/art/worksheet-previews.py with Poppler pdftoppm), a level badge, Open and Download. Whole packs first (All worksheets, Tracing Easy/Medium/Hard), then single sheets. The repeated "Worksheets" heading is gone. Rerun the previews script when a worksheet changes.
  - **Colour wheel:** the colour popout (Colour board and Draw my own) puts the bright colours round a ring in rainbow order with the chosen colour big in the middle; browns, greys, black and the rubber sit in a row below. GSAP fans the swatches out on open, none with reduced motion (src/core/colour-picker.js).
  - **Pixel colouring:** a third tab, **Pixels**, in Draw, Trace & Colour: six colour-by-number mammals (pig, mouse, fox, rabbit, whale, hedgehog) in src/topics/pixel-pictures.js. Pick a numbered colour, tap or drag; a square takes only its own colour (a wrong one wobbles). Finishing gives a bounce, confetti and the word. Code: src/core/pixel-view.js. Insects and Plants could take the same view with their own grids.
  - **Mask worksheet:** "Make a fox mask" (Medium), life size on A4, eye and string holes dashed, colour guide and steps; also in the All worksheets pack (now 8). Insects and Plants each need their own mask sheet.
  - Checks: npm test 82/82, check, build, browser 27/27, homeward 8/8, layout (see below).

## Flip the Tiles: pick to 10 words (2 Dec 2026, ported from Insects 66e955d)
In the family picker a tap now toggles a family, and Play waits for 10 words; Top up fills a short pick from All Mammals. Tile pictures are bigger. On phones Top up and Play sit side by side. The browser test picks Sea cows (4), tops up, then plays the Cat family.

## Weekly sight words (2 Dec 2026, built, not committed)
Owner's class plan: 4 sight words and 1 word family a week for 25 weeks (the First 100 high frequency words in order), and a reader book each week. Phonics & Sight Words has a seventh tile, Weekly sight words, centred under the other six.
- **Data:** src/topics/sight-words.js holds the 25 weeks and is meant to be identical in every app; src/topics/sight-word-pictures.js holds this app's family pictures (9 so far).
- **Week list:** 25 tiles (words, family, a tick for weeks the class knows, "Up next" on the first one not ticked). Ticks are kept on the device in progress prefs (sightDone).
- **Week page:** the 4 sight words as big tap-to-hear cards; Find the word (8 turns, hear a word and tap it among this week's words and 2 earlier ones; with sound off it shows "Find: X"); the word family with start and ending in two colours; Book N "coming soon"; "The class knows week N" tick.
- **Without a recording** a word shows "Read it together" instead of playing.
- **Next:** record the words, paint the pictures (To do at home 4 and 5), the books (item 3), take-home printables later (Python, home PC), then copy the section to Insects and Plants.

## Three-app comparison follow-ups (2 Dec 2026)
Owner: "do all of those" (docs/THREE-APP-COMPARISON.md). In Mammals: Knowledge has a Hide question picture toggle beside Hide answer pictures (they stack in the heading when both show; the picture area hides with visibility so nothing moves). The flying-bugs code left over from Insects is gone (flying-bugs.js and .css, LANDING_SPOTS/spotsReady, the validator line, the build exclusion). docs/MASTER-BLUEPRINT.md (v4.2) is marked superseded. The reading speed slider, How to play and Draw my own were already here. Books go to StoryLoom (item 3 above). Insects and Plants were sent their own gap lists.

## Work PC pull (1 Dec 2026)
main is pushed with the craft paintings (fdc020a and this note). On the work PC: `git checkout main`, then `git pull`. That brings about 55 MB of new art (assets/crafts plus the PNG originals in docs/craft-art). Then `npm test`, `npm run check` and `npm run build`. The browser suites need `node scripts/serve.mjs` running first. Local-only branches (art/bat-extras, art/otter-scenery, audit/image-audit-2026-11-26, landing/savanna-round3-alt) are old saved work and are not needed. Codex and the voice tools use paths on the home PC (Codex under %LOCALAPPDATA%\OpenAI\Codex\bin), so check them before running art or narration jobs at work.

## Storybooks and mini-lessons (1 Dec 2026, wired in and pushed 2 Dec)
Owner said "Yes, wire them in". src/topics/story-videos.js now lists 15 storybooks (Media > Videos) and 10 narrated lessons (Media > Presentation > Narrated lessons). 75 files in assets/media (187 MB): storybooks re-encoded to 6–18 MB (badger year is the largest at 18 MB), lessons 3–7 MB, each with a poster and .vtt. Checks: npm test 75/75, check, build, browser.html 27/27, homeward 8/8, layout no overflow; all 25 videos load in Media.
Owner spotted (1 Dec): the `webbed-feet` word picture (assets/presentation/webbed-feet.jpg and the word art) shows an otter with three front paws and a duck foot. The lesson now uses the plain otter picture instead, and the word art was then repainted the same night (Codex brief docs/word-art-redo/2026-11-22-new/BRIEF-fixes-2.md, delivery fixes-2/): take 1 (fixes-2/, a raised hind foot) looked backwards to the owner, so take 2 (BRIEF-fixes-3.md, fixes-3/) is installed: an otter in three-quarter front view, all four feet planted with toes forward, webbing showing between the front toes. Installed with install-word-art.py; WebP twin, the slide picture and the 8 flashcard PDFs that show it (all and body packs) remade, and its body-part arrow (partPointers in src/topics/mammals.js) moved to the near front foot, [44, 82, 180]. No worksheet or sound card uses it.
Making notes below.

### How they were made
Owner picked "First 14, badgers" (#15 Hedgehog Hoglets dropped). All made in E:/Projects/ludimi-video-production (untracked there; another session runs Flow jobs in that repo, so commit only the storybook/lesson files, carefully).
- 14 storybooks, about 34 s each, rendered to exports/m-<id>-A-storybook/: whiskers, joey, mum, who-eats, home-dark, moving, night, hide, hedgehog-sleep, hot-cold, mammal-or-not, what-mammal, watcher, whale. Scripts: 06-automation/storybook/m-*-A.js.
- Journey video "A Year with the Badgers" (m-badger-year, 63.7 s, one sett cutaway through the seasons, season badge top right): exports/m-badger-year-A-storybook/.
- 10 narrated mini-lessons, two think-and-answer moments each: 04-scripts/mammals-lessons/*.json, renderer 06-automation/mammals-lessons/render-mammals-lesson.mjs (Insects renderer with the Mammals palette), output exports/mammals-lessons/<id>-lesson-v1.mp4.
- Wiring steps used (for remakes): re-encode under 25 MB (`-c:v libx264 -crf 23 -maxrate 4M -bufsize 8M -c:a copy`), copy mp4/poster/vtt to assets/media as story-<id>-v1, entries in src/topics/story-videos.js. The working files in ludimi-video-production (scripts, lesson JSON, renderer) are still uncommitted there; commit them carefully, as another session runs jobs in that repo.

## Start here: What is a mammal? (1 Dec 2026)
Owner noticed there was no natural progression: teachers jump into the words before children know what a mammal is. A short 14-slide intro deck now comes first: Start here, animals come in groups, five clues (hair or fur, babies drink milk, breathes air, a backbone, warm-blooded), most babies are born (platypus lays eggs), five "Is it a mammal?" votes (whale, bat, penguin, shark, person; the answer pops on the next click), and a recap. It is generated by scripts/create-presentation.mjs as `introPresentation` in src/topics/presentation.js (the full deck is unchanged, 147 slides). Media shows a pinned Start here card above the tabs; Presentation has a Start here / Whole topic picker and remembers the slide per deck (src/core/media-view.js, src/styles/media.css). Checked at 1280x800 and 390x844. Insects (insect, minibeast, arachnid) and Plants decks are still to do.

## Themed More Topics tile (1 Dec 2026)
Owner: each topic needs its own design, not the Plants one. The tile is now a safari signpost: LUDIMI carved on a wooden plank, three blank arrow boards (leaf, ladybird, wave), a meerkat on top, a giraffe peeking in, paw prints in savanna grass. Brief and original: docs/menu-art/2026-12-01-more-topics-b. The first take (Plants layout with a squirrel and hedgehog) stays in docs/menu-art/2026-12-01-more-topics, not used. Trimmed to 800 wide in assets/topics/mammals/menu/home-more-topics.png/.webp; the old book-stack tile is kept as docs/menu-art/originals/home-more-topics-plain-v1.png.

## Knowledge & Safety: Hide answer pictures (1 Dec 2026)
Owner asked so older children must read. Knowledge and Staying Safe questions whose answers all have pictures now show the same Hide/Show answer pictures toggle as Which one is it?, in the heading left of Listen (under the title on phones). Hidden, the answers show bigger words only. The choice holds for the rest of the round. Code: answersToggleButton() and bindAnswersToggle() in src/core/game-engine.js (shared with identify), styles in src/styles/shell.css. Insects ported it (0679234, 1 Dec). Plants already had its own Show answer pictures switch on Knowledge; the owner said to leave Plants as it is.

## Start here tonight (30 Nov 2026): what Mammals still lacks against Insects

Compared file by file with Insects (pulled 30 Nov, af8c1eb). Everything else matches or goes further (6 topic games against 3, the safari landing).

1. **Storybook videos and narrated mini-lessons: DONE 1 Dec 2026** (15 storybooks, 10 lessons; see the section at the top). Was: **(the big one). Owner, 30 Nov: do these LAST, after every other change, so they never need redoing.** Insects: 15 storybooks in Media > Videos and 11 lessons under Presentation (78 files in assets/media). Mammals: none, `src/topics/story-videos.js` is empty. Made in Prim0-sudo/ludimi-video-production (see item 12 below). A session card "Mammals storybook videos and mini-lessons" was proposed with the full brief.
2. **Craft step paintings: done and pushed 1 Dec 2026 (fdc020a; whale steps 4a6acfb).** Codex painted all 6 crafts (36 pictures: finished craft plus 5 steps each), one craft per batch. Briefs and originals are in docs/craft-art/2026-11-30-crafts (generator: docs/craft-art/make-briefs.py; runner: docs/craft-art/run-codex.sh). They were trimmed to 1024 wide WebP in assets/crafts/, and `art: true` is set on every craft. No printable shows crafts, so no media rebuild was needed. Check images: docs/craft-art/crafts-screen.jpg and step-screen.jpg. Whale fixed 1 Dec: the fold step could not make a side-on whale, so the steps now read: draw a big whale; cut it out plus a small flipper from the scrap; glue the flipper and draw an eye and smile. Codex batch 5b (BRIEF-batch-5b.md) repainted steps 1 to 5 with no fold; they replace paper-whale-step-1..5-v1.webp in assets/crafts (alpha-trimmed, 1024 wide). The finished picture is unchanged.
3. **Insects 28-29 Nov shared fixes: DONE and pushed 30 Nov (10998ac).** Ported from Insects 04dc011 and 94af9f2 and checked headless at 768 x 1024: colour button one width (10rem); the games' green button on .button, popout close, Arts and phonics primary buttons; Draw & Trace and Arts & Sheets four across in three rows; phonics tiles keep their width; word copy one height and the magnifier bottom right; sort picture fits its frame; Activities tiles capped at 290px; Hide middle picture keeps its space. Skipped: the smaller Explore emblem (the meerkat painting fills the whole circle here), the Insects-only tile picture nudge and the Insects-only content.
4. **Landing on a phone: DONE and pushed 30 Nov (10998ac).** The lions rest below the road on phones (item 13 below). 1 Dec: portrait screens now line the painting up at 93% (was 90%) so the leopard is whole on phones, and the buffalo moved along the north shore to (585, 292) so 4:3 tablets (1024 x 768) show it whole. The leopard is off the right edge at 4:3 (not cut, just out of view).
5. Same as Insects, not gaps: Books and Songs say coming soon in both apps.
6. **Sort It icons painted: DONE and pushed 30 Nov (4e68020).** The eight drawn symbols (tick, cross, land, water, home, food, body, move) are now Codex paintings in assets/painted/sort/*.webp (384 px), wired in `src/topics/sort-icons.js`; brief and sheets in docs/sort-icons-2026-11-30. Objects only, never animals or answer words (owner rule, 19 Nov). Owner, 30 Nov: "Just the icons first, I'm not sure about the families" — the which-family sort is unchanged.
7. **Vocabulary redesign (owner agreed 30 Nov; owner said "make the best choice" on the 5 questions; DONE and pushed 30 Nov, a732072).** Decisions are in docs/VOCABULARY-PLAN-v2.md. Done so far: 70 renames (ids kept via `keptIds` in mammals-words.js), 25 families in 5 sections (second round, owner agreed 30 Nov: hippos join the pigs, egg-layers join the pouched mammals, 21 more species so every card has at least 5; sea cows stay at 4 because only 4 exist; batches 9-10) (families.js `familySections`, scrolling picker in game-engine familyPicker), every animal has a kind label (kind-of.js), 141 look-alike pairs, collections and Level 3 (curriculum.js), sound plans for all names, phonics CVC keeps "cat/dog/rat/bat" (`CVC_READ` in word-practice-view.js). Pictures: Codex batches in docs/word-art-redo/2026-11-30-species (briefs from tools/art/make-species-briefs.py, data in tools/art/species_v2.py); each batch is checked on its contact sheet, installed with install-word-art.py + png-to-webp.py, then `python -I tools/art/apply-species-v2.py rows <alts.json>`; batch 2 also needs `apply-species-v2.py squirrel` (grey squirrel) and SHOWS tail/climb in look-alikes.js → red-squirrel. **Status 30 Nov evening:** all 21 pictures of batches 9-10 installed (374 words, 188 mammals); narration recorded (3,158 clips, 508 unused old clips removed); npm run check, build and the browser suite pass; npm test 74/75, the one failure is the Media test because flashcards and slides are not rebuilt yet. **Media rebuilt 30 Nov (owner: "start media"):** 44 flashcard packs (largest 22.3 MiB), 147 slides with 384 pictures, 112 sound cards, the four sound mats, the worksheets; npm test 75/75. Check image docs/word-art-redo/2026-11-30-species/flashcards-check.png. Homeward Trail browser suite: fixed 30 Nov (8/8). Its short test word was cat, which became "house cat"; the tests now use cow. **Word pictures 8% smaller (owner, 30 Nov):** animals touched the edge of tight frames (the puma's paw and tail), so every word picture is now 88% of its square instead of 96% (`MARGIN = 62` in tools/art/install-word-art.py; existing pictures re-fitted with tools/art/refit-word-art.py, WebP twins rebuilt). Owner rules: never a generic name (no "cat, dog, fox, rat, mouse, whale"): always a named species or "house cat", "common rat"; nothing common missing; every kind shown with at least 3 species (e.g. red squirrel + 2 more); all water mammals. Families by group (Cat family, Dog family, Rodents...). Plan and make list: docs/VOCABULARY-PLAN-v2.md.


Mammals is being rebuilt to the Insects benchmark (blueprint v7.0); the gap table is docs/UPGRADE-PLAN.md. Deadline about **30 November 2026**.

## Where it stands

- **Topic Games: the owner approved all six on 24 Nov** ("these are great"), subject to these changes:
  - **Art** (brief: docs/game-art/BRIEF.md): **all done, owner approved and wired in on 24 Nov.**
    - Home Before Dark shows the 12 empty homes (games/homes/), Nursery has the 11 lone babies and the hind, so deer and fawn are back (f22c127).
    - Motion frames (assets/topics/mammals/games/sprites/, drawn by src/core/games/sprites.js): rabbit hop and gallop, fox trot and eagle soar/swoop in Burrow Dash; otter swim in Otter Dive; bat and barn owl flight in Bat Night Hunt. Frame 0 is the still pose before a round and under reduced motion. The bat and owl are anchored by the eye, keeping a fifth of the bat's natural body rise.
    - The Art session (Ludimi group) did the pictures.
  - **Owner, 24 Nov, after playing:** fish heads were cut off in Otter Dive (fixed, f76f719); Bat Night Hunt must not show unlit moths or branches at all (fixed, f76f719); the bat game was a bit plain, so it now has a **beetle** (a cockchafer crosses now and then, 30 points, counts in the streak) and a **dawn flight home to the roost** at the end (owner said "add both"). The beetle is drawn in code and the roost uses homes/roost.webp until Art's scenery lands.
  - **Bat Night Hunt scenery is in** (owner approved, Art fe628f8; wired in after): far trees, near trees and pond strips, the moon, bark branches and two moths. Art's cockchafer and oak roost are in too (owner approved, Art fc23b13): the beetle flies head first with a wing whirr, and at dawn the bat flies home into the hollow of an old oak standing on the bank (narrower on a phone). **Burrow Dash scenery is in too** (owner approved after it reached main in 4206575): far hills, hedge and ground strips, two stones (round and standing), the birch log, the burrow mound and two clouds; the deep soil below the strip on a phone is a gradient from the strip's own colour. Otter scenery comes next on Art's branch art/otter-scenery (Art now keeps unapproved art off main and names the branch to merge).
  - **Scenery next (Art):** the owner wants Codex art for everything still drawn in code in the three arcade games. Brief: docs/game-art/SCENERY-BRIEF.md (strips, objects, four new otter foods: trout, eel, crayfish, swimming frog). Order: bat, dash, otter. Wire each in after the owner approves it; the otter foods need game logic too. Then Art does the teaching scenes.
  - **Voice:** the education games now speak every status line, and tapping an animal, home, baby or mother says its name. All 441 game lines are in src/topics/narration-lines.js, and tests/games-voice.test.js checks them.
    - **Recorded:** the owner picked Heart (af_heart, as in Insects). All 2,257 clips are in assets/audio/heart (49 MB) and the manifest is complete. The headless check finds no missing line in any of the three games at 1366 or 390. Re-run `node tools/voice/build.mjs --make` (in the background, about 50 minutes on the CPU, and it only records new lines) whenever spoken text changes.
  - Code is under src/topics/games, src/core/games and src/styles/games, with a test file per game. Committed locally.
  - **Otter Dive scenery and foods are in** (owner approved, Art 30a0f19; wired in after). The far and near banks, the riverbed (it grows on a phone so the gravel reaches the bottom edge; muddy water browns it), swaying weed strands, the snag (its picture is fitted to the snag's own hit line), the can, bottle and bag, and the stick float on the fishing line. A quarter of spawns are now other foods: trout and eel (20 points), frog and crayfish (15; the crayfish walks on the riverbed). Toasts name them ("Trout! ×2 +40"), and the results say what was caught ("39 fish, 4 trout, an eel and 2 crayfish"). Star marks were re-simulated: easy 200/500/900, medium 250/550/950, hard 200/500/800.
  - **Otter Dive extras (owner, 25 Nov):** the holt at the end is the empty one (games/homes/holt.webp), standing at the far right, and the otter swims into its door. **Air bubbles** wobble up from the riverbed now and then (every 15/13/11 s by level): swim into one and the air is full, so the dive combo lives on. A **mussel** on the riverbed (its own timer, about every 20 s; drawn in code with a soft glow, Art could paint one) gives a 6-second speed burst: faster swimming, a rushing river, snags and litter pushed aside ("Whoosh!") with no life lost. Stars re-simulated: easy 250/600/1050, medium 300/700/1200, hard 250/550/900.
  - **Bat Night Hunt owl on Medium (owner, 25 Nov):** Medium felt easy with only branches, so a slower, rarer owl glides across there too (owlSpeed 0.11 against Hard's 0.15, every 22 s against 16). Medium stars re-simulated: 200/500/850.
  - **Nursery Round-up variety (owner, 25 Nov):** there are 11 pairs and rounds were fully random, so on Hard about half came back. Now the next round takes the pairs the last one left out first: Easy and Medium rounds are all new, Hard brings back one.
  - **Confetti for Plants and Insects:** two side sessions (plants-confetti, insects-confetti) are porting src/core/confetti.js into those repos, committing locally only.
  - **Pushed to 5780329** (otter scenery and foods, confetti, bat extras, tracing). Before that, **7360b66** (bat and dash scenery wired in). Local only: 30a0f19 (Art's otter art), the confetti upgrade, Art's bat extras, tracing, and the otter wiring; push when the owner says so.
  - **New confetti** (src/core/confetti.js): one canvas engine on the GSAP ticker replaces the old DOM confetti for every caller. Two-sided paper that flips and glints, mixed shapes (strips, dots, curly ribbons, paw prints, leaves, stars), gold and silver. Three tiers by count: pop (40 or fewer) is a small burst; cheer (41 to 99) adds two cannons from the bottom corners and a soft pop sound (AudioManager.pop); finale (100 or more) fires a second volley. Results screens fire from the stars (0/1/2/3 stars: none, 40, 75, 120; Topic Games use gold on a new best). Reduced motion: no pop at all, still fading sparkles for cheer and finale.
  - Hard levels end early for a careful simulated player in about half the runs (Bat, Otter and Dash). The owner has played them.
  - Play-test tool (scratchpad; copy it into tools/test if kept): play-arcade.mjs rewrites main.js in flight to expose window.__game, so the game's own botInput drives the real screen.
- **origin/main** has tonight's landing push.
- **Live:** the next 6-hourly Ludimi auto-release carries tonight's landing. Don't hand-deploy.
- **Word art:** all 268 words have pictures; nothing waits.
- **Checks (24 Nov):** npm test 73/73 including narration, check and build pass. The menu cards lost their light corner lines on hover (a7246cb).

## Landing: savanna safari (29 Nov 2026, owner approved and pushed 30 Nov 2026, 0f38d6c)

History: the waterhole (round 2, commit 284a244) was replaced. The owner found round 3 laggy and empty; it is saved on branch `landing/savanna-round3-alt` (commit d10e644, local only). The Little Bug Club template's fireflies, pond glints and pinned sparkles were removed (1a12673). The owner then picked mock-up 1, "safari stop" (docs/landing-art/2026-11-29-scene-ideas/; plan in ANIMATION-PLAN.md there).
- Layer: assets/painted/landing/ground.webp only (3344 x 1882, no canopy). Briefs and sources: docs/landing-art/2026-11-29-safari/ (BRIEF*.md, ground.png, sprites/). It is also the backdrop behind every screen.
- Sprites: one strip per animal in assets/painted/landing/safari/, mounted by src/core/landing-savanna.js from LANDING_SAVANNA in src/topics/painted-art.js. Frames switch with hard steps (no fades). Idlers (elephant, calf, two giraffes, rhino) play scripts of [first, last, fps, hold]. Three zebras and a warthog walk the road right to left; their frame comes from the distance walked (stride), so feet should not slide. The jeep follows, stops with a bounce at `stop`, takes a photo (flash), and drives on, never closer than keepBack to the last animal. Transforms only; sizes change only on resize. One long GSAP tween is the clock, so setHeld and the frame-stepped recorder move everything together. Reduced motion: everything still (group and jeep at `still`).
- **Owner feedback (30 Nov), committed and pushed (c924281, 0f38d6c):** Batch 4 is in (30 Nov 12:16, Codex run from this PC via the Codex app CLI: `(Get-AppxPackage OpenAI.Codex).InstallLocation\app\resources\codex.exe exec -s workspace-write -C <folder> "..."`; re-resolve the path each run, the app auto-updates): lions on their rock at (2330, 1060), the photo strip jeep-photo-v2 (ranger points into the meadow, camera [84, -130]) and the adult giraffe-browse-v2 (owner kept the adult; old giraffe-browse.webp and jeep-photo.webp removed from assets, PNGs stay in sprites/), all wired in (WebPs via ffmpeg libwebp q90). The warthog has a half-size piglet and its path keeps in front of the thin tree. Batch 5 is in and wired (buffalo at (676, 526); leopard on the right acacia at (3058, 725) turned -30 deg via the new `rotate`; cheetah a rover dashing the lower meadow at 900 px/s every ~40 s). The warthog path now runs along the top of the meadow, away from the lions. Batch 6 is in and wired (BRIEF-lion-rock-v2.md): the orange rock became lion-rock-v2, a grey granite kopje on its own dusty sand patch that fades into the meadow (cell 640x340, base 70 px above the cell bottom, so y 1124; its generic shadow is hidden), and the lions sit on it at 1.15x. Later the owner found the rock out of place: it is gone (lion-rock-v2.webp removed from assets, PNG stays in sprites/), and the lions now rest at 0.6 (true to life against the elephant, as is the buffalo at 0.6) in the shade of the small acacia right of the badge (trunk foot (2645, 1150)) on a soft shade patch (acacia-shade.webp, a plain ellipse made with ffmpeg). The playing cub was removed (owner: jerky); batch 7 (BRIEF-lion-cub-rest.md) is in: lion-cub-rest lies between the lioness and the male at 0.6 (lion-cub-play.webp removed from assets, PNG stays in sprites/). Size pass (owner, 30 Nov): every animal scaled true to life against the elephant (measured from the strips' opaque box): calf 0.75, giraffes 1.2 and 1.1 (1.5x the elephant's height), rhino 0.85, buffalo 0.6, lions 0.6, leopard 0.6 (moved to (3049, 709) to keep its branch on the fork), zebras 0.9/0.85/0.87, warthog 0.65 with piglet 0.4 (gap 60), cheetah 0.55. The jeep is at scale 0.8 (1 Dec; wheel 29, camera [67, -104] and the dust offset scale with it). The owner also moved the buffalo on the waterhole's north shore (430, 286). Old lion-rock.webp is still in assets, unused. Earlier: likes the new landing. Done in code: the warthog left the road and trots its own path across the meadow (`rovers` in LANDING_SAVANNA), and the road now runs: the jeep first, with two photo stops (under the open middle, d 1250, then in front of the giraffes, d 3050), then the three zebras at a slower 70 px/s, and only once they have gone the jeep drives straight through again (loop about 85 s). The right giraffe moved to the left of the tree and is mirrored (`flip`), so both browse the same tree. Waiting on Codex: lions resting on a rock in the open middle a trial adult giraffe (`giraffe-browse-v2`) and a photo strip where the child turns to photograph the animals on the far side (`jeep-photo-v2`; the old one points the camera forward along the road), brief BRIEF-lions-giraffe.md. When they arrive, add the rock and lions as idlers at the rock (2330, 1060) and swap the giraffe if the owner prefers it.
- Effects made for this scene: dust behind the jeep, water glints, the camera flash (main.css, .landing-dust/.landing-glint/.landing-flash).
- Walk legs: Codex's first zebra and warthog strips barely moved their planted hooves (skating). make-hoof-guide.py draws a per-frame hoof chart; BRIEF-walks.md had Codex repaint the legs to it (old strips in sprites/old-walks/). **Done 29 Nov:** worst hoof error 1.4 px (zebra) and 0.7 px (warthog), body drift 2 px; sprites/walks-check.png, walks-feet-check.png and landing-pc-walks.mp4 show the hooves now plant and push off. Codex notes the zebra's far front hoof is hard to read in frame 10.
- Owner answers (30 Nov): the landing is approved; the slow-tablet hitch (about 26 ms once a loop) is accepted; the giraffes were repainted (v2); delete the old branch landing/savanna-round3-alt (it lives only on the other PC, not on this one, so delete it there).
- Slow-tablet test (headless 1024 x 768, CPU 6x slower): median frame 4.2 ms, p99 4.3 ms, layout 3 ms a second. One long frame (about 160 ms throttled, about 26 ms real) once a loop, when the jeep first comes on screen.
- Upright screens line the plane up at 90% across (main.css); the module reads the position back.
- Explore badge: a meerkat (emblem.webp). Owner rule: the badge never shows an animal that is in the landing scene.

## Next
Topic Games are finished: all scenery is approved, wired in and pushed (30 Nov). Craft paintings are in and pushed (1 Dec). The blueprint changes are listed in docs/BLUEPRINT-DELTA.md (updated 1 Dec); write the new blueprint version from it on the home PC (E:/Projects/claude-blueprint). Storybook videos and mini-lessons are in and pushed (2 Dec).

---

## Live

- A push does **not** start a Pages build. ludimi.org/mammals updates through the 6-hourly Ludimi auto-release in Prim0-sudo/ludimi-field-guide (cron `17 */6 * * *` UTC), which moves the `mammals-weekly-game` pin to main. mammals-weekly-game.pages.dev redirects there. **Never hand-deploy.**
- Batches 6–9 went live with the releases of 22–23 November; all 268 words are live.

## How to work here

- **Install word art:** these steps take a delivered batch into the game.
  1. Check the batch on dark.
  2. Write alt text from the pictures into a JSON file of id → alt.
  3. Run `python -I tools/art/install-word-art.py <folder> [ids]`.
  4. Run `python -I tools/art/add-word-rows.py <alts.json> <new block key>`. The definition and sentence come from VOCABULARY-PLAN section 6. Use a new key each run.
  5. Run `python -I tools/art/png-to-webp.py`.
  6. Bump the counts in tests/logic.test.js, then update the look-alikes.
- **Browser suites:** run `npm start` (port 4186), then `node tools/test/run-browser.mjs tests/browser.html`, and the same for `tests/homeward.html` and `tests/layout.html`. layout.html never prints PASS: it runs the full 3 minutes and prints "Layout — …", or "OVERFLOW — …" on a fault. The runner uses the CDP helper in E:/Projects/Codex/hunt-club/docs/deck/tools/cdp.mjs.
- **"Push" means:** `npm test`, `npm run check`, `npm run build` and the three browser suites, then push main. Commit messages end with the Co-Authored-By line.
- **House rules:**
  - No visible Pause button.
  - Popouts are centred, and a short last row is centred.
  - Pictures fill their box.
  - Use GSAP for coordinated animation, with reduced-motion support.
  - Run Codex one batch at a time.
  - Owner files go to `G:\My Drive\1.   Coding Software [Project]\Ludimi\Mammals\Mammals rebuild 2026-11-21\`. New dated folders go in `...\Ludimi\Mammals\YYYY-MM-DD <what>\` (Drive re-sort, 1 Dec 2026; the old "1.   Coding Hardware Software" folder is retired).

## What's left (build order from docs/UPGRADE-PLAN.md section 6)

1. **Landing:** redone as the savanna safari in item 11 (see the top).
2. **Topic Games:** six games, in progress (see the top). The Home banner is Otter Dive.
3. **Teaching scenes: done (28 Nov).** The owner picked realistic over painted (pilot in docs/teaching-scenes/); Codex made all 15 (brief docs/teaching-scenes/codex-scenes.md), the owner approved the contact sheet, and they are wired in: each of the 14 questions shows the scene named by its id, and the Staying Safe tile uses ks-staying-safe. On upright screens the question and scene stay whole (phones scroll to the answers; tablets put the three answers side by side).
4. **Part pointers: done (28 Nov).** 29 arrows on the Bodies pictures (all 32 words except fur, skin and paw, which fill their pictures), measured on the final art with a gridded preview, in `partPointers` in src/topics/mammals.js. They show in Meet the Words and the magnifier.
5. **Menu tiles:** done 28 Nov 2026. Picture Pick has a "Field Basket" style (the existing wicker basket, lid lifts off; `assets/menu/pick-basket-*-v1.webp`), and More Topics has its own painted tile (`menu/home-more-topics`, brief in `docs/menu-art/codex-more-topics.md`). The "4 more to reach 17" was an Insects count; Mammals needs no others.
6. **Phonics sound mats and Media:** **Sound mats done (28 Nov 2026, owner approved):** scripts/create-sound-cards.py, create-sound-mat-covers.py and create-sound-mats.py are fitted (run export-printable-source.mjs first); 112 sound cards, the alphabet, blends and families mats (A4 and A5) and letter cards in Media. Every sound has a picture: 16 phonics-only pictures in assets/topics/mammals/phonics-pictures/ (brief docs/word-art-redo/phonics-gaps-brief.md) fill the sounds no vocabulary word covers. **Flashcards done (28 Nov 2026, owner approved):** scripts/create-flashcards.py is fitted (paw badge in the header corner); 44 PDFs in assets/printables/ (all words and each group, 1, 2, 4 or 8 per A4; largest 21 MiB, keep under 25). **Slides done (28 Nov 2026, owner approved):** scripts/create-presentation-images.py and create-presentation.mjs are fitted; 122 slides in Media > Presentation (cover, What is a mammal?, each group with quick checks, wildlife watcher rules, the 13 safety checks with their teaching scenes, recap). Pictures in assets/presentation/. **Worksheets done (28 Nov 2026, owner approved):** scripts/create-worksheets.py is fitted; seven A4 sheets plus A5 two-up versions and an all-in-one pack in Arts & Sheets > Worksheets (Label the mammal on the fox, Match the words, Trace the words, Mothers and babies, Animal homes, Mammal or not?, Draw your own mammal). Animal homes is a write-the-word sheet because the home pictures show the animal inside. Check image docs/worksheets-check.jpg. **Item 6 is complete (checked 29 Nov 2026):** the Draw & Trace outlines and tracing PDFs were already done on 25 Nov (see "Draw & Trace outlines and step plans" below; 30 pictures, 10 per level, 6 tracing PDFs, all load in the app). scripts/draw-outlines.py (the Insects hand-drawn outlines) is not needed for Mammals, whose outlines Codex drew; it stays gated. **Tracing is fitted (24 November 2026):** scripts/create-tracing-pdfs.py is the Insects trace-and-colour sheet (owner pick S3: "Trace and colour" badge, name pill, name line, colour guide, the picture as big as the page in black dashes, the word in dotted lowercase on handwriting lines; wide pictures A4 landscape; A5 is two halves on A4 landscape). It writes assets/printables/tracing/mammals-tracing-<level>-a4-v2.pdf and -a5-v2.pdf, reads the double-quoted picture list, and with no ready pictures writes an empty list. When outlines arrive: give each picture with a name of more than one word a `word: "..."` (the one word a child traces), add it to READY, check the sheets with a contact image, then run the script. Draw & Trace uses path look D (soft road, bold dashes in the step's colour, the rest as light grey dashes); the Media tracing hint and layouts match Insects.
7. **Reading practice:** **Done (29 Nov 2026, owner approved):** 2 Say-together cards ("A mammal has a backbone.", "A hedgehog sleeps all winter.") and 3 Talk-together cards ("Does it have fur or hair?", "Who is the baby's mother?", "Where does it live?") added to readingRows in src/topics/mammals.js (19 lines now; a fifth column sets the card type). Talk-together lines are whole questions because Listen & Read skips "…" frames. Their 5 af_heart clips are recorded (node tools/voice/build.mjs --make).
8. **Teacher scope:** **Done (29 Nov 2026, owner approved):** with all 268 words, levels are 111/104/53, every word is in a lesson, and lessons and collections match the Insects shape. Be an animal watcher gains nocturnal, camouflage, habitat and hibernate (Level 3 now 6 words) and Staying safe gains predator, walrus and wildlife-hide (Level 3 now 3), in src/topics/curriculum.js. "Mammal or not?" plays with the 32 Other Animals words (82 against 32); Sort It always plays the whole pool, so `spreadTwoSides()` in logic.js now gives each block of ten cards in a two-sided sort its fair share of both sides, shuffled within the block (unit test); a child who stops early still meets the other animals. Level 3 with Pets or On the farm stays at 1 word (easy-word collections; the empty-selection note covers it).
9. **Narration:** **Done (checked 29 Nov 2026):** the owner picked Heart (af_heart); all 2,283 lines have a clip in assets/audio/heart and the manifest is complete (the dry run finds 0 pending, the narration tests pass, a clip plays in Listen & Read). When spoken text changes, run `node tools/voice/build.mjs --make`; it records only new lines. **"live" fix (29 Nov 2026, owner approved):** Kokoro said the verb "live"/"lives" like "live show"; tools/voice/pronunciation-fixes.json now has word rules (live → liv, lives → livs, except "have live young" and "their lives"), only what is spoken changes. 170 clips re-recorded; the 173 unused old clips were removed. The builder does not delete replaced clips, so remove unused ones after a re-record.
10. **Final pass:** the five edu checkers, two at a time, with every flag confirmed at real sizes. Then push. **Done 29 Nov 2026 (owner approved), pushed 30 Nov 2026.** Media was clean. Twelve confirmed Mammals fixes: non-mammals out of the Pets/Farm collections; seven word sentences now name the animal in the picture; whale reading line; shark gills answer; llama no longer points at the camel; snout definition; hibernate counts under survival; baby-animal questions show the adult; stretch/hang out of Body part or movement; Mammal explanation says "hair at some time"; seal, sea lion and walrus count as both (out of Land or water); oo and ar sound cards are now moose and barn. Sri Lanka (sr) and bushland (shl) stay because of the no-gaps phonics rule (28 Nov). Ten narration lines re-recorded and 14 replaced clips removed (2,279 clips). Sound mats, flashcards and slides rebuilt. Left for a later all-apps pass because Insects has the same: More Topics leaves the app in the same window, slide text too small on phones, count badges on menus, the Staying Safe photo tile, "grown-up" breaking across lines, mixed KB units.
11. **Landing redo: the savanna safari, owner approved and pushed 30 Nov 2026** ("definitely the right move"; see the top). Fixed 1 Dec: phone and 4:3 tablet edges no longer crop the buffalo or leopard (item 4 at the top), the jeep is 0.8, and the ranger's arm comes down through the halfway frame (photo frames 5, 1, 6, 7 in photoStop) instead of dropping from frame 6 to 7.

12. **Storybook videos and narrated mini-lessons: DONE 1 Dec 2026 (see the top section).** Was missed, found 30 Nov. Insects has 15 storybooks and 11 mini-lessons in Media; Mammals has none (src/topics/story-videos.js is empty, Media shows coming soon). Item 6 covered only the printables. They are made in the ludimi-video-production repo (GitHub Prim0-sudo/ludimi-video-production; on the other PC at E:/Projects), voice af_heart, storybooks re-encoded under 25 MB. Copy the Insects shape: story() and lesson() entries, assets/media/story-<id>-v1.mp4 with poster and .vtt.
13. **Landing on a phone (390 wide, checked 30 Nov):** the upright view shows the right of the scene, and the lions under the acacia sit behind the Explore badge, so they are hidden; the rhino, leopard tree and jeep show. Tablet portrait and 1024 x 768 show the lions. **Fixed 30 Nov:** on narrow screens (scene plane under 0.6 wide to tall) the lions use their `narrow` spot in the open grass below the road, bottom left, and the shade patch is left out (`narrow` in LANDING_SAVANNA idlers, read by layout() in landing-savanna.js). Tablets and PC are unchanged.
14. **Flip the Tiles by group (owner, 30 Nov: "Yes do it").** Flip now opens on "How shall we match?": Mixed words (the old random game) or Pick a group, which uses the same group picker as Meet the Words and, for Meet the Mammals, the 25 families. The size screen offers only the sizes the words can fill, and a small group also offers "All N words". A half-played board reopens only for the same group and size (`category` in the saved flip round). Code: flipSetup / flipCountSetup / startFlip and the flip branches of back() and backLabel() in src/core/game-engine.js; browser test "Flip the Tiles plays mixed words or one group or family". Screens: docs/flip-by-group/. Pushed 30 Nov (c9b1a3b). Insects and the other apps get it when each is next worked on.

**Owner decisions pending:** none (30 Nov: the game art contact sheets line was stale; all scenery is approved and wired in).

---
# Current release — mammals-only topic, 6 October 2026

The user confirmed that fish content was accidentally clipped from the next theme. The active game now contains 123 words in five categories (50/23/22/20/8), 13 knowledge questions and 15 Read, Draw & Talk cards. Eight fish species and gills, their nine runtime PNGs, three comparison questions, one reading card and the fish comparison objective were removed. Marine mammals remain. Every vocabulary activity uses the same reduced bank.

Current manifests, coverage, vocabulary/image handoff, art brief, README and master blueprint v4.2 reflect this scope. Scripts derive active counts from the topic. Original archive names and earlier records remain historical provenance.

Validation: 22/22 Node checks, 21/21 gameplay browser checks, content/checksum validation and build passed. The build contains 123 vocabulary PNGs, with the removed images absent. The normal preview shows the five current categories and All 123 words. Native devices and a new live deployment were not verified.

Publication: committed and pushed to main at the user's request. The existing Cloudflare automatic build is triggered by the push; no separate manual deployment was performed.

---
# Current release — 6 October 2026

This release updates the landing implementation and master blueprint v4.1. It supersedes the older landing descriptions below; those sections remain historical records.

- Rabbit intro/Home badge and a 1672 × 940 flat woodland clearing with clean rocks.
- Consecutive squirrel peek, three-second mouse dash, bat flight, squirrel run and second bat flight; no hedgehog or idle gaps.
- Straight ground lane, grounded foot registration/contact shadows, corrected left-rock base mask and raised right-side bat descent. Mouse body registration and gait timing are separate from its fast travel.
- Blueprint guidance now explores the art style best suited to each new theme, aims for variety across the collection and allows some games to share a style.
- New image prompts and checksums: docs/landing-generated-artwork.json and linked artwork notes. Active landing assets are included in content validation and the asset manifest.

Validation: 21/21 Node unit checks, content/checksum validation, build and Git whitespace check passed. The landing browser fixture passed 6/6 at 1280 × 800, covering a full encounter cycle, masked endpoints, cover mapping, simulated visibility/reduced-motion changes and twelve navigation returns. Ordinary preview placement and grounding were visually inspected during development. No new physical-device, native OS-motion or live-deployment certification is claimed.

Publication: this release is committed and pushed to main at the user's request. Cloudflare's existing automatic build is triggered by the push; its completion has not been verified. No separate manual deployment was requested or performed.

---

## Local artwork integration — 5 October 2026

All 132 vocabulary PNGs from Mammal_Discovery_Club_132_Game_Assets.zip are installed byte-for-byte with verified delivery checksums, 1024 × 1024 RGBA canvases and transparency. Category cards reuse suitable pictures, reading cards include illustrations, and quiz sets use pictures only when all three choices have matching artwork. Existing learning, sorting, identification, spelling, Flip and Wheel markers consume the same vocabulary assets. Detective code and artwork were not changed for this import. Source records: docs/supplied-artwork.json and docs/supplied-artwork-manifest.json. The larger Complete_132 archive in Downloads was not readable as a complete ZIP; the game-assets archive contains the full 132-picture delivery. Local verification: 11 Node tests, 20 browser tests, checksum/content checks and build passed. This update has not been published.

# Mammal Discovery Club handoff

## Publication request — 6 October 2026

User requested committing and pushing the current implementation for later refinement. Final Node checks: 19/19; content/build and whitespace checks passed. Remote main was fetched before committing. The push triggers the existing Cloudflare Pages workflow; a verified push does not certify deployment success. Earlier local-only statements below record the status before this request. Landing animation art remains open to later visual refinement; the squirrel cross-screen run is inactive.

## Latest local update — supplied landing animations, 5 October 2026

Integrated the supplied 48-frame pack. Active cycles are squirrel peek/retreat, hedgehog walk and bat flight; the squirrel cross-screen acorn run was removed after the user's visual review. The pack's original files and checksums are preserved. Four lossless delivery atlases total 658,354 bytes; three are active. Routes protect actual badge and toolbar rectangles, with smaller animals on short screens. One RAF owner separates continuous travel from pose timing, preloads active assets, suspends hidden-tab work, omits animals under reduced motion and cancels RAF/ResizeObserver/media/visibility handlers on exit.

Checks: 19/19 Node tests, 21/21 regression browser checks and 5/5 landing fixture checks. Landing fixture repeated at 1280×720, 1024×600, 768×1024 and 360×800; all pass. Cycle progression, reduced motion and hidden-document signals in this fixture are simulated. Normal live movement was also visually inspected. No physical-device or OS-motion preference test. Existing launch page may scroll slightly vertically; decorations add no document flow. Source/delivery details and visual limitations: [LANDING-ANIMATIONS.md](docs/LANDING-ANIMATIONS.md). No commit, push or deployment. Preview remains http://127.0.0.1:4186/.

## Current local update — Homeward Trail, 5 October 2026

Latest interface refinement: doubled the clue picture to 128 px (96 px on phones), moved nine chance tokens to the right of the centered scene, and removed the idle instruction and visible numerical counter. Remaining chances retain a screen-reader-only count; animation lock/outcome status remains available. Short screens show tokens as a compact 3×3 group. Rechecked 1280×720, 1024×600, 768×1024 and 360×800 with Hippopotamus; no horizontal/vertical overflow after projector spacing adjustment. Build passed. Evidence: `test-results/homeward-large-picture-*.png`.

Layout refinement: word picture now sits beside the answer boxes below the scene. Scene, answer row and keyboard share the page center line. Production-style fixture checks at 1280×720, 1024×600, 768×1024 and 360×800 with Hippopotamus showed no horizontal or vertical overflow. Build passed; preview refreshed. Evidence: `test-results/homeward-centered-*.png`. This refinement changes layout only.

Homeward Trail replaces the active spelling presentation using all 13 supplied scene assets. Nine unique misses cause loss; distinct correct letters cause one registered hop each. Wrong letters also make small hops, advancing up to the midpoint and hopping in place thereafter. Final win enters behind a foreground burrow mask before scoring; loss brings the fox from the right and sends the rabbit fully left before revealing the answer. Preload, visible input locks, reduced-motion settling, hidden-document pausing and cancellation on restart/next/exit are implemented. Existing 132-word collection, six category totals (50/8/24/22/20/8), other activities and navigation are preserved. Curriculum review remains outstanding.

**Local only: not committed, pushed or deployed.** Preview remains running at http://127.0.0.1:4186/. Existing production deployment is separate and predates this change. All original PNG bytes are retained and checked; lossless WebP delivery is about 4.7 MB.

Checks: 16/16 Node tests, 21/21 existing browser fixture checks and 8/8 dedicated scene fixture checks pass; content/asset check and build pass. Normal RAF hops, three entry poses, masked disappearance and fox/escape were visually inspected. Production-style layouts checked at 1280×720, 1024×600, 768×1024 and 360×800, including long/multi-word labels. No horizontal overflow; phone scrolls vertically. Browser keyboard H revealed both Hedgehog H letters with one hop. Inspected preview had no console warnings/errors or broken images. Reduced motion and document visibility were simulated in fixtures; no actual OS motion preference or physical device was tested.

See [HOMEWARD-TRAIL.md](docs/HOMEWARD-TRAIL.md) for changed files, timing/coordinates, precise checks and visual limitations; [asset audit](docs/homeward-trail-assets.json) for checksum and registration details. Evidence is in ignored `test-results/homeward-*` files. Earlier sections below are historical and do not describe the current spelling skin or supplied-art status.

## Latest visual update — 4 October 2026

### Publication verified — 4 October 2026, Asia/Bangkok

- Public GitHub repository created and initial commit `9cd4570c203f4c9e5325bc384d50f80db3042f99` pushed to `main`. GitHub's visible latest commit matched the local commit.
- Cloudflare Pages project `mammals-weekly-game` created in the user's existing account with the existing GitHub connection. Automatic production deployments are enabled for `main`; framework None, command `npm run build`, output `dist`, root `/`.
- Cloudflare reported successful production deployment `b8364495-0adb-4b44-8984-d0001a60759c` of that commit. Public URL: https://mammals-weekly-game.pages.dev/. Immutable first-deployment URL: https://b8364495.mammals-weekly-game.pages.dev/.
- Public landing background and launch-to-menu control visually inspected. All eight menu cards appeared with Sound Detective locked. Console inspection found no errors or warnings at that point.
- All 15 served production files matched the local build: HTML/JS/CSS comparisons normalised Git CRLF/LF conversion; the background matched byte-for-byte. Evidence: `test-results/deployment-verification.json`. Repeat with `node scripts/verify-deployment.mjs` after building.
- Current pre-publication checks: 8/8 Node logic checks, content/asset reconciliation and build passed; 16/16 production-engine browser fixture checks passed. Fixture-selected Wheel exhaustion and simulated reduced-motion/keyboard signals remain as described below.
- Unused generated animal drafts were archived under ignored `docs/generated-originals/`; the only published image asset is the animal-free background. Local preview continues running at http://127.0.0.1:4186/.

The documentation update recording these results is a later commit and triggers the same automatic Pages build; it does not change the verified game files.

Landing panel and complete eight-card menu now centre vertically below the toolbar. Tall phone menus scroll naturally. The animal-free woodland/coast background is installed; its URL resolves against the page, correcting the stylesheet-relative loading failure. Menu icons and front-page controls currently use CSS. No static animals are displayed on the landing page.

Use [IMAGE-REQUEST.md](docs/IMAGE-REQUEST.md) for the current complete art handoff: 132 vocabulary pictures, 16 reserved interface-art slots covered by CSS/text, and one installed background (149 mapped slots total). This supersedes the older all-149-missing count below. Vocabulary content remains the existing unapproved draft; the user is developing it separately. Regenerate the handoff with `node scripts/image-request.mjs` after approved vocabulary changes. The earlier verification results below predate this visual update.

**Current status, 4 October 2026:** user authorised creation of the GitHub repository and Cloudflare Pages deployment. Repository: https://github.com/Prim0-sudo/mammals-weekly-game. Production target: https://mammals-weekly-game.pages.dev/. Push and live deployment are verified separately. Local source is in `E:\Projects\Codex\mammals-weekly-game`; preview: http://127.0.0.1:4186/. Existing games are preserved.

## Content

132 = **50 + 8 + 24 + 22 + 20 + 8** across Mammals, Fish, Bodies, Places & Food, Actions, Young. One collection, no K1/K2/K3 assignments. 16 knowledge questions, 16 reading/talking cards, 132 per-word example sentences, six mapped objectives. Every entry has a reachable learning/category/All Words route. All vocabulary, artwork suitability, drafted language and safety phrasing need teacher review. The source's live-birth generalisation was corrected for egg-laying mammals; air-breathing alone is not treated as a sufficient mammal definition. See CONTENT.md for sources and specialist support.

132 pending vocabulary image paths + 16 reserved CSS/text interface slots + one installed animal-free background = **149 mappings**. Zero approved vocabulary illustrations supplied or active. Unused generated animal drafts remain archived locally and are excluded from Git and published assets. The original curriculum PNG is a reference, not an in-game animal asset. Its original and retained-copy SHA-256 matched: `f85a6a5e92b6bf307852e3df054463e165d5bd66508219499f42682e2ecbe190`. Optional scene, results and question art is separate from those totals. The fish comparison category remains unchanged pending the user's content decision.

## Actual checks performed

- `npm test`: **8/8 pass**. Content uniqueness/completeness, exact group counts, full vocabulary eligibility/objective mapping, non-repeating short cycles and restoration, Flip pair construction including 8/10/20/30 words, Wheel 1/8/12/13/132 boundaries and pointer math, spelling character handling, supplied reading phrases.
- `npm run check`: pass. Valid topic contract, bank equality, all 132 objective references, exact counts; generated vocabulary, coverage, image checklist and manifest agree. This validates missing-art metadata, not image decoding or scientific accuracy of future images.
- `npm run build`: pass. Current source and assets copied to `dist`; tests, curriculum reference image, screenshots, docs and logs are excluded.
- `/tests/browser.html`: **16/16 pass** using production styles, production GameEngine and the active Field Notes adapter. Coverage: all 132 teaching routes; all category/All paths; all reading cards; full sort/identify/knowledge completion and results; retry/score-once/explanation; queue interruption; independent picture toggles; normal spelling locks and distinct endings; reduced-motion spelling; exit during a lock; Flip 10/20/30, eight-word completion, teacher-paced mismatches and restoration; a real-duration Wheel spin and silent reveal; all 132 Wheel removals; M/F letter handling, Escape, mute and 12 repeated Home transitions; different six-item/two-category synthetic pack with changed title/assets and four-try configuration. The synthetic test exercises the same supported skin, not a second implementation.
- Wheel full-pool exhaustion deliberately uses **fixture-selected items**, not 132 real-duration spins. Reduced motion is a **fixture override of the engine predicate**, not a verified OS setting change. Keyboard events in that suite are simulated; production buttons were also clicked through browser automation.
- Flip layout fixture, all 10/20/30 boards, at **1280×720, 1024×600, 1366×900, 768×1024, 360×800**. No horizontal overflow in these measurements. Short-projector board bottoms: approximately 617 px at 1280×720, 497 px at 1024×600. Large phone boards intentionally scroll vertically (about 1128/1568 px before the final phone Home/button-size refinements). Text and dimensions were inspected; vocabulary picture sizing still needs rechecking after art import.
- Layout fixture for launch/menu/learn/sort/identify/knowledge/spelling/Wheel at **1024×600, 768×1024, 360×800**. A reading-fixture routing error was found and fixed separately from production. Rechecked reading at 1024×600. Fixed short-projector overflow in launch/sort/spelling, an inherited menu decoration that obscured titles, and the hidden mobile Home label. Rechecked the affected 1024×600 pages: no horizontal or vertical overflow. Phone menu and larger activities may scroll vertically.
- Visual inspection: settled 60-tile short-projector board with long and multi-word labels; desktop menu; long-word spelling on projector and phone; production mobile menu/Home; production Wheel during normal rotation and its settled text-only reveal. Flip was observed during its normal transform and after settling. Field Notes has short input locks and static outcome panels; there is no animal animation to certify.
- Production launch/menu/Wheel navigation and fullscreen state transition checked in the in-app browser. Production console inspection returned no warnings/errors at inspection time. Missing asset paths are not fetched, so zero failed runtime images does **not** mean artwork is complete.
- Repository reference: authenticated browser displayed GitHub latest `063f04c26522e1066e2127d256fceea012a9145c`, matching the local Little Bug Club HEAD. Its live launch and fixed menu were inspected. No pull or remote mutation performed; deployment commit identity was not independently verified.

Evidence is in `test-results/browser.txt`, `test-results/flip-layouts.json`, and menu screenshots. Fixtures are in `tests/` and use both production stylesheets. Run `node scripts/fixtures.mjs` after changing entry HTML. Preview logs are local only.

## Remaining limits and next work

- Supply and review the art described in IMAGE-CHECKLIST.md and ART-DIRECTION.md. The draft's text placeholders and text Flip/Wheel markers do not meet the final illustrated-learning acceptance requirement. No artwork accuracy, alpha, decoding or animal-motion clearance can be certified yet.
- Teacher approval of the expanded vocabulary, curriculum mapping, age fit and preferred terms is outstanding. Translation language was not supplied; translation practice stays teacher-led.
- No approved sound collection or sound-quiz adapter; Sound Detective stays locked.
- No real device testing, formal accessibility audit, actual offline-network test, real OS reduced-motion change or real background-tab lifecycle test was performed. CSS reduces motion and pauses decorative animation while hidden; navigation cancels scoped callbacks/effects. There is no idle scenery loop or sprite controller.
- Fairness queues persist only within the current page session; reloading starts fresh. All Words does not reset short-session queues; learning/Wheel begin fresh scope runs as documented in README.
- Importing art will require fresh layout checks, especially Flip image sizes, long labels, category cards, full phone pages and final Next controls. Do not reuse these text-only layout checks as proof of future artwork fit.

Keep the new game local until the user requests a specific external action. A later push and a verified deployment must be recorded as separate results.


## Menu thumbnails wired in (25 November 2026)

Codex painted 15 thumbnails from `docs/menu-art/codex-thumbnails.md` (originals, prompts and notes in `docs/menu-art/originals/`); the owner approved them.
- Game cards: `assets/painted/games/card-<id>.webp`, listed in READY in `src/topics/painted-art.js`. The Otter Dive banner on Home uses card-otter.
- Home tiles: `menu/home-activities.webp` and `menu/home-games.webp` (Activities no longer reuses the sort tile; Mammal Games no longer uses the cheetah photo).
- Arts & Crafts cards: `assets/painted/arts/card-*.webp` via `art:` in ARTS_SECTIONS.
- Result stars: `assets/menu/result-star-full-v1.webp` and `-empty-v1.webp`, the paths game-engine.js already asked for (they were 404 before).
- The wicker basket and lid (pick-basket-open/lid) are not used: Picture Pick only has the reel style. They are kept in originals for a basket picker later.

## Draw & Trace outlines and step plans (25 November 2026)

Codex drew 30 outlines from `docs/line-art/` (originals, prompts and notes in `docs/line-art/originals/`). The owner approved all 30 (the beaver lodge redraw on 25 Nov); all are in READY in `src/topics/draw-trace-pictures.js`. Tracing PDFs for all 30 are in `assets/printables/tracing/` (`src/topics/tracing-printables.js`), made by `scripts/create-tracing-pdfs.py`.
- **Step plans (owner, 25 Nov: "randomly drawing different parts"):** without a plan the converter grouped lines by colour ("Draw the brown parts"), mixing walls, beams and bats. Every picture now has a hand-set plan in `src/topics/draw-trace-plans.js`: 3 steps on Easy, 6 on Medium, 10 on Hard, each a real part ("Draw the barn roof", "Hang the first bat"). A place is a box, a colour box, a `path` or a `ring` (paths and rings win over boxes near them; use them where one joined line runs through several parts, as in the monkeys' trunk and branches).
- **Converter fix** (`src/core/line-art.js`): lines were smoothed after being thinned to a few points, so every square corner (a barn wall meeting the floor) was pulled up to 115 px into a long diagonal. Now they are smoothed first, then thinned.
- **Check tool:** `/tools/art/plan-preview.html` converts each planned picture and colours every step, with stroke counts; it flags empty steps and wrong step counts. `?ids=a,b` picks pictures, `&big` shows one large panel.
- Insects' line-art.js probably has the same corner bug (not fixed there; that's another repo).
- **Pen order (owner, 25 Nov: the pen "wants to do a long one-lined loop"):** `restroke()` in line-art.js now orders each step's strokes the way a person draws. It builds a graph of the step's lines (cut at T-junctions and crossings), finds the closed shapes, and draws the big ones first, each as one loop (a head circle, then the ears). A shape's outline goes before its inside lines (the roof triangle, then its braces). Open lines follow, each joined only where it carries on smoothly. Lines from earlier steps that touch the step count as already drawn, so a body closes against the head. The pen lifts about as often as before (stroke counts and demo length about the same); it now lifts at real joins. `plan-preview.html?…&pen` shows every stroke numbered in drawing order, one panel per step.
- **Pencil speed slider:** a snail-to-hare slider beside the step line on both boards (Trace and Draw my own). It is the Teacher "Speed" option (now 5 stops: Very slow ¼×, Slow, Normal, Fast, Very fast) and changes a demo or replay already playing.
- **Human pen order (owner's recorded mouse, 25 Nov; "perfect"):** within each step the pen now draws like the owner: the outline first as long sweeps (the back from the nose down, then the belly from the foot up to the nose, running on past a hand instead of into it), then what sits inside or hangs off it, each as one loop from where it joins (ear, hands, tail from the back, feet), then details out from their anchor (the nose, whiskers flicked outward from it, a floating eye last). In `restroke()`: small shapes keep their lines except short bridges to more outline; a shape inside a longer open outline waits for it; parts that join the ink (30 px) go first; short lines start at the end that joins; a whisker is no anchor. easy-01-mouse matches the recording stroke for stroke (17).
- **Recording tool and score (25 Nov):** `/tools/art/record-order.html` lets the owner trace whole practice pictures in one go (7 recorded: mouse, cat, bat, squirrel, lion, farm, beaver; kept in that browser's localStorage, "Download all" saves `mammals-draw-order.json`). Owner: the recordings are lessons for general rules, not data per picture, and won't be done per app. `/tools/art/order-score.html` scores the pen against them per step (order, direction, wrong joins, lifts; `?ids=…&show` marks wrong joins in red). Rules learned and now in `restroke()`: the hub (the body wings and legs hang off) before its appendages; paws, feet and hands as round loops, narrow spaces between leg lines as plain lines; the outline runs on over an ear's base; closed loops anticlockwise. Wrong joins 47 → 39. Still open: starting the first sweep at the face (cat order 0.21), crowded farm scenery (14 joins). Same rules should go to Insects and the other apps when their Draw & Trace is worked on.

## Release check (7 Dec 2026)

- Codex's report is correct. The last two Ludimi auto-release runs (6 Dec 07:47 and 20:42) stopped at the free-plan check: 20,142 files, then 26,473 files against a 20,000 limit.
- Live pins are still Mammals 58649c8, Insects ae40c09, Plants 91bcc28 (19,133 files). The release tried to move them to 2b77dbc, db43d11 and 080e3ab.
- Cloudflare: ludimi-main was last deployed 6 Dec 15:26 by wrangler with the old pins. No Pages project is involved.
- Plan, if the owner upgrades: Workers Paid ($5 a month) raises the limit to 100,000 files per version. It also needs Wrangler 4.34 or later, and the release script's hard-coded 20,000 check changed. The Pro plan doesn't help here.
- Owner question: upgrade to Workers Paid, bundle the voice clips on Free, or both?
- Done 7 Dec 2026: the owner bought Workers Paid ($5 a month). Wrangler is already 4.152. Still to do: in ludimi-field-guide, change scripts/package-games.mjs (branch auto-release/deployed, lines 36-37) from 20000 to 100000, then push with the owner's OK so the next auto-release goes out. Bundling the voice clips can wait until all the themes are done.
- Done 7 Dec 2026: the release limit is raised to 100,000 in ludimi-field-guide (design/field-guide a1ce3e8, pushed with the owner's OK). A dry-run release (run 47760673163) is checking it.
- Done: family pictures batch 2 (21 Codex studio photos) are wired in. Every family word in all 36 weeks now has a picture. The sheets are rebuilt.
- Done 7 Dec 2026: ludimi.org was hand-deployed at f35d9b3 with the new limit (owner lifted the hand-deploy rule until launch). The auto-release then shipped Plants 080e3ab, Insects db43d11 and Mammals 2b77dbc (26,473 files live). Node 24.23.0 for the website build is in %LOCALAPPDATA%\node24 (put it first on PATH with cygpath in Git Bash).
- Done: Mammals pushed (c5c24f0, 16 commits); a release is running for it.
- Done: removed the 8 retired videos (24 files, 72 MB) and the retiredVideos list. Six are replaced by storybooks, and two are taught by the lessons. Masters stay in ludimi-video-production. Not pushed yet.

- 13 Dec 2026: Lesson cards no longer show a picture twice in a week (each lesson keeps its own picture; others skip it unless lessonKeep allows), look-alikes count as one (lookAlike), and white-box pictures are left off (cardSkip). Lists in src/topics/lesson-pictures.js. Owner: "shouldnt have duplicate images ... remove the ugly white background images". Not pushed.
- 13 Dec 2026: Meet the Mammals family picker no longer scrolls (owner: "WE NEVER SCROLL UNLESS WE HAVE NO OTHER CHOICE"). Families are short rows with a small picture in three balanced columns; All Mammals plus all 25 families fit at tablet/PC size (checked 805x505 picker area). Phones under 700px use two columns, under 440px one, and still scroll. The width bug (picker shrank to one 279px column) is fixed. Insects and Plants have no sectioned family picker. Owner decision: Plants keeps its groups and gets no families layer.
