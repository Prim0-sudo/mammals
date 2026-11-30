# Safari landing, batch 4: lions on a rock, and a trial giraffe (30 November 2026, Codex, images only)

The owner likes the safari landing and wants two additions. Read `BRIEF-sprites.md` first: the style, camera, light, strip format, locked framing, transparency and overlay check there all apply here unchanged. Match the existing strips in `sprites/` (see `sprites/contact-sheet.png`) so the new animals sit in the same world.

Save everything in `sprites/` in this folder. Edit no other file. Do not overwrite any existing strip.

## 1. Lions resting on a rock (new)

A pride resting in the open middle of the meadow, calm and sleepy, nothing scary (children aged 4 to 7: no teeth bared, no roaring, no prey).

| File | Frames | Cell (w x h) | What it shows |
|---|---|---|---|
| `lion-rock.png` | 1 | 480 x 260 | A single still picture, no animals: a low, flat-topped granite kopje (warm grey-brown, rounded, a few cracks, a tuft of dry grass at its foot), about 420 px wide and about 120 px tall at its highest. Its flat top is a ledge about 300 px wide where the lions lie. Same ground-line rule: the rock's base sits 6 px above the bottom of the cell. No shadow (the app adds one). |
| `lion-male-rest.png` | 12 | 256 x 176 | An adult male lion with a full golden-brown mane, lying on his belly (sphinx pose) facing LEFT, turned slightly towards the viewer. Body about 190 px long. Loop: slow breathing, a big lazy blink, ears flick (frames 1 to 6), head turns a little towards the viewer and back (7 to 12). Paws and body stay put. |
| `lion-female-rest.png` | 12 | 224 x 144 | A lioness lying on her side facing RIGHT, relaxed, about 170 px long. Loop: slow breathing, tail tip flicks, a gentle yawn with mouth only slightly open (frames 5 to 9, no teeth showing). Body stays put. |
| `lion-cub-play.png` | 12 | 144 x 112 | A lion cub about 90 px long, facing LEFT, sitting then pouncing playfully on the spot at its mother's tail and settling again. Loop is seamless. Feet return to the same spot. |

In these strips the ground line is the bottom of the lion's body where it lies on the rock (6 px above the cell bottom), so the app can stand each lion on the rock's ledge.

## 2. A trial giraffe (owner: "repaint a new one just to check")

The current `giraffe-browse.png` reads young and thin. Paint a second version to compare. Keep the old one.

| File | Frames | Cell (w x h) | What it shows |
|---|---|---|---|
| `giraffe-browse-v2.png` | 16 | 176 x 288 | The same animation as `giraffe-browse.png` (neck stretches up and slightly left to nibble leaves, chews, lowers a little, tail swishes, feet planted), but a **full-grown adult giraffe**: about 260 px tall, a deeper chest and sturdier legs, a thicker, longer neck, darker and larger reticulated patches with clean pale lines, small ossicones with dark tufts, a dark tail tassel. Same framing as the old strip (same cell, same ground line, same body centre x) so it can swap in directly. |

## 3. The photo strip: the child photographs the animals, not the road ahead

In the current `jeep-photo.png` the child raises the camera facing forward (LEFT, along the road). On screen the animals are on the **far side of the jeep**, up into the meadow behind it (the camera looks down from about 60 degrees, so "far side" means up the screen). The owner says it looks like the child is photographing the empty road.

| File | Frames | Cell (w x h) | What it shows |
|---|---|---|---|
| `jeep-photo-v2.png` | 8 | 320 x 224 | The same parked jeep, pixel-identical to frame 1 of `jeep-drive.png` except for the people. The child **turns in the seat towards the far side of the jeep** (away from the viewer, mostly the back of the head and sun hat seen, a little of the face in profile), and lifts the camera **pointing up and away into the scene** (frames 1 to 3), holds it (4 to 6), lowers it and turns back (7 to 8). The ranger turns their head to look the same way and points with one arm (frames 2 to 6). Frame 8 leads back into `jeep-drive.png` frame 1. |

Report the camera lens position in frame 5 in cell pixels, measured from the cell's centre x and its ground line, so the app can put the flash on the lens.

## Checks to save
- `sprites/lions-giraffe-contact.png`: each new strip on a light background, labelled, and the old and new giraffe side by side at the same scale.
- `sprites/lions-size-check.png`: `ground.png` scaled to 1672 x 941 (half size) with these at half size:
  - the rock with its base at (2330, 1060) full size;
  - the male on the left part of the ledge, the lioness on the right part, the cub at the rock's foot to the left at about (2150, 1065);
  - the elephant from `elephant-drink.png` frame 1 at (900, 470) for scale;
  - the old giraffe at (660, 1280) and the new one at (840, 1300).
  It must show the lions are true to size against the elephant and lie right on the ledge. Report the ledge's height above the rock base in cell pixels, and the x range of the ledge, so the app can place the lions.

## Rules
- Afterwards, list anything you are unhappy with, and report the overlay check for each strip (fixed contours within 3 px).
