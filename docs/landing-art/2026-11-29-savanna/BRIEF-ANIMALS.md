# Mammal Discovery Club: savanna landing, animal sprites (29 November 2026, Codex, images only)

The background is done: `layers/check.png` (ground plus tree crowns). `reference-waterhole.png` is the concept the owner chose. Paint the animals as separate cut-out sprites that the game animates on top. Match the reference exactly:
- the same high three-quarter camera, looking down from about 60 degrees above the horizon, so you see each animal's back and also some of its side and face;
- the same warm midday light from the upper left;
- the same hand-painted game-world style;
- realistic, friendly proportions, not chibi;
- calm and gentle, with mouths closed. Nothing scary.

Save everything in `sprites/` here. Edit no other file.

## Shared rules (every image)
- PNG with genuine transparent alpha (RGBA). Clean soft edges, no halo, no fringe, no painted checkerboard. Check each one on black and on white.
- Each animal has its own soft contact shadow falling to the lower right on the transparent background, painted as part of the sprite. There is no ground, grass, water or prop, except where noted for the hippo.
- **The poses of one animal must line up EXACTLY.** They are swapped in place. Keep the same canvas, the same scale, and the same position of the feet and body. Only the detail named below changes.
- One animal per image. No text.

## Sprites
1. **Elephant mother** (African elephant, grey). Canvas 640 x 640, standing on the bank facing the viewer's left at three-quarters, feet near the bottom.
   - `elephant-1.png`: trunk hanging down.
   - `elephant-2.png`: trunk curled up high.
   - `elephant-3.png`: ears spread wide.
2. **Elephant calf** (small, about half her height). Canvas 400 x 400, same facing.
   - `calf-1.png`: standing.
   - `calf-2.png`: ears flapped out.
   - `calf-3.png`: head dipped, trunk to the ground.
3. **Giraffe.** Canvas 640 x 800, facing the viewer's left at three-quarters, feet at the bottom.
   - `giraffe-1.png`: standing tall, neck up.
   - `giraffe-2.png`: front legs splayed, neck bent right down to drink at ground level.
4. **Hippo** in the water. Canvas 480 x 360. Show only what is above the water: its head, ears, eyes and nostrils, and the top of its back. The bottom edge is the waterline, a soft horizontal edge with no water painted.
   - `hippo-1.png`: ears up.
   - `hippo-2.png`: ears flicked and eyes closed.
   - `hippo-3.png`: sunk lower, only the eyes, ears and nostrils showing.
5. **Zebra walk cycle.** Canvas 420 x 420. One plains zebra walking towards the viewer's LEFT and slightly towards the viewer (down-left diagonal), at a calm walk. Four frames of one smooth walking loop, the same zebra:
   - `zebra-walk-1.png` to `zebra-walk-4.png`.
   - The body stays in the same place; only the legs, head nod and tail change.
6. **Warthog trot cycle.** Canvas 360 x 360, same direction (down-left), tail up, tusks small:
   - `warthog-trot-1.png` to `warthog-trot-4.png`, a smooth trotting loop.

## Also deliver
`contact-sheet.png`: every sprite on a mid-green background, one animal per row, labelled with its file name.

Afterwards, list anything you are unhappy with, especially any frame that doesn't line up with its animal's other frames.
