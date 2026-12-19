// Painted art from Codex that the games, the landing and the app backdrop use once it arrives.
// Install a piece by converting it to WebP at quality 85 as assets/painted/<id>.webp, then add its
// id to READY. Until then every screen keeps its fallback look (the landing background picture),
// so nothing breaks while art is out.
// 29 November 2026: the owner replaced the Burrow Bank with a savanna safari scene, seen from a high
// three-quarter angle (docs/landing-art/2026-11-29-safari/).
// 8 December 2026: the owner found the gold grass "to yellow" and asked for it to change over time; the
// ground also comes in three greener shades (the yellow grass recoloured with ffmpeg huesaturation).
const LANDING = ["ground", "ground-soft", "ground-olive", "ground-green", "emblem"];
// 25 November 2026: the owner approved the six painted game cards (docs/menu-art/).
const GAME_CARDS = ["checkup", "homes", "nursery", "otter", "dash", "bat"];
// 4 December 2026: the owner approved the education game scenes (docs/game-art/originals/scenery/education/).
const GAME_SCENES = ["checkup", "homes", "nursery"].flatMap((g) => [`games/scene-${g}-back`, `games/scene-${g}-front`]);
// 14 Dec 2026: the check-up rug was cut out of scene-checkup-front into its own piece, drawn under each visitor.
export const READY = new Set([...LANDING.map((n) => `landing/${n}`), ...GAME_CARDS.map((g) => `games/card-${g}`), ...GAME_SCENES, "games/checkup-rug",
  // 19 Dec 2026: painted Easy / Medium / Hard level cards for all six games (docs/menu-art/2026-12-19-levels-phonics/).
  ...GAME_CARDS.flatMap((g) => ["easy", "medium", "hard"].map((l) => `games/level-${g}-${l}`))]);

let where = (id) => `assets/painted/${id}.webp`;
export const painted = (id) => (READY.has(id) ? where(id) : null);
// The browser checks point painted ids at stand-in pictures with this.
export const usePaintedSource = (fn) => { where = fn; };

// Every background is layered (blueprint ART-AND-ANIMATION, "Layered backgrounds"): planes painted
// from one camera, each with a depth from 0 (still) to 1 (moves the most), plus loose clouds.
// A scene only switches over when all its planes are ready; clouds are added one by one.
export const SCENES = {
  // The landing and the app backdrop behind every screen: the savanna safari. The animals and the
  // jeep are sprites on their own plane above the ground (landing-savanna.js).
  backdrop: {
    layers: [["landing/ground", 0.3]],
    clouds: [],
    // The grass slowly turns from gold to green and back: one step every shadeMinutes, a slow fade between.
    shades: ["landing/ground-soft", "landing/ground-olive", "landing/ground-green"],
    shadeMinutes: 3, // owner 9 Dec 2026: every 3 minutes with a 30-second fade (kept)
    shadeFade: 30,
  },
  // The three education games without scenery (owner, 4 Dec 2026). Brief: docs/game-art/codex-scenery-education.md.
  // Each is a painted back plane and a front plane with a transparent top; until both are in READY the
  // games keep their gradient.
  checkup: { layers: [["games/scene-checkup-back", 0.1], ["games/scene-checkup-front", 0.25]], clouds: [], amount: 0.6 },
  homes: { layers: [["games/scene-homes-back", 0.1], ["games/scene-homes-front", 0.25]], clouds: [], amount: 0.6 },
  nursery: { layers: [["games/scene-nursery-back", 0.1], ["games/scene-nursery-front", 0.25]], clouds: [], amount: 0.6 },
};

// Safari animals and jeep, measured on the 3344 x 1882 ground layer (docs/landing-art/2026-11-29-safari/).
// Each sprite is one horizontal strip of equal cells (`cell` is [width, height] in layer pixels, drawn
// 1:1 with the ground). The ground line is 6 px above each cell's bottom; x, y is where the feet stand.
// Idlers play a script of [first frame, last frame, frames a second, seconds held on the last frame].
// Walkers and the jeep move along the road (its centre line, right to left); their frame comes from
// the distance travelled, so feet never slide: `stride` is how far one full cycle carries them.
const strip = (name) => `assets/painted/landing/safari/${name}.webp`;
// The warthog and her piglet keep well away from the lions (owner, 30 Nov): they trot along the top of
// the meadow, above the big acacia's canopy and in front of the rhino, down to the waterhole and off the
// left. Trees are painted into the ground and a sprite always draws over them, so the path avoids them.
const WARTHOG_PATH = [[3560, 470], [3100, 455], [2800, 500], [2400, 560], [2000, 610], [1500, 640], [900, 640], [400, 650], [-200, 670]];

export const LANDING_SAVANNA = {
  width: 3344,
  height: 1882,
  depth: 0.3,
  road: [[3600, 1385], [3344, 1425], [3100, 1462], [2800, 1495], [2400, 1525], [1800, 1565], [1200, 1610], [600, 1650], [0, 1692], [-200, 1708]],
  idlers: [
    { name: "elephant", src: strip("elephant-drink"), frames: 16, cell: [288, 224], x: 900, y: 470, script: [[0, 4, 7, 1.4], [5, 9, 7, 0.9], [10, 15, 7, 2.2]] },
    { name: "calf", src: strip("calf-play"), frames: 12, cell: [176, 144], x: 1040, y: 486, scale: 0.75, script: [[0, 5, 8, 0.6], [6, 11, 8, 1.8]], delay: 0.7 },
    { name: "giraffe", src: strip("giraffe-browse-v2"), frames: 16, cell: [176, 288], x: 660, y: 1280, scale: 1.2, script: [[0, 7, 7, 1.6], [8, 15, 7, 2.4]] },
    { name: "giraffe", src: strip("giraffe-browse-v2"), frames: 16, cell: [176, 288], x: 455, y: 1268, scale: 1.1, flip: true, script: [[0, 7, 6, 2.2], [8, 15, 6, 1.4]], delay: 2.1 },
    { name: "rhino", src: strip("rhino-graze"), frames: 12, cell: [240, 160], x: 2840, y: 400, scale: 0.85, script: [[0, 11, 6, 0.8]], delay: 1.2 },
    // The Big Five (owner, 30 Nov): the buffalo drinks on the waterhole's north shore (owner, 30 Nov), and the
    // leopard lies along a branch of the big acacia on the right (its strip carries its own bit of branch,
    // turned to follow the fork). Spots come from the Codex size check (BRIEF-big-five.md).
    { name: "buffalo", src: strip("buffalo-drink"), frames: 12, cell: [256, 176], x: 585, y: 292, scale: 0.6, script: [[0, 3, 6, 0.4], [4, 7, 5, 1.5], [8, 11, 6, 2.2]], delay: 0.9 },
    { name: "leopard", src: strip("leopard-branch"), frames: 12, cell: [256, 160], x: 3049, y: 709, scale: 0.6, rotate: -30, script: [[0, 11, 5, 2.5]], delay: 1.8 },
    // Lions resting in the shade of the small acacia right of the badge (owner, 30 Nov; the rock was out of place).
    // The tree's trunk foot is at (2645, 1150) and its shade falls down-right, so a soft shade patch (a plain
    // ellipse, its centre 94 px x scale above y) lies there under the lions. Lions and buffalo at 0.6 so they read
    // about half an elephant long, as in life. The resting cub (batch 7) lies in front of them.
    // On a phone that acacia sits behind the Explore badge, so the pride rests in the open grass below the
    // road instead (`narrow`, 30 Nov), above the rocks at the bottom, and the shade patch is left out.
    { name: "shade", src: strip("acacia-shade"), frames: 1, cell: [640, 200], x: 2775, y: 1236, scale: 0.65, z: 900, narrow: false, script: [[0, 0, 1, 10]] },
    { name: "lion", src: strip("lion-male-rest"), frames: 12, cell: [256, 176], x: 2840, y: 1180, narrow: [2530, 1695], scale: 0.6, script: [[0, 5, 6, 1.5], [6, 11, 6, 2.5]] },
    { name: "lioness", src: strip("lion-female-rest"), frames: 12, cell: [224, 144], x: 2715, y: 1170, narrow: [2405, 1685], scale: 0.6, script: [[0, 11, 6, 2]], delay: 1.4 },
    { name: "cub", src: strip("lion-cub-rest"), frames: 12, cell: [160, 112], x: 2785, y: 1198, narrow: [2475, 1713], scale: 0.6, script: [[0, 11, 5, 2.5]], delay: 0.6 },
  ],
  // The zebras walk the road right to left; `gap` is how far behind the leader each one walks.
  walkers: [
    { name: "zebra", src: strip("zebra-walk"), frames: 16, cell: [192, 160], stride: 100, gap: 0, lane: 4, scale: 0.9 },
    { name: "zebra", src: strip("zebra-walk"), frames: 16, cell: [192, 160], stride: 100, gap: 190, lane: -6, scale: 0.85, phase: 5 },
    { name: "zebra", src: strip("zebra-walk"), frames: 16, cell: [192, 160], stride: 100, gap: 400, lane: 0, scale: 0.87, phase: 10 },
  ],
  walkSpeed: 70,
  // Rovers walk their own path across the grass on their own clock (owner, 30 Nov: the warthog off the
  // road). The warthog trots from the right, behind the open middle, past the waterhole and off the left.
  rovers: [
    { name: "warthog", src: strip("warthog-walk"), frames: 16, cell: [128, 96], stride: 64, speed: 64, delay: 6, pause: 8, path: WARTHOG_PATH, scale: 0.65 },
    // Her piglet: the same strip at a bit under half size (a third was too small to read), trotting a little way behind her.
    { name: "warthog", src: strip("warthog-walk"), frames: 16, cell: [128, 96], stride: 64, speed: 64, delay: 6, pause: 8, path: WARTHOG_PATH, gap: 60, scale: 0.4, phase: 4 },
    // The cheetah dashes across the open meadow below the badge now and then (owner, 30 Nov).
    { name: "cheetah", src: strip("cheetah-run"), frames: 12, cell: [256, 144], stride: 450, speed: 900, scale: 0.55, delay: 22, pause: 34,
      path: [[3650, 1385], [2400, 1420], [1200, 1440], [-300, 1450]] },
  ],
  // Road order (owner, 30 Nov): the jeep comes first and stops for a photo at each of `stops` (distance
  // along the road: under the open middle, then in front of the giraffes) and drives off; then the zebras
  // walk the road; only once they have gone does the jeep drive straight through again.
  // At 0.8 the jeep sits true to life against the elephant (owner, 1 Dec); wheel, camera and dust scale with it.
  jeep: { drive: strip("jeep-drive"), photo: strip("jeep-photo-v2"), driveFrames: 4, photoFrames: 8, cell: [320, 224], scale: 0.8, wheel: 29, stops: [1250, 3050], lane: 8, camera: [67, -104] },
  // Under reduced motion the group, the jeep and each rover stand at these distances along their paths.
  still: { group: 2100, jeep: 1250, rover: 1500 },
};
