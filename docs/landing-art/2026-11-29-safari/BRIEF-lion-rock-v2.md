# Safari landing, batch 6: the lions' rock, repainted to sit in the scene (30 November 2026, Codex, images only)

The owner says the lions from batch 4 do not blend in and are hard to see. The reasons:
- the lions are golden, the rock (`sprites/lion-rock.png`) is orange-brown, and the meadow is yellow, so the three blur into one warm colour;
- the rock sits straight on the grass with a hard edge, like a sticker. The ground painting (`ground.png`) has a sandy, trampled shore around the waterhole that fades into the grass; the rock has nothing like it.

Read `BRIEF-sprites.md` for the style, camera, light and transparency rules; they apply here. Look at `ground.png`, especially the waterhole shore, and at `sprites/lions-size-check.png` for how batch 4 looks now.

Save in `sprites/`. Edit no other file. Do not overwrite any existing file.

| File | Frames | Cell (w x h) | What it shows |
|---|---|---|---|
| `lion-rock-v2.png` | 1 | 640 x 340 | One still picture, no animals. A low, flat-topped **grey granite** kopje (cool blue-grey to warm grey, pale lichen spots, rounded weathered edges, a few cracks), about 420 px wide and 120 px tall at its highest, with a flat ledge on top about 300 px wide, like the batch 4 rock but grey. Around its base, a **dusty, sandy, trampled patch** of pale ochre earth with a few pebbles and paw-scuffed dust, wider than the rock (about 600 px wide and 200 px deep, an oval seen from 60 degrees). The patch's outer edge **fades softly to transparent** over its last 40 to 60 px, with a few dry grass tufts breaking into it, so it melts into the yellow meadow the way the waterhole shore does in `ground.png`. A soft shadow of the rock falls down-right onto the sand (light from the upper left). Ground line rule: the rock's base (where it meets the sand at the front) is 70 px above the bottom of the cell, centred in x. |

Keep the lions from batch 4 (`lion-male-rest.png`, `lion-female-rest.png`, `lion-cub-play.png`). Do not repaint them.

## Check to save
- `sprites/lion-rock-v2-check.png`: a 900 x 520 crop of `ground.png` at full size centred on (2330, 1000), with the new rock's base at (2330, 1060), the male lion on the left of the ledge, the lioness on the right, the cub on the sand to the left of the rock, each lion at 1.15 times its strip size. Beside it, the same crop with the batch 4 rock for comparison.
- Report: the ledge's height above the rock base in cell pixels, and the ledge's x range from the cell's left edge, so the app can place the lions; and where the cub should sit on the sand (cell pixels).

## Rules
- Afterwards, list anything you are unhappy with.
