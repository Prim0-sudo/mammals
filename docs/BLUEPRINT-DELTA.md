> **Folded into blueprint v8.0 (8 Dec 2026).** Everything here is now in E:/Projects/claude-blueprint/blueprint/curriculum-game (MAMMALS-BENCHMARK.md, WHATS-NEW-v8.0.md). Kept as history.

# Mammals changes to fold into the next blueprint version

The current blueprint is v7.0 (Insects benchmark, 21 Nov 2026), at E:/Projects/claude-blueprint/blueprint/curriculum-game.
This is a running list of changes made in Mammals. When the vocabulary update is finished, compare the whole repo against v7.0 and write a new version (v7.1, or v8.0 if the naming rule counts as a new standard) before the next theme starts.

## So far (30 Nov 2026)

- **Named species rule (owner, 30 Nov).** A word card never shows a generic animal name ("whale, cat, fox, rat"). It always shows a species or a proper common name ("humpback whale", "house cat", "brown rat"). Each kind has at least 3 species where 3 exist, and all water mammals are included. Other Animals and minibeasts follow the same rule.
- **Renames keep the old id** (`keptIds` in the words file), so pictures, progress, phonics and game links survive.
- **Families are real families,** not habitats or catch-alls ("Sea mammals" and "Other mammals" are gone). A big group has section headings on one scrolling picker (`familySections`, `section` on each family).
- **Kind labels on every animal** ("A kind of seal", "A cousin of the manatee"). `kindOf` links are now only for concept words (wool → fur).
- **Phonics and Draw & Trace keep short reading words** ("cat") under species pictures (`CVC_READ`).
- **General facts may name a kind** ("A whale breathes air"). Only word labels name a species.
- Insects 28–29 Nov shared fixes, painted Sort It icons, phone landing (see HANDOFF.md).
- **No tiny family cards (owner, 30 Nov).** Every family card shows at least 5 species. Where nature has fewer, merge with the closest family (hippos join the pigs, egg-layers join the pouched mammals). The only exception is a family with fewer than 5 living species and no close partner (sea cows: 4).
- **Word labels use plain letters.** A name with a letter outside a–z (vicuña) is written without the accent (vicuna), so every letter can be sounded out; the note explains it.
- **Word pictures fill 88% of their square, not 96% (owner, 30 Nov).** At 96% animals touched the edge of tight frames (cards, quiz tiles). Installer margin 62 px on 1024; `refit-word-art.py` re-fits existing pictures.
- **Media last (owner, 30 Nov).** Flashcards, mats, slides and printables are rebuilt once, after every content and picture change is finished, never in the middle.
- **Flip the Tiles by group (owner, 30 Nov).** Flip opens on Mixed words or Pick a group; Pick a group reuses the group and family pickers; sizes fit the chosen words (plus "All N words" for a small group); a saved board belongs to its group and size. Every theme going forward.

## Added 1 Dec 2026

- **Landing: one painted scene plus small sprite strips (owner, 30 Nov: "definitely the right move").** The landing is one painted ground with small animated strips placed into it (idlers, walkers, rovers, one vehicle), driven by one GSAP clock, transforms only, hard frame steps. Big props and large overlays looked pasted on and were dropped (the lions' rock). Extend a landing by adding sprites into the painted scene, never by redoing the background. Use painted-in features (tree shade, shores) for placement. Reduced motion holds everything still.
- **True-to-life sizes on the landing (owner, 30 Nov).** Every animal and vehicle is scaled true to life against one anchor animal (Mammals: the elephant), measured from each strip's opaque box. Depth scaling stays small (0.9 to 1.0). The jeep is 0.8. Its wheel turn, camera point and dust offset scale with it.
- **Narrow screens get their own spot for anything the centre badge would hide** (`narrow` on an idler), rather than moving it on every screen.
- **"Which one is X?" wording** for the picture-choice game (owner, 30 Nov), sent to Insects and Plants.
- **Craft step paintings (1 Dec).** Every craft has a finished picture and one painting per step: child-made look, no hands or people, transparent background, made in order so the craft looks the same from step to step. One Codex batch per craft. Trimmed to 1024 wide WebP.
- **A craft's steps must physically make the craft shown (1 Dec).** "Fold and draw half a whale" cannot make a side-on whale (a fold makes a mirror shape). Check that each step really follows from the last, in both the text and the pictures, before painting.
- **Hide answer pictures in Knowledge and Staying Safe (owner, 1 Dec).** Older children must read, so any question whose answers all have pictures gets the same Hide/Show answer pictures toggle as "Which one is X?", in the heading left of Listen (under the title on phones). Hidden answers show bigger words. Sent to Insects and Plants.
- **Codex art runs from the Codex app CLI** (`codex.exe exec -s workspace-write -C <folder> "<brief>"`). Re-resolve the install path each run, because the app auto-updates. One batch at a time; each brief names its output folder, a contact sheet and notes.
- **Start here intro deck, pinned first in Media (owner, 1 Dec).** Children need to know what the topic IS before the words (what a mammal is; for Insects: insect, minibeast, arachnid; for Plants: what a plant is). Each theme gets a short second deck (about 14 slides): where the topic sits among other groups, its defining clues one per slide, a surprise or exception, "Is it a …?" vote slides whose answer pops on the next click, and a recap pointing to the whole topic. It is generated alongside the full deck (`introPresentation`), opens first in Presentation (a Start here / Whole topic picker), and a pinned Start here card sits above the Media tabs. Mammals has it; Insects and Plants next.
- **No blank phonics cards, ever (owner, 2 Dec).** Every sound mat, sound card, letter card and phonics section shows a picture for every sound. Fill each one in this order: (1) a word already in the app's vocabulary; (2) an expanded search for a theme-related word that is not in the vocabulary yet, painted as a phonics-only picture; (3) if no theme word fits, a plain generic word (for example three, toy, twins). Never leave a card as text only. Mammals has met this since 28 Nov (16 phonics-only pictures in assets/topics/mammals/phonics-pictures/; brief docs/word-art-redo/phonics-gaps-brief.md). The word must really contain the sound where it is shown (s-r in Sri Lanka, sh-l in bushland). Every theme going forward.
- **Weekly sight words in Phonics & Sight Words (owner, 2 Dec).** Every theme teaches the owner's class plan: 4 sight words a week from the First 100 high frequency words in order, 1 word family a week, and 1 reader book a week, for 25 weeks. The list is shared word for word across apps (src/topics/sight-words.js); only the family pictures are themed (sight-word-pictures.js, filled by the no-blanks order). The section has a week list with ticks kept on the device, a week page (sight words to hear, Find the word, the family with start and ending coloured, the week's book), and a seventh phonics tile. The books are our own series (not Peter and Jane characters or text), made with StoryLoom, and a book may use only words taught up to its week. Mammals first.
- **Flip the Tiles needs at least 10 words (owner, 2 Dec; from Insects 66e955d).** In the family picker a tap toggles a family (honey ring and tick); a counter under the grid reads "N of 10 words, pick another family" and Play stays grey until 10, with no popup. "All …" plays straight away; a short pick can "Top up from All …" to 10 in a steady hashed order. Saved as `pick:a,b` or `pick:a,b+group`. Tile pictures fill 74% of the tile; the name is clamp(8px, tile × .085, 12px). On phones Top up and Play share one row.

## Added 4–5 Dec 2026 (owner list of 4 Dec; sent to Insects and Plants in docs/PORT-NOTE-2026-12-05.md)

- **One big media player.** Videos and Narrated lessons use one large player with the title list beside it, tap to play and Play all. The dev server answers byte ranges so seeking works.
- **Stories and concepts are kept apart.** Videos holds one-animal stories. Concept videos are narrated lessons, which sit in Media > Videos under the storybooks, not in Presentation. A video that repeats a lesson is retired; its file is kept.
- **The Start here deck follows the narrated lesson:** the same clues, in the same order, and each picture shows the clue it names.
- **Phonics & Sight Words tiles sit four across, like the Games menu.** All seven fit one screen on tablet and PC.
- **Sight words are spoken in a sentence** ("The word is in."), so short words are clear. Each app records its own clips.
- **The reading highlight follows the recording.** Word timings are measured from each clip (silence detection plus syllables, snapped to real gaps), not shared out by letter count. Re-measure after recording new reading clips.
- **Every word-family word has a picture.** These are realistic studio photos, filled in the no-blank order.
- **The colour popout is a colour wheel.** Rainbow colours sit round a ring, with the chosen colour big in the middle. Browns, greys, black and the rubber sit in a row below. GSAP fans the swatches out; nothing moves with reduced motion.
- **Pixels (colour by number) is the third Draw, Trace & Colour tab.**
  - There are six theme pictures, each a letter grid with a numbered key.
  - A square takes only its own colour.
  - Finishing gives confetti, a bounce and the word.
  - Save picture works as it does in Colour.
  - The same pictures are a printable Colour by number pack, one per page with its key, in A4 and A5. It shows in Worksheets > Whole packs and as "Print them" at the end of the Pixels list.
- **Worksheets are picture cards:** a page preview, a level badge, and Open and Download. Whole packs come first, then single sheets.
- **Every theme has one life-size mask worksheet:** cut-out eyes, string holes, a colour guide and steps. Mammals has a fox; Insects and Plants each choose their own.
- **Education games have painted back and front planes.** A stage is cropped around the spot where the character stands.
- **Idea, waiting on the owner:** "Mammal or lookalike?" lessons (docs/LOOKALIKES-PLAN.md), a video and a deck per pair. Other themes would use their own lookalikes.

## Added 5 Dec 2026: "Mammal or lookalike?" lesson series (pilot: Dolphin or shark?)
- A lookalike lesson compares the theme's animal with one that looks like it but is not in the group, clue by clue, with things a child can see (tail, breathing, skin, bones inside the limb, babies, warm or cool). Plan: docs/LOOKALIKES-PLAN.md.
- Each lesson is a narrated video in Media > Videos > Narrated lessons **and** a matching deck in Media > Presentation (the same clues in the same order). Clue slides ask first and pop the answers on click.
- The lesson renderer (ludimi-video-production/06-automation/mammals-lessons) has a `compare` scene (two or more cards side by side with name tags; `animate: "tails"` rocks the pictures) and `pictureDir` (transparent PNGs from the app repo).
- Art: about 14 studio-photo pictures per lesson from one Codex brief (docs/lookalikes/lesson-1-dolphin-shark/BRIEF-art.md is the model), reusing the app's word pictures where they fit.
- Other themes: Insects could do insect or lookalike (spider, woodlouse); Plants could do plant or lookalike (mushroom, coral).

## Added 9–12 Dec 2026: Guided lessons, full check round, final Mammals pass

**Guided lessons (Explore > Lessons)**
- Twenty teacher lessons, four weeks of five days. Source is `docs/lessons/LESSON-NN.md`; `scripts/build-lessons.mjs` builds `src/topics/lessons.js` (never edit it by hand). Each step ends in a route table row that says what it opens; `src/core/lesson-routes.js` checks every route, and a test fails on a bad one. A step may narrow the words to a topic lesson or to a collection (`scope: { collection: "lookalikes" }`).
- Lesson pages keep **all** the teacher text. Only the formatting is polished (owner rule). The run sheet layout is "Script": numbered step cards, How on the left and Why / Look for / Swap callouts on the right, with quoted lines as yellow say-chips that wrap whole.
- Step fields: `**Purpose:**`, `**Look for:**`, `**Swap:**`, plus `**Big question:**` (a yellow banner across the step, used sparingly at the turning point of a lesson) and `**Got it if:**` (a green line on every lesson's exit step, describing what a child says when they have it).
- Each lesson has a downloadable A4 plan PDF, plus one PDF with all 20 (`scripts/create-lesson-plans.py`, reportlab). Regenerate after any lesson edit.
- The Lessons list has week tabs and day tiles. Each tile shows up to four of the lesson's own key-word pictures. **On short tiles (tablet, phone) only the lesson's main picture shows, large.** `samePicture` in lesson-pictures.js stops one photo showing twice when two words share it (baby/mother, run/gallop).
- A worksheet step opens Arts & Sheets with that sheet's card marked "This lesson" and focused.
- Lookalike sorts must be balanced, roughly half in the group and half out (Lesson 17 uses a 5 + 5 Lookalikes collection), so children think on every card.

**Layout rules confirmed this round**
- Check every screen at 1280×800, 1024×768, 768×1024 and 375×812. The layout suite only catches overflow. Pictures that are too small, and text broken mid-word, need eyes at each size.
- An unfinished last row is centred: tiles, Extras buttons and chips. Where a grid wraps on tablet or phone, use a centred flex row instead of a left-packed grid.
- Phone: four week tabs go two by two. Narrow PC (1001–1279px): smaller tile titles, so no word breaks.

**Content rules from the logic check**
- Which family?: never offer a family a child could fairly pick as a "wrong" choice (`closeFamilies` in families.js: whales/dolphins, raccoons/bears, fish/sea animals, fish/amphibians, minibeasts/sea animals, and the sea otter by the sea families).
- Avoid absolute claims a child can disprove: "most mammals live on land or in water, some live in both"; "every mammal needs water; most drink it".
- Help text must name every way a game can be played (keys included) and match what a hard level really draws.

**Check round method (12 Dec 2026)**
- Five checker agents run in parallel: layout, consistency, logic, media and text. They only flag; the main session confirms each flag before fixing. They share the browser pane, so don't test there while they run.
- Expect false positives: shared-pack audio lives in vendor/literacy (not assets/), and sound cards share a picture by design.
- Debloat before the blueprint: remove voice clips the manifest no longer uses (the builder never deletes replaced clips).

**Slow scene changes run on the clock (12 Dec 2026)**
- Anything that changes over minutes (the landing grass going gold to green and back) is set from `Date.now()` on a 1-second timer, never from a long GSAP tween. A background window draws no frames, so a tween stalls and loses that time. Every visit joins the cycle where the clock is, so a reload doesn't restart it. Hold it only while a dialog is open. Load each shade's picture a minute before it first shows.
