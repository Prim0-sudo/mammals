# Safari landing, batch 2: every animal and the jeep as smooth sprite strips (29 November 2026, Codex, images only)

The opening screen now has its finished background, `ground.png` (3344 x 1882). The app animates small sprites on top of it. The last attempt looked choppy because each animal had only a few drawings that did not match. This time every animal is drawn **from scratch**, with **twice as many frames**, and **every frame is the same individual at exactly the same size**.

Save everything in `sprites/` in this folder. Edit no other file.

## Style
- Match `mockup.png` (the owner's chosen look) and `style-animals.png`: hand-painted game-world animals, friendly and realistic, not cartoon-faced. Warm midday light from the upper left.
- Camera from about 60 degrees above, the same as the ground.
- Mammals only. Children aged 4 to 7: calm and gentle, nothing scary.

## How to paint each strip (important)
- Paint each animation **in one image generation as a grid sheet** (for example 4 x 4 cells for 16 frames, 4 x 3 for 12), so every frame is the same individual in the same style. Paint large, then scale down to the cell size below.
- Then join the cells into **one horizontal strip** PNG: `<name>.png`, frames left to right, each cell exactly the size given.
- **Locked framing:** in every cell the animal is the same size, the ground line (bottom of the hooves or tyres) sits exactly 6 px above the bottom of the cell, and the body's centre stays at the same x. Walkers walk on the spot; the app moves them along the road.
- RGBA with genuine transparent alpha. Clean soft edges, no halo, no painted checkerboard, no ground, no grass, no cast shadow (the app adds a soft shadow).
- The loop must be seamless: the last frame leads straight back into the first.
- Check: lay all frames of a strip over each other. Apart from the moving parts, the outline and size must match to within 3 px. Fix any frame that jumps.

## The sprites
Sizes are in background pixels: the elephant's body is about 230 px long, and everything else is true to scale against it.

| File | Frames | Cell (w x h) | What it shows |
|---|---|---|---|
| `zebra-walk.png` | 16 | 192 x 160 | A plains zebra walking, side view facing LEFT, turned very slightly towards the viewer. Body about 140 px long. A full, natural walk cycle (four-beat walk, legs never sliding), head nodding gently with each step, tail swaying. |
| `warthog-walk.png` | 16 | 128 x 96 | A warthog trotting gently, same view, facing LEFT, tail held up. Body about 92 px long. |
| `elephant-drink.png` | 16 | 288 x 224 | An African elephant mother standing side-on, facing LEFT, at the water's edge. Body about 230 px long. Loop: trunk lowers to the water (frames 1 to 5), sips, curls up to the mouth (6 to 10), lowers again (11 to 16). Ears flap slowly through the loop. Feet stay planted. |
| `calf-play.png` | 12 | 176 x 144 | Her calf, about 130 px long, facing LEFT. Loop: trunk swings and curls playfully, ears flap, a small head toss. Feet stay planted. |
| `giraffe-browse.png` | 16 | 176 x 288 | A giraffe about 250 px tall, side-on facing LEFT. Loop: neck stretches up and slightly left to nibble leaves above it (the tree is not painted), chews, lowers a little, tail swishes. Feet stay planted. |
| `rhino-graze.png` | 12 | 240 x 160 | A white rhino about 190 px long, facing LEFT, head down grazing. Loop: head nudges along the grass, ears twitch, tail flicks. Feet stay planted. |
| `jeep-drive.png` | 4 | 320 x 224 | An open green safari jeep, about 250 px long, side view facing LEFT, turned slightly towards the viewer like `mockup.png`. A friendly ranger in a sun hat drives; a child in a sun hat sits in the back holding a camera in their lap. The four frames differ ONLY in the wheels turning (a quarter turn each). Body, people and everything else identical. |
| `jeep-photo.png` | 8 | 320 x 224 | The same jeep, parked, wheels still. The child lifts the camera to their eye (frames 1 to 3), holds it (4 to 6), lowers it (7 to 8); the ranger turns their head to look. Everything else identical to `jeep-drive.png`, pixel-aligned with it so the app can swap between them. |

Also save, for the owner and for checking:
- `sprites/contact-sheet.png`: every strip one under another on a light background, each labelled.
- `sprites/size-check.png`: `ground.png` scaled to 1672 x 941, with frame 1 of each sprite at half size standing at: elephant (900, 470), calf (1040, 480), giraffes (660, 1280) and (840, 1300), rhino (2840, 400), jeep on the road at (2800, 1500), three zebras and the warthog on the road at about (1900, 1550), (2080, 1540), (2260, 1530) and (2420, 1525). Positions are full-size ground pixels of the hooves or tyres; halve them for the check picture. It must show that the sizes look true and the animals stand right on the ground.

## Rules
- Afterwards, list anything you are unhappy with, and report the overlay check for each strip.
