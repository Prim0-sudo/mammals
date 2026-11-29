# Mammal Discovery Club: savanna waterhole landing, background layers (29 November 2026, Codex, images only)

This is the opening screen of a children's learning app about mammals, for ages 4 to 7 in the UK. The owner chose the scene in `reference-waterhole.png`: an African savanna waterhole seen from about 60 degrees above the horizon (the high three-quarter view of classic action RPG games). Keep its camera angle, warm midday light from the upper left, shadows to the lower right, palette and hand-painted game-world look.

**This batch is the background only, with NO animals at all.** The animals are painted separately later and animated on top, walking the track, bobbing in the water and so on. Leave the ground clear where they will go.

Save the images in `layers/` here. Edit no other file.

## Layout (fractions of the canvas width W and height H)
- **Title:** centred at y 0.16 to 0.30 H. **Explore button:** round, centred, y 0.41 to 0.64 H.
- **Quiet zone:** x 0.24 to 0.76 W, y 0.10 to 0.66 H. Open, even golden grass only, with gentle texture and a few tiny tufts. No trees, rocks, water or track inside it.
- **Waterhole:** a big blue waterhole on the left, about x 0.00 to 0.30 W and y 0.40 to 0.86 H, with muddy banks, reeds and a few flat rocks.
  - Leave clear muddy and grassy bank on its upper right (x 0.06 to 0.28, y 0.22 to 0.46) for an elephant, its calf and a drinking giraffe.
  - Leave open water around x 0.08 to 0.20, y 0.58 to 0.74 for a hippo.
- **Dusty track:**
  - It enters at the top edge around x 0.88 W and winds down the right side (x 0.80 to 0.92) to about y 0.62.
  - It then sweeps left across the lower middle below the button (through about x 0.62 W at y 0.80 H and x 0.42 W at y 0.86 H).
  - It leaves the bottom edge around x 0.32 W.
  - The track is about 0.07 W wide, clear and smooth, with nothing on it. Zebras and a warthog will walk along it.
- **Phone strip:** x 0.37 to 0.63 W is all a phone shows. The track's sweep across the lower middle must pass through it, so phones see the walkers.
- **Trees:** four acacias, two in the top corners and two in the bottom corners. They are not on the track and not in the quiet zone. Add a few rocks and grass clumps near the edges.

## Images
1. **`ground.png`: everything except the tree crowns.**
   - Size: exactly 3344 x 1882 px, opaque RGB.
   - Contents: grass, waterhole, banks, reeds, rocks, track, the tree trunks and the trees' shadows on the ground.
   - Paint 4% extra believable scenery on the left and right and 3% at the top and bottom, as a safety margin for gentle parallax.
2. **`canopy.png`: the four acacia crowns only.**
   - Same size and same camera, lined up exactly with their trunks in `ground.png`.
   - PNG with genuine transparent alpha, soft natural edges, no halo and no painted checkerboard.
   - This sits in front of the animals and moves slightly for depth.
3. **`check.png`:** `canopy.png` laid over `ground.png`, scaled to 1672 x 941. Draw thin light outlines of the title box, the button circle, the quiet zone and the phone strip on it. This is for checking only.

## Rules
- No animals, birds, people, vehicles, text, letters, logos, UI or frames.
- The track and the waterhole banks must be smooth and clear enough for animals to stand or walk on them.

Afterwards, list anything you are unhappy with.
