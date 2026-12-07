# 36 readers and all ~300 Peter and Jane key words (owner, 7 Dec 2026)

The owner changed the plan: there are now 36 weekly readers covering all of Peter and Jane's ~300 key words, where before there were 25 books and 100 words. StoryLoom (the "Weekly readers" session) makes the books. The master word list stays in storyloom-books `readers/sight-words.json`, and Mammals `SIGHT_WEEKS` copies it exactly.

## Proposal sent to StoryLoom (waiting for its reply)
1. One reader a week for 36 weeks (a school year). Each of our books follows one Key Words book in order (1a, 1b, 1c ... 12c) and teaches that book's new words, so the number of words varies from week to week (about 16 to 30).
2. Each week in sight-words.json has `week`, `pj` (e.g. "1a"), `words[]` and `family`.
3. One word family a week, 36 in all. That is 11 more than now, or we stop families after week 25.
4. Check the real word order against the books before writing more readers. Scans of some Key Words books with a text layer are on archive.org, and each page footnotes its new words.

## What changes in the app (Mammals first, then Insects and Plants)
- `src/topics/sight-words.js`: 36 weeks, a varying number of words, and an optional `pj` book field. `FIRST_100` becomes "every key word in order".
- `src/core/sight-words-view.js`: the intro text "4 sight words" changes; the week page must lay out up to about 30 words (in groups, or paged).
- `scripts/create-sight-sheets.py`: one A4 sheet holds 4 words to trace. A week with 16 to 30 words needs 2 or more pages, or a read-only word grid plus a few words to trace. **Owner to choose.**
- `tests/sight-words.test.js`: the counts change (36 weeks, about 300 words, no word taught twice).
- `src/topics/word-play.js`: `WORD_PLAY_WEEKS` has 25 weeks. Either keep 25 or stretch it to 36.
- Phonics games that draw on the sight words (`src/core/phonics-view.js`) and the narration lines: about 200 new "The word is ..." clips.
- Family pictures: 11 new families, about 44 pictures (Codex, studio photo style), if families carry on to week 36.
- Week pages' Book panel and Media > Books: 36 books once StoryLoom has made them.

## StoryLoom's reply (7 Dec)
- StoryLoom has OCR text of all 36 Key Words books. New words come almost only in the "a" books (1a 16, 2a 27 ... 11a 129, 12a 126; about 856 including names and nouns). The ~300 key words are the common words among them.
- So **not** one book per week. Instead, about three of our weeks per Peter and Jane level, with that level's key words spread over its weeks. The weekly count climbs from about 3 to about 20 or more.
- Our current 100 words are exactly 1a to 5a with names and nouns taken out, so the order already matches.
- **Owner to choose:** keep our finished Books 1 to 12 (which cover 1a to 3a) and fit levels 4 to 12 into weeks 13 to 36 (StoryLoom recommends this), or redo Books 1 to 12 for a strict three-weeks-per-level split.
- Families: one a week for all 36 (StoryLoom agrees), so 11 more families.
- StoryLoom builds the list (its draft is pj-new-words-by-level.md in its notes). It wants 7a and 12a (lost in the OCR) checked against the archive.org scans. The owner approves the sort of key words versus names and nouns.
- StoryLoom is holding Book 13 until the list is agreed.

## Owner's answers (7 Dec, later)
- Get the full key word list right. 7a and 12a still need checking; archive.org has text scans of 4c and 12c, but a first search found no 7a scan.
- Sheets: 2 or 3 sheets a week, plus one compact sheet with all the week's words that the teacher can pick by age and level. Smaller text is fine, and all worksheets should waste less space.
- Add the 11 remaining word families (36 in all). StoryLoom chooses them.
- Word Play goes to 36 weeks.
- c books: yes, in Peter and Jane the c books are writing and phonics workbooks, not more story. **Proposal (owner to confirm):** every one of our weeks keeps a real story, and the c books' job is done by that week's take-home sheets, word family and Word Play.

## Owner's decision (7 Dec, final)
- Backbone: the 2023 Key Words with Peter and Jane edition. It has 36 stories, three per level (the new c books are stories), and 300 Key Words at 14, 16, 20, 23, 25, 27, 30, 33, 35, 37 and 40 new words for levels 1 to 11, with level 12 as consolidation (Ladybird parent guide).
- Mixed in: every National Curriculum Year 1 and Year 2 common exception word, plus one word family a week (phonics). 36 readers, one story every week.
- Each reader uses only its week's words, earlier words and decodable family words (StoryLoom's checker).
- Our copies are the old edition. We still need the 2023 word list (from the 2023 a books or the flash cards). StoryLoom drafts from the old order, capped at those counts, until then.
- Selling on Amazon, TPT and Etsy: no "Peter and Jane", "Ladybird" or "Key Words" in titles, covers or text, and no copied sentences or art. AI-made art has to be disclosed where the shop asks.
