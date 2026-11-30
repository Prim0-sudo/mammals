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
