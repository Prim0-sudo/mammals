# Safari landing: repaint the zebra and warthog walks so their hooves really push off the ground (29 November 2026, Codex, images only)

The app moves `zebra-walk.png` and `warthog-walk.png` along the road. In the current strips the hooves that stand on the ground barely move from frame to frame, so as the body glides along the road the feet skate. A walk on the spot needs every grounded hoof to slide steadily **backwards** (to the right, because the animal faces left) at the walking speed, then lift and swing forward.

Save everything in `sprites/`. Edit no other file. The old strips are backed up in `sprites/old-walks/`.

## The exact hoof plan
For each animal there is a chart and a data file:
- `sprites/zebra-walk-hoof-chart.png` and `sprites/zebra-walk-hooves.json`
- `sprites/warthog-walk-hoof-chart.png` and `sprites/warthog-walk-hooves.json`

The chart shows the old frames faintly (3x size) with four coloured markers per frame: blue = near hind, red = near front, cyan = far hind, orange = far front. A **filled** marker means that hoof is on the ground there; a **hollow** marker means it is lifted and swinging forward. The JSON gives the same positions in cell pixels: `[x, y, "ground" | "lifted"]`, frame by frame.

- Zebra: cells 192 x 160. One cycle (16 frames) carries it 100 px, so a grounded hoof moves 6.25 px to the right every frame.
- Warthog: cells 128 x 96. One cycle carries it 64 px, so 4 px per frame. It walks briskly (the same four-beat pattern), tail up.

## What to paint
- Repaint both strips so the **bottom of each hoof lands within 3 px of its marker in every frame**. Grounded hooves sit exactly on the ground line (6 px above the cell bottom). Lifted hooves are raised a little and the leg bends at the knee or hock while swinging.
- Keep everything else from the current strips: the same individual, the same size, the same body position (the body stays centred and level apart from a gentle bob of 1 to 2 px with each step), the same style, light and transparent background.
- Painting legs precisely is the hard part. A good way: keep each old frame's head, body and tail, and repaint only the legs into the positions the chart asks for (by editing each frame, or by painting a new grid sheet with the chart as a guide and then checking). Near legs are fully visible; far legs are partly hidden behind the body and near legs and are slightly darker.
- Same file names and sizes as before: `zebra-walk.png` (3072 x 160, 16 cells) and `warthog-walk.png` (2048 x 96, 16 cells). RGBA, clean soft edges, no halo, no ground, no shadow.

## Check (required)
- For every frame, find the lowest opaque pixels of each hoof and compare them with the JSON. Report the worst error per strip. Any hoof more than 3 px off: fix that frame and check again.
- Also save `sprites/walks-check.png`: both new strips, each frame with the chart's markers drawn over it at 3x size, so the owner can see the hooves land on the markers.
- Lay the frames over each other: the head and body outline must still match to within 3 px.

## Rules
- Children aged 4 to 7: gentle and friendly.
- Afterwards, list anything you are unhappy with.
