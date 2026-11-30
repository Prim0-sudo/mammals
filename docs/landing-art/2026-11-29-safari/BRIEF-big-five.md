# Safari landing, batch 5: the Big Five, plus a cheetah (30 November 2026, Codex, images only)

The owner wants the Big Five on the landing. The scene already has the elephant and the rhino, and batch 4 (`BRIEF-lions-giraffe.md`) adds the lions. This batch adds the **buffalo** and the **leopard**, and a **cheetah** that dashes across the meadow.

Read `BRIEF-sprites.md` first. The style, camera, light, strip format, locked framing (ground line 6 px above the cell bottom, body centre at the same x), transparency, seamless loops and the 3 px overlay check all apply here unchanged. Match the existing strips (`sprites/contact-sheet.png`) and, if they exist by now, the lions from batch 4.

Save everything in `sprites/` in this folder. Edit no other file. Do not overwrite any existing file.

Children aged 4 to 7: calm, friendly and realistic. Nothing scary: no teeth bared, no hunting, no prey.

| File | Frames | Cell (w x h) | What it shows |
|---|---|---|---|
| `buffalo-drink.png` | 12 | 256 x 176 | An African (Cape) buffalo, side view facing LEFT, turned slightly towards the viewer, at the water's edge. Body about 200 px long (big and heavy, a little smaller than the elephant's 230 px), dark grey-black, the broad curled horn boss. Loop: head lowers to drink (frames 1 to 4), sips (5 to 8), lifts with a little head shake and ear flick (9 to 12). Feet stay planted. |
| `leopard-branch.png` | 12 | 256 x 160 | A leopard lying stretched along a horizontal tree branch, facing LEFT, legs dangling either side, tail hanging down. Body about 150 px long. **Paint the branch it lies on** (a short length of acacia branch, bark matching the trees in `ground.png`, about 230 px long, ends fading to nothing so it blends into the painted tree). Loop: slow breathing, the tail tip curls and swings (all frames), a lazy blink and head lift (frames 6 to 9). The branch never moves. Ground line rule does not apply: centre the branch vertically at y = 110 in each cell. |
| `cheetah-run.png` | 12 | 256 x 144 | A cheetah at a full, graceful sprint, side view facing LEFT. Body about 150 px long. A complete gallop cycle (gathered, extended, gathered, with both flight phases), tail out behind for balance. Runs on the spot; the app moves it across the screen fast. Seamless loop. |

## Checks to save
- `sprites/big-five-contact.png`: each new strip on a light background, labelled.
- `sprites/big-five-size-check.png`: `ground.png` scaled to 1672 x 941 (half size) with frame 1 of each at half size:
  - the elephant (`elephant-drink.png`) at (900, 470) for scale;
  - the buffalo at the waterhole's lower shore, at about (560, 620) full size, facing the water. Move it along the shore until it stands on the sand at the water's edge, and report the spot you used;
  - the leopard's branch laid along a real branch of the big acacia on the right (trunk foot at about (3020, 880) full size). Find a spot where the painted branch lines up with a branch of that tree, and report the cell's centre in full-size ground pixels;
  - the cheetah on the open meadow at about (2000, 1150).
  It must show the sizes look true against the elephant.

## Rules
- Afterwards, list anything you are unhappy with, report the overlay check for each strip, and report the two positions asked for above.
