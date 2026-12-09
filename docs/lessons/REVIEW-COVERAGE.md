# Lessons 1–20: coverage and consistency review (9 December 2026)

Reviewer's read of LESSON-FRAME.md, OUTLINE.md, INVENTORY.md and LESSON-01 … LESSON-20, checked against the code
(`src/topics/*.js`, `src/topics/games/*`, `src/core/game-engine.js`, the narration captions in `assets/media/*.vtt`
and the shared pack's `word-play.js`). No lesson file was changed.

## Summary

| Kind | MUST | SHOULD |
| --- | --- | --- |
| Coverage (unused / overused) | 0 | 5 |
| Word chain and recall | 1 | 3 |
| Fixed parts | 0 | 2 |
| Consistency (layout, names, English) | 1 | 6 |
| Routes | 3 | 2 |
| Facts against the code | 3 | 3 |
| **Total** | **8** | **21** |

What is already right, so nobody has to re-check it:

- **Word chain:** every Meet the Words range joins the next one with no gap and no overlap, in the order of
  `word-order.js`: body fur→whiskers (L1), mouth→antlers (L2), tusk→blowhole (L3); life-cycle mother→kitten (L5),
  puppy→joey (L6); food grass→water (L7), chew→prey (L8); homes burrow→drey (L9), tree hollow→barn (L10); habitats
  habitat→desert (L11), snow→winter (L12); movement walk→hang (L13), stretch→fly (L14); survival all 15 (L15);
  neighbours birds→fire salamander (L16), roach→moon jellyfish (L17); watching all 12 (L18). All 10 groups finish.
- **Recall:** every taught group is the Knowledge & Safety warm-up of the next lesson (L2–L20), and every topic ends
  with a Knowledge round (L4, L8, L12, L15, L17, L19; L20 All Questions).
- **One Knowledge place at a time:** the app keeps a single saved Knowledge round (`progress.data.rounds.knowledge`),
  so opening a second card drops the first. The writers of L8, L9, L11, L12, L13 and L16 noticed and wrote "fresh
  shuffle" where it applies; the other "Continue" claims (L3, L4, L5, L7, L15, L18) are true.
- **Hello / Goodbye / theme songs:** hello-1..3 and goodbye-1..3 rotate exactly (L1 = 1, L2 = 2 … L20 = 2); every
  lesson has two song breaks, theme-1..6 rotating in pairs.
- **Sight-word week pattern:** day 1 week page, day 2 week page + family listening game, day 3 Word Play, day 4 Sound &
  Blend, day 5 review + sheet, in all four weeks (L1–5, L6–10, L11–15, L16–20). Word Play weeks 3 and 4 match the pack
  (happy/sad, day/night, happy≈glad, watch, jump→jumped; in/out, fast/slow, fast≈quick, park, eat→ate).
- **Layout:** all 19 follow LESSON-01's sections in order (title, note, topic line, Objectives, Preparation, Key words,
  Steps table, carry-over line, steps, More swaps, Checking understanding with Next lesson's recall, Support and extend,
  Home link, route table). Every step heading matches its table row and every table row has a route row (script check).
  Every non-song step has a Swap. No age notes anywhere.
- **Slide numbers:** every `{ deck: "full", slide: n }` index was checked against `presentation.js` (index = slide − 1)
  and every slide the teacher text describes is the slide the index opens. All 26 video keys, 31 family ids, 12
  Knowledge ids, 10 word groups, 5 sort rules, 6 game ids and all worksheet, trace, pixel and craft ids exist (one
  exception: finding 21).
- **Facts checked and right:** every Meet the Words picture and sentence the plans describe (from `mammals-words.js`),
  every Picture Pick description (definitions), every video "Quick question!/Your turn!" (from the .vtt captions),
  every storybook retell, Knowledge question counts (19, 20, 12, 13, 11, 11, 11, 12, 17, 8, 13 safe), the safety
  questions named in L5, L6, L8, L12, L15, L19, Nursery Round-up (3/5/6 pairs, hoglet, kit, leveret, cria), Home Before
  Dark (3/5/7 homes, bubble on Easy only, farm homes on Hard), Mammal Check-up (4/6/6, glow on Easy), Otter Dive and Bat
  Night Hunt Easy settings, the Land or water? "both" list, the Which family? explanations, the sound plans for every
  Sound & Blend word named (sett, spots, otter, droppings …), the CVC card order (cat, dog, rat, pig, bat …).

---

## Findings

### Coverage

**1. SHOULD · Never used anywhere in the 20 lessons.** Suggested homes in brackets.
- **Activity:** Homeward Trail (`spelling`) is in no lesson, not even as a swap. (A swap on a Sound & Blend day: L9
  step 9, L14 step 10 or L19 step 10, 10 words with Teacher > Lesson set.)
- **Phonics:** Alphabet names & sounds, Consonant blends and Listen & Read (the 19 reading lines `read-1`…`read-19`,
  including the three "Talk together" questions) are never opened. Sound families appears once (L17 step 9 swap).
  (Listen & Read `read-18` "Who is the baby's mother?" fits L5/L6 wrap-up; `read-19` "Where does it live?" fits
  L11; `read-16` "A hedgehog sleeps all winter" fits L15.)
- **Sound mats:** none of `alphabet-mat`, `blends-mat`, `families-mat`, `letter-cards` is used. (A print item on a
  day-4 Sound & Blend lesson.)
- **Worksheets:** `trace-the-words` and `fox-mask` never used; no whole pack (All worksheets, Tracing: Easy/Medium/Hard,
  Colour by number print pack, Take-home Word Play pack) is named. (Trace the words: any day-5 lesson; Make a fox mask:
  L2, Dog family.)
- **Draw & Trace pictures (7 of 30 unused):** `easy-04-pig` (L8, Pigs & hippos), `easy-08-sheep` (L6, Cattle…),
  `easy-10-seal` (L12, Seals), `medium-04-lion` (L1 or L4, cat family), `medium-08-zebra` (L10, Horse family),
  `hard-04-beaver-lodge` (L10, the day "lodge" is taught), `hard-08-elephant-family` (L3, Elephants & cousins).
- **Colour tab** of Draw, Trace & Colour: never used (only Pixels).
- **Flashcards:** scopes `life-cycle` and `all` never used, though L5–L8 teach Mothers & Young (add Mothers & Young
  flashcards as L6 step 2 swap). Only the "4 a page" layout is ever named.
- **Teacher selection:** no Collection (`pets`, `farm`, `sea`, `wild-world`, `staying-safe`) or Level is ever used.
  (Which One Is It? with Collection: Staying safe in L19; On the farm in L10; Sea mammals in L16.)
- **Families never met:** Raccoons, skunks & red pandas; Rhinos & tapirs; Sloths, anteaters & armadillos; Sea cows
  (19 of 25 Meet the Mammals families are animals of the day, plus bears and rabbits taught in L4). (Rhinos & tapirs as
  L3 step 3 swap; Sea cows as L12 step 3 swap; Sloths as L13 extend "slow mover".)
- **Slides:** the Other Animals word slides 115–122 are never shown (only the quick check 123 in L17). Meet the Mammals
  slides 16–52 are used only at 20, 21 and 28. (Slides 115–118 as L16 step 6 swap; 119–122 as L17 step 6 swap, in
  place of the second Mammal neighbours swap.)
- **Mammal Games levels:** Nursery Round-up Hard (names only: a reading level) is never used; Home Before Dark Hard,
  Burrow Dash Medium and Bat Night Hunt Medium appear only as "if keen". (Nursery Round-up Hard fits L10 or L20.)
- **Knowledge:** Meet the Mammals has 20 questions; L4 and L5 play about 12–14, the rest never come up outside All
  Questions.

**2. SHOULD · Used only as a swap, never as a main step.** Storybook Whiskers, Paws and Tails (only L20 step 5 swap);
narrated What is a mammal? (L1, L3 swaps), Mammal neighbours (L16, L17 swaps), Dolphin or shark? and Bat or bird?
(swaps to their own decks). Fix: make Whiskers, Paws and Tails a step in L1 or L2 (it fits L2 step 4 or L1 step 5
swap); see also finding 25.

**3. SHOULD · Used too often.**
- Which One Is It?: 20 routes in 18 lessons, the wrap-up swap in 15 of them (L1–L13, L15–L17). Vary it with Flip the
  Tiles, Homeward Trail, a Listen & Read line or the deck quick checks.
- Meet the Mammals flashcards: the Picture Pick swap in 13 lessons (L1, L4, L6–L15, L20), always the same.
- Craft: Cardboard tube rabbit in 5 lessons (L4, L9, L11, L13, L19); Spouting paper whale and Paper plate lion once.
- Storybook The Hedgehog's Long Sleep: swap in 4 lessons (L10, L12, L15, L18).
- Colour by number Rabbit, Whale and Hedgehog: 3 lessons each.

**4. SHOULD · Meet the Words groups bigger than the frame's ten to twelve.** L1 step 5 says "ten or twelve words
(fur up to whiskers)" but fur→whiskers is 14 words; L15 step 7 teaches 15; L16 step 6 17; L17 step 6 15. Fix: L1 say
"about fourteen words, fur to whiskers"; L16 make Nile crocodile the planned stop (amphibians move to L17 before the
fish); L15 keep its "stop after pack" as the plan, not the fallback.

**5. SHOULD · Topic closes cover half a topic.** L8 closes topic 2 on Mothers & Young only (Food & Feeding is never
closed; L9 recalls it as a warm-up); L15 closes topic 4 on Senses & Survival only (On the Move ends as L15's recall).
OUTLINE asks for both groups. Fix: say so in OUTLINE, or add "then three Food & Feeding questions" to L8 step 10 (it
cannot carry on: see finding 7).

### Word chain and recall

**6. MUST · LESSON-19, step 8 (and step 2).** Step 8 says "Some questions are new today (a pet dog, a bee, a
jellyfish, a baby animal on its own, feeding wild animals)". None is new: `pet`, `baby-alone`, `feed-wild`, `hands`,
`quiet` and `wildlife` are 6 of the 8 Animal Watching questions the class answered in step 2 of the same lesson, and
`bee-near` and `jellyfish-beach` were in the Other Animals rounds of L17–L18. A child sees six questions twice in one
lesson. Fix: make step 2 a non-Knowledge recall (Animal Watching flashcards or Flip the Tiles, which is step 7 anyway,
or slides 129–130), keep step 8 as the one Staying Safe round, and change the "new today" list to the seven not seen
this week (big wild deer, deer and fawn, curled-up hedgehog, seal pup, field of cows, plus bee and jellyfish if L18
did not reach them).

**7. SHOULD · LESSON-20, step 2.** Animal Watching is played again (third time in two lessons, and L19 step 8 dropped
its place, so it starts from a fresh shuffle). Fix: swap step 2 to slides 129–130 (the two Animal Watching quick
checks) or the Animal Watching flashcards; step 7 is a Knowledge quiz anyway.

**8. SHOULD · LESSON-17, step 2.** "The card starts where the class stopped." It is the first Other Animals round, and
L16's last Knowledge card was Senses & Survival, so it is a fresh shuffle. Fix: "A fresh shuffled round starts; step 10
carries on from it."

**9. SHOULD · Recall is not limited to yesterday's words.** Knowledge plays the whole group shuffled, so the
"recall on the words taught yesterday" in L6, L8, L10, L12, L13, L14 is really a mixed round. L2, L3, L5, L6, L8, L10,
L12, L14, L17 already say "sneak peek"; L7 ("recall the baby names"), L9, L11 and L15 do not. Fix: one line in each
("some questions are from the next part of the group").

### Fixed parts

**10. SHOULD · Week 1 take-home sheet.** OUTLINE puts the take-home sheet on day 5. L1 (prep and step 9) hands the
Week 1 sight-word sheet out on day 1; L5 therefore sends the Week 1 Word Play sheet instead. Weeks 2–4 send the
sight-word sheet on day 5 (L10, L15, L20). Fix: either move L1's sheet to L5 (and drop L5's Word Play sheet), or note
the exception in OUTLINE.

**11. SHOULD · Swaps with no button.** FRAME rule 3 says every step has a swap. Song steps have none (as in LESSON-01:
owner to confirm that is intended), and L7 step 2's swap is "none (a spoken game)" in the route table. Fix: give L7
step 2 `{ deck: "full", slide: 71 }` (the Mothers & Young quick checks) as the button.

### Consistency

**12. MUST · No times (FRAME).** LESSON-01 step 3 swap "(3 minutes together)"; LESSON-16 More swaps "Two calm
minutes before home time" (and The Whale and Her Calf is 0:34, not two minutes). Fix: delete both time phrases
("then go back to slides 9 to 13"; "A calm finish before home time").

**13. SHOULD · Day names and weekends break the carry-over model.** L5 step 12 "Have a lovely weekend"; L13 step 8
"This one is for Friday". A class that carries over will not be on that day. Fix: "This one is for Lesson 15"; drop the
weekend line.

**14. SHOULD · Step 2 title differs by writer.** L2–L5: "Recall: Knowledge & Safety, Bodies Up Close"; L6–L20:
"Knowledge & Safety: Mothers & Young". Topic closes likewise ("Topic close: Knowledge & Safety, Meet the Mammals" in L4
vs "Topic close: Knowledge & Safety: …" elsewhere; L12 just "Topic close: Knowledge & Safety"). Fix: one form, e.g.
"Recall: Knowledge & Safety: <card>" and "Topic close: Knowledge & Safety: <card>", L12 "…: Habitats & Seasons, then
Homes & Shelters".

**15. SHOULD · "Game:" on Activities.** L2 step 8 "Game: Detective (10 words)" and L3 step 7 "Game: Flip the Tiles
(Bodies Up Close)": Detective and Flip the Tiles are in Activities, not Mammal Games; L18 step 7 says plain "Detective
(10 words)". Fix: keep "Game:" for the six Mammal Games only.

**16. SHOULD · Deck name.** L6–L10 say "full deck slide n" (14 times); the dropdown label is **Whole topic**, which
L2–L5 and L11–L20 use. Fix: "Whole topic, slide n".

**17. SHOULD · British English.** LESSON-14 step 5 Look for: "children linking practise to getting better" (noun).
Fix: "practice". No other American spellings found.

**18. SHOULD · LESSON-18, step 4.** The "**Look for:**" line is printed twice. Fix: delete one. Item 6 of the same
step is a note to the writer, not the teacher ("The Animal Watching slides … come later"); move it out or drop it.

### Routes

Distinct route shapes in the 20 route tables (25):

| Shape | Uses | In FRAME? |
| --- | --- | --- |
| `{ song }` | 80 | yes |
| `{ arts, item }` (arts = worksheets / trace / pixels) | 73 | yes, but section ids differ (finding 20) |
| `{ deck, slide }` | 66 | yes |
| `{ video }` | 49 | yes |
| `{ knowledge }` | 28 | yes |
| `{ media: "flashcards", scope }` | 26 | no |
| `{ mode, count, scope: { lesson } }` (identify, detective) | 22 | no |
| `{ mode: "wheel", group, family }` | 19 | no |
| `{ words }` | 18 | yes |
| `{ phonics, week }` | 16 | yes |
| `{ wordplay: n }` | 14 | no |
| `{ game, level }` | 14 | no (FRAME's `game` takes `scope`) |
| `{ craft }` | 12 | no |
| `{ phonics }` (words / cvc / families) | 9 | partly |
| `{ mode, group }` (wheel, flip) | 8 | no |
| `{ mode: "sort", rule, count }` | 7 | no |
| `{ mode: "flip", group, count }` | 6 | no |
| `{ words, family }` | 5 | no |
| `{ media: "videos" }` | 2 | no |
| `{ game }` (no level) | 2 | no |
| `{ arts }` (no item: pixels, crafts) | 2 | no |
| `{ phonics: "words", group }` | 1 | no |
| `{ mode: "sort", rule, count, scope }` | 1 | no |
| `{ mode: "detective", count, reveal, scope }` | 1 | no |
| `{ menu: "games" }` | 1 | no |

**19. MUST · The route vocabulary is not the one FRAME defines.** FRAME lists 8 shapes and says a test opens every
route. The lessons (starting with LESSON-01, the model) use 25 shapes and 11 keys FRAME does not have (`mode`, `media`,
`wordplay`, `craft`, `menu`, `level`, `group`, `family`, `count`, `rule`, `reveal`). Worse, `game` means a Mammal Game
with `level` in every lesson but an activity with `scope` in FRAME, and FRAME has no form for an activity at all.
Fix: rewrite FRAME's "Routes a step can open" from LESSON-01's shapes (`mode` for activities with `group`, `family`,
`count`, `rule`, `scope`; `game` + `level` for Mammal Games; `media`, `wordplay`, `craft`), then hold every lesson to
that list.

**20. MUST · One-off and incomplete routes.**
- LESSON-20: `{ menu: "games" }` (step 8), `{ media: "videos" }` (step 5, extras), `{ arts: "pixels" }` and
  `{ arts: "crafts" }` (extras) appear nowhere else; crafts are `{ craft: id }` in L1–L19. `{ mode: "flip", group:
  "all" }` has no count. `{ game: "otter" }` (L20 step 8 swap) and `{ game: "bat" }` (L17 extras) have no level.
- `arts` section values `worksheets` and `pixels` are not the inventory's card ids (Worksheets is `arts`; Pixels is a
  tab of `trace`). Pick one naming and put it in FRAME.
- L16 step 6 and L17 step 6 `{ words: "neighbours" }` land on the family picker; the text says "Choose All Other
  Animals". Add the pick (e.g. `family: "all"`), as `{ words: "mammals", family }` does elsewhere.
- L4 step 9, L14 step 10 and L19 step 10 `{ phonics: "words" }` carry no group or word, though the teacher searches
  set words; L9 adds `group: "homes"`. Add `group` (or a `word`/`search` field) to all four in the same way.
- L17 step 9 swap `{ phonics: "families" }` "(short o card)": the card is only in prose. Add an `item`.
- L17 extras, L19 step 7: `{ mode: "flip", group }` with no `count`, unlike every other Flip route (`count: 10`);
  L19's text says "a board of 10 words".

**21. MUST · Made-up id.** LESSON-20 step 11 swap `{ arts: "trace", item: "my-pictures" }`: `my-pictures` is a Draw &
Trace level ("My pictures", "Draw my own"), not a picture id; the route test would fail. Fix: a level form such as
`{ arts: "trace", level: "mine" }`, defined in FRAME.

**22. SHOULD · One button, two places.** A step's `open` is one route, but these steps open two: L3 step 4 (slide 1
"then Jump to slide 64"), L4 step 6 (bears "then Back > rabbits"), L6 step 4 (joey, then lamb), L7 step 4 and L9
step 4 (video, then deck; the swap is the same deck), L12 step 11 (habitats then homes), and LESSON-01 step 3's swap
names two videos but routes only one. Fix: split each into two steps, or keep the first route and let the teacher text
do the second move (and in L7 and L9 make the swap something other than the second route).

**23. SHOULD · Teacher scope in the route.** OUTLINE says a step that needs Teacher > Lesson says so "in the teacher
text and in the route". Sort It, Picture Pick and Flip routes never carry `scope` (only L17 step 7 does), while L8
step 7 tells the teacher to clear the scope by hand. Fix: add `scope` wherever the text sets or clears the Lesson.

### Facts against the code

**24. MUST · LESSON-20, step 5 swap.** "Play Whiskers, Paws and Tails, the first story of the unit. We watched this at
the start." It is not used in any earlier lesson. Fix: put it into L1 or L2 (see finding 2), or reword: "a story we
have not watched yet: what do you know now about whiskers, paws and tails?"

**25. MUST · LESSON-08, step 7 swap.** "Burrow Dash, Easy. The rabbit … hides in burrows from the eagle and the fox."
Easy has an eagle only (`dash.js`: `easy.fox: false`; the How to play panel says "an eagle only"). Fix: "from the
eagle" (L12 step 8 has it right), or choose Medium.

**26. MUST · LESSON-11, step 4.** "Play the video. It pauses on two questions." The narrated lessons do not pause: the
narrator gives the answer straight after "Quick question!" and "Your turn!". Fix: "Pause it yourself when you hear
'Quick question!' and 'Your turn!'" (as L2, L5, L12, L13, L15 say).

**27. SHOULD · LESSON-17, step 7.** Sort It > Mammal or not? with Teacher > Lesson 5 has about 36 words in its pool,
only 4 of them mammals (whale, dolphin, bat, platypus), so 10 words will be nearly all "Not a mammal"; the purpose
("including whales, bats and the platypus") will rarely happen. Fix: tell the teacher most will be "not", or make
Mammal Check-up (Hard), the current swap, the main step.

**28. SHOULD · LESSON-11, step 8, item 5.** "If the app ever puts a whale, a dolphin or a seal under Land …": seals,
sea lions and the walrus are left out of Land or water? (`both` in `sorting.js`), as item 6 says. Fix: drop "or a
seal".

**29. SHOULD · LESSON-07, step 4.** "Slides 75, 76 and 77 show the food words … Skip slides 78 and 79 … those words
are tomorrow's": slide 77 is "Seagrass, krill, water and chew", so chew (tomorrow's first word) shows today. Fix: "on
slide 77, leave chew for tomorrow".
