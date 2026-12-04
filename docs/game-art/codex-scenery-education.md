# Education games scenery: Codex brief (4 December 2026)

The owner: the education games in Mammal Games have no backgrounds. Burrow Dash, Otter Dive and Bat Night Hunt have Codex scenery; **Mammal Check-up, Home Before Dark and Nursery Round-up** still show a flat colour. This brief paints one scene for each.

The code is ready. `SCENES` in `src/topics/painted-art.js` lists the planes, and each game mounts them behind its play pieces once both planes are in `READY`. Until then the game keeps its gradient.

## Style

- Match the game sprites and the bat, dash and otter scenery: lifelike, natural light, soft upper-left key light.
- No outlines, text, labels, signs, posters, frames, people or animals. The animals are added by the game.
- Keep it softer and a little less saturated than the animals, so the play pieces stand out.

## Format

Each scene is two planes painted from one camera.

| Plane | Size | What |
|---|---|---|
| `scene-<game>-back.webp` | 2400 × 1600, opaque | The whole scene. |
| `scene-<game>-front.webp` | 2400 × 1600, RGBA | Only the nearest strip of the scene along the bottom. Transparent everywhere else. |

The game crops the planes with `cover` for screens from wide (16:9) to upright (3:4). So:

- Keep every important detail inside the **central 1200 × 1200**.
- Keep the middle calm, with no busy pattern, because the game draws its pieces there.
- The planes move a little for depth, so paint 4% more on each side than you need.

Install each plane as WebP quality 85 at `assets/painted/games/scene-<game>-<plane>.webp`. Then add the six ids to `READY` in `src/topics/painted-art.js` (for example `games/scene-checkup-back`).

## 1. Mammal Check-up: a vet's room (`checkup`)

**How the game uses it.** The visitor animal stands on the floor in the left 60%, its feet at about 78% of the height. The checks and the Mammal / Not a mammal stamps sit over the right 40%.

- **Back:** a bright, friendly vet's room seen straight on.
  - Soft mint-green walls, and a window on the left showing a sunny garden.
  - A low wooden shelf on the right with jars, a folded towel and a stethoscope. Keep it plain, because the panel covers it.
  - Pale wood or tiled floor from 72% of the height down.
- **Front:** a soft round rug or examination mat on the floor where the visitor stands (left half), and the near floor edge. Transparent above 70%.

## 2. Home Before Dark: a meadow at sunset (`homes`)

**How the game uses it.**

- The paths are drawn over the whole picture as a map, from the start on the left to the homes on the right.
- The sky is only the top 12–15%.
- The game darkens the whole scene towards night itself, so paint it at golden hour, not at night.

The scene:

- **Back:** an English meadow seen from a high three-quarter angle.
  - A thin strip of warm orange sky with a low sun, top right.
  - A hedge and a few trees on the far edge.
  - Then a wide, even, gently rolling grass field down to the bottom. Keep it plain, with no paths, because the game draws them.
- **Front:** tufts of long grass, clover and a few wild flowers (buttercups, daisies) along the bottom 12% and the very corners. Transparent elsewhere.

## 3. Nursery Round-up: a farm meadow (`nursery`)

**How the game uses it.** The babies wander on the grass in the upper 60%. The mothers stand on cards in a row along the bottom 35%.

- **Back:** a sunny farm meadow seen at child height.
  - Sky in the top 25%.
  - Far away: a low wooden fence, a small red barn and a few trees.
  - Then flat, even green grass down to the bottom.
- **Front:** a few grass tufts, daisies and a fence post at the left and right edges, low down. Transparent elsewhere. Leave the middle bottom clear, because the mother cards sit there.

## How to work (as before)

- Run Codex one job at a time.
- Keep the originals in `docs/game-art/originals/scenery/education/`.
- Send the owner a contact sheet of each scene (back, front, and both together) before installing.
- After installing, check each game at PC, tablet and phone size. The play pieces must stay easy to see. Home Before Dark must still go dark towards the end of the round.
