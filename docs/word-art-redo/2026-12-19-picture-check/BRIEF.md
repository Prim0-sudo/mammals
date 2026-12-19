# Codex brief: Mammals word pictures, picture-check repaints (19 December 2026)

9 studio-photo word pictures for Mammal Discovery Club that a child aged 3–6 could not read at a glance: two that are too subtle (prey, listen) and seven words that still show a "picture coming" card (grow, adult, life cycle, omnivore, food chain, migrate, endangered). Same look as the installed pictures: open `E:/Projects/Codex/mammals-weekly-game/assets/topics/mammals/vocabulary/lion.png`, `assets/topics/mammals/vocabulary/sniff.png` and `assets/topics/mammals/vocabulary/feed.png` (style only; do not copy their subjects). General rules are in `docs/word-art-redo/codex-new-words-brief.md` and `docs/word-art-redo/codex-redo-brief.md`; this note overrides them where they differ.

Batch note (owner, 19 December 2026): a 4-year-old must see at once what the word is. Where a subject paragraph asks for sound waves, a dotted path, a second or third animal, a row or circle of stages, or soft arrows, the subject paragraph wins over the old "one subject" and "no arrows, lines or motion trails" rules. Keep it simple: no text, letters or numbers, no people, no blood. Everything stays cut out on transparent alpha. Drawn marks (arrows, sound waves, paths) are soft, pale grey or white-edged, a little translucent, never cartoon-thick. Ground is only a small soft-edged patch under the animals, fading into transparency.

## How to build each prompt

Three paragraphs: the shared opening paragraph, the style line, then the subject paragraph for that picture.

**Shared opening paragraph**

```text
Scientific educational word picture for Mammal Discovery Club, ages 4–7. Isolated subject in a 1024 × 1024 square with real transparent alpha. Center the complete intended subject, roughly 85% of the square along its longest dimension, with clear margin and a silhouette legible at 120 px. True species anatomy, faithful natural colors, realistic fur and skin texture, no ink outlines, anthropomorphism, text, watermark, background or ground shadow.
```

**Style line (studio photo, the house style)**

```text
Lifelike studio photograph cutout of the real animal, natural fur sheen and microtexture, soft directional studio light, neutral colour balance, subtle optical depth of field on whiskers and fur tips.
```

## The pictures

| id | word | subject paragraph (meaning) |
|---|---|---|
| prey | prey | A European rabbit, large and sharp in front at the right, sitting up very tall and frozen, both ears straight up, eyes wide, looking back over its shoulder; behind it at the left, smaller and further back, a red fox creeping low through the grass towards it. The rabbit is clearly the one being hunted: it is the biggest, sharpest thing in the picture. Calm, no attack. On a small soft-edged grass patch. (An animal that is hunted and eaten by another animal.) |
| listen | listen | A roe deer, head and shoulders, standing very still with both big ears turned up and forward towards the left; three soft, pale, curved sound-wave arcs come in from the left edge and reach its ears. The ears are large and in sharp focus. (To use your ears to hear.) |
| grow | grow | The same tabby house cat three times in a row on one long soft grass strip, left to right: a tiny kitten, a half-grown young cat, a full-size adult cat, each clearly bigger than the last and all facing right; one long soft pale arrow runs along under them from left to right. (To get bigger as time goes by.) |
| adult | adult | A big full-grown sheep (ewe) standing tall and sharp in front, side view, with her small fluffy lamb standing beside her legs, much smaller and a little behind. The grown-up sheep is clearly the main subject. On a small soft-edged grass patch. (A fully grown animal.) |
| life-cycle | life cycle | Four small sheep scenes arranged in a ring on transparent space, joined by four soft pale curved arrows going round clockwise: at the top a newborn lamb lying in straw; at the right a young lamb standing; at the bottom a full-grown sheep; at the left that grown sheep with a new lamb of her own beside her. Same breed and colours in all four. Plenty of space between them. (The stages of life an animal goes through, from baby to grown-up to babies again.) |
| omnivore | omnivore | A brown bear standing on a small soft-edged patch of ground, holding a silver salmon in its mouth, beside a small bush full of ripe red berries, with one front paw reaching into the berries. Both foods are big and easy to see. (An animal that eats both plants and meat.) |
| food-chain | food chain | Three subjects in a row left to right with space between them: a tuft of green grass, then a European rabbit nibbling towards the grass, then a red fox looking at the rabbit; a soft pale arrow between grass and rabbit and another between rabbit and fox, both pointing right. Each on its own small soft-edged grass patch. (Who eats what: grass is eaten by a rabbit, and a rabbit is eaten by a fox.) |
| migrate | migrate | A long line of caribou (reindeer) walking one behind the other across a long, curving strip of snowy ground that runs from the back left to the front right; the front caribou is big and sharp, the line gets smaller far behind it, and a long soft pale dotted path arrow runs ahead of the leader to show a long journey. (To travel a long way to a new place when the season changes.) |
| endangered | endangered | A Bornean orangutan mother holding her baby, clinging to the trunk of the one last tall tree still standing in a small soft-edged patch of bare ground full of freshly cut tree stumps and logs. The orangutans are big and sharp; the stumps make it clear their forest home is almost gone. Calm and gentle, no people, no machines. (So few of an animal are left that it could die out for ever.) |

## Delivery

PNG 1024 × 1024 RGBA named `<id>.png`, in this folder (docs/word-art-redo/2026-12-19-picture-check/), with `notes.txt` (anything you could not match). Work one picture at a time with your image generation tool. Check each at full size and at 120 px: the word must be obvious. Write only inside this folder; do not change any other file and do not commit.
