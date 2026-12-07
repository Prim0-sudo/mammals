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
