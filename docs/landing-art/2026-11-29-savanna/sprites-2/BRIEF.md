# Mammal Discovery Club: savanna landing, animal sprites round 2 (29 November 2026, Codex, images only)

The owner says the animals in `../sprites/` move strangely in the game: there are too few frames, so each change is a jump. **Redraw every animal completely from scratch** with twice as many frames. Don't build the new frames from the old images. Also paint two whole trees.

The background is `../layers/check.png`; the scene the owner chose is `../reference-waterhole.png`. Match it:
- the same high three-quarter camera, looking down from about 60 degrees above the horizon (you see each animal's back and also some of its side and face);
- the same warm midday light from the upper left, with shadows falling to the lower right;
- the same hand-painted game-world style;
- realistic, friendly proportions, not chibi;
- calm and gentle, with mouths closed. Nothing scary.

Save everything in this folder (`sprites-2/`). Edit no other file.

## How to keep the frames of one animal matching (important)
- Paint ALL the frames of one animal together in ONE image: a single horizontal strip, with the same animal repeated in a row of equal cells, so it is the same individual at the same size in every cell. Then cut the strip into the separate frame files.
- In every frame of one animal, the body stays at exactly the same spot and scale on the canvas. The feet that are on the ground stay on the same baseline. Only the moving part changes.
- Each frame differs from the next by a SMALL step, so playing them in order looks smooth. Walk and trot frames must loop: the last frame leads back into the first.
- Keep the strips in the folder too (`<name>-strip.png`).

## Shared rules (every frame)
- PNG with genuine transparent alpha (RGBA). Clean soft edges, no halo, no fringe, no painted checkerboard. Check each one on black and on white.
- Each animal has its own soft contact shadow to the lower right, painted as part of the sprite. There is no ground, grass or prop.
- One animal per image. No text.

## Animals (frames in playing order)
1. **Elephant mother** (African elephant). Canvas 640 x 640, facing the viewer's left at three-quarters, feet near the bottom. Six frames `elephant-1.png` to `elephant-6.png`:
   1 trunk hanging down; 2 trunk lifted halfway; 3 trunk curled up high; 4 trunk back down, ears starting to open; 5 ears spread wide; 6 ears half closed again.
2. **Elephant calf** (about half her height). Canvas 400 x 400, same facing. Six frames `calf-1.png` to `calf-6.png`:
   1 standing; 2 ears half out; 3 ears flapped right out; 4 standing, head starting to dip; 5 head dipped, trunk to the ground; 6 head coming back up.
3. **Giraffe.** Canvas 640 x 800, facing the viewer's left at three-quarters, feet at the bottom. Four frames `giraffe-1.png` to `giraffe-4.png`:
   1 standing tall, neck up; 2 front legs starting to spread, neck lowered halfway; 3 front legs splayed, head right down at ground level, drinking; 4 neck halfway back up, legs coming together.
4. **Hippo in the water.** Canvas 480 x 360. Only what is above the water: head, ears, eyes, nostrils and the top of its back. The bottom edge is a soft, straight, horizontal waterline with no water painted. Facing the viewer's right at three-quarters. Six frames `hippo-1.png` to `hippo-6.png`:
   1 ears up, eyes open; 2 ears flicked; 3 ears flicked, eyes closed; 4 eyes open, sinking a little; 5 sunk low, only eyes, ears and nostrils showing; 6 rising halfway back up.
5. **Zebra walk cycle.** Canvas 420 x 420. One plains zebra walking towards the viewer's LEFT and slightly towards the viewer (a down-left diagonal), at a calm walk. Eight frames `zebra-walk-1.png` to `zebra-walk-8.png` making one smooth looping stride. The body stays in place; only the legs, a gentle head nod and the tail change.
6. **Warthog trot cycle.** Canvas 360 x 360, same down-left direction, tail up, tusks small. Eight frames `warthog-trot-1.png` to `warthog-trot-8.png` making one smooth looping trot.

## Trees
Whole acacia trees, each a single image: trunk, crown and the shadow on the ground together, so the crown can never come apart from its trunk. The same camera, light and style as the four trees in `../layers/check.png`.
- `tree-1.png`: canvas 1000 x 1000, a medium umbrella acacia, the trunk base near the bottom centre.
- `tree-2.png`: canvas 700 x 700, a smaller young acacia.

## Also deliver
`contact-sheet.png`: every frame on a mid-green background, one animal per row, labelled with its file name, then the two trees.

Afterwards, list anything you are unhappy with, especially any frame that does not line up with the others of its animal.
