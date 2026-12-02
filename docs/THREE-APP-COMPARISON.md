# Mammals, Insects and Plants compared (2 Dec 2026)

Owner, 2 Dec: these three apps are now the blueprints for every theme going forward, with **Mammals first**. This list shows what each app is missing that another one has. I read each repo as it stands on disk:
- **Mammals:** f29a8f9
- **Insects:** ca5d819 (2 commits behind, both briefs)
- **Plants:** 0ddb958 (1 commit behind, a brief)

Topic content counts (words, slides, questions) differ by subject and are not gaps.

## Side by side

| Feature | Mammals | Insects | Plants |
|---|---|---|---|
| Animated landing | Savanna, 15 sprites, jeep | Garden parallax, 4 flying bugs | Garden, butterfly and bee, seeds |
| Start here banner, pin and intro deck | Yes (14 slides) | Yes (15) | Yes (15) |
| Own More Topics tile | Signpost | Honeycomb | Leafy LUDIMI (the original) |
| Topic games | **6**, levels, stars, best score saved, How to play popout | 3, levels, stars, best saved, How to play popout | 3, levels in Garden Patrol only, **no stars or best score** |
| Themed spelling skin | Homeward Trail | The Last Leaf | Dandelion Drift |
| Picture Pick themed style | Field Basket | Bug Jar | Seed Packet |
| Meet the Words: Listen, zoom, body-part arrows | All three | All three | Say and Hear only; **no zoom, no arrows** |
| Knowledge teaching scenes | 15 | 15 | **3** |
| Knowledge question-picture switch | Yes (Hide question picture, 2 Dec) | No | Yes |
| Hide answer pictures (Knowledge, Which one) | Yes | Yes | Yes |
| Sort It icons | Painted (8) | **Drawn SVG** | Word pictures |
| Flip the Tiles: Pick a group | **Yes** | No | No |
| Listen & Read speed slider | Yes | Yes (0.6 to 1.2) | No |
| Sight words section (the tile says "Sight Words") | **Weekly sight words, 25 weeks (2 Dec)** | No | No |
| Crafts with step paintings | 6 | 6 | 6 |
| Draw & Trace: Draw my own | Yes | Yes (import/export) | Yes |
| Media: Books | Coming soon | Coming soon | **3 books** with Hear page |
| Media: Songs | Coming soon | Coming soon | Hidden |
| Media: storybooks / narrated lessons | 15 / 10 | 15 / 11 | 14 / 12 |
| Printables | 73 PDFs | 73 | 73 (worksheets sit in Arts) |
| Saved rounds and Continue survive a reload | Yes | Yes | **No, memory only** |
| Voice | Heart, every line has a clip | Heart, every line has a clip | Polly Amy plus some Emma; **a few lines silent** |
| check.mjs | Contract, art checksums, RGBA, twins, budgets | Same, plus a Last Leaf manifest | **Syntax check only** (audit.mjs separately) |
| Browser test suites | 3 (dom 27, homeward 8, layout) | 5 | **None** |
| Blueprint docs in the repo | BLUEPRINT-DELTA; the old v4.2 MASTER-BLUEPRINT.md is marked superseded | v6.1 to v7.0 folders, no delta | v6.1 folder only |
| Dead code | None (flying-bugs leftover removed 2 Dec) | Unused skins (frog-crossing, simple-progress) | Alien-abduction scene, unlinked landing.css |

## What each app needs

### Mammals (the reference): done 2 Dec 2026
1. **Books:** the one real gap. Plants has 3 picture books; Mammals and Insects say coming soon. This is handed to StoryLoom (HANDOFF, To do at home, item 3).
2. **Already there:** the reading speed slider, the How to play popout and Draw my own. The first inventory missed them.
3. **Hide question picture** in Knowledge: added 2 Dec. It sits beside Hide answer pictures in the heading, and the two stack when both show.
4. **Housekeeping:**
   - The flying-bugs leftover from Insects is removed (src/core/flying-bugs.js, its CSS, landing spots, the build exclusion).
   - docs/MASTER-BLUEPRINT.md is marked superseded.
   - Making the test runner self-contained is on the home to-do list.

### Insects
1. **Sort It icons:** paint them (they are drawn SVG), as Mammals did on 30 Nov.
2. **Flip the Tiles: Pick a group** (Mammals, 30 Nov).
3. **Books** (as Plants).
4. **Topic games:** 3 against Mammals' 6. More only if the owner wants them.
5. **Blueprint delta file:** it has none. Mammals' docs/BLUEPRINT-DELTA.md is the running list.

### Plants
1. **Save rounds and Continue badges to the device**, so they survive a reload (Mammals and Insects already do).
2. **Plant Games:** stars, a best score for each level, and levels in all three games.
3. **Meet the Words:**
   - a Listen button
   - picture zoom
   - body-part arrows on the parts words
4. **More Knowledge teaching scenes** (3 against 15).
5. **Flip the Tiles: Pick a group.**
6. **Voice:**
   - Record the silent lines (avocado, ginger, autumn, plant needs).
   - Decide whether to move to Heart like the other two.
7. **Checks:**
   - Make check.mjs a real validator (topic contract, art checksums, twins, budgets).
   - Add browser suites.
8. **Phonics:** only 3 short-vowel words (bud, pod, moss); the section is still flagged as a draft.
9. **Dead code:** remove the alien-abduction scene and the unlinked landing.css.
10. **Blueprint docs:** bring them from v6.1 up to the current rules.

### All three
- **Sight words:** Mammals has the Weekly sight words section (2 Dec; owner's plan of 4 sight words, 1 word family and 1 book a week). Insects and Plants copy it once Mammals' books and recordings are in.
- **Songs:** none anywhere. Keep "coming soon", or drop the tab until there are songs.
- **Sort It** has no hide-pictures toggle in any app. It is probably not needed, because the sort cards are the pictures.
