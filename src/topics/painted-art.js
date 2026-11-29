// Painted art from Codex that the games, the landing and the app backdrop use once it arrives.
// Install a piece by converting it to WebP at quality 85 as assets/painted/<id>.webp, then add its
// id to READY. Until then every screen keeps its fallback look (the landing background picture),
// so nothing breaks while art is out.
// 29 November 2026: the owner replaced the Burrow Bank with a savanna safari scene, seen from a high
// three-quarter angle (docs/landing-art/2026-11-29-safari/).
const LANDING = ["ground", "emblem"];
// 25 November 2026: the owner approved the six painted game cards (docs/menu-art/).
const GAME_CARDS = ["checkup", "homes", "nursery", "otter", "dash", "bat"];
export const READY = new Set([...LANDING.map((n) => `landing/${n}`), ...GAME_CARDS.map((g) => `games/card-${g}`)]);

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
  },
};

// Safari animals and jeep, measured on the 3344 x 1882 ground layer (docs/landing-art/2026-11-29-safari/).
// Each sprite is one horizontal strip of equal cells (`cell` is [width, height] in layer pixels, drawn
// 1:1 with the ground). The ground line is 6 px above each cell's bottom; x, y is where the feet stand.
// Idlers play a script of [first frame, last frame, frames a second, seconds held on the last frame].
// Walkers and the jeep move along the road (its centre line, right to left); their frame comes from
// the distance travelled, so feet never slide: `stride` is how far one full cycle carries them.
const strip = (name) => `assets/painted/landing/safari/${name}.webp`;
export const LANDING_SAVANNA = {
  width: 3344,
  height: 1882,
  depth: 0.3,
  road: [[3600, 1385], [3344, 1425], [3100, 1462], [2800, 1495], [2400, 1525], [1800, 1565], [1200, 1610], [600, 1650], [0, 1692], [-200, 1708]],
  idlers: [
    { name: "elephant", src: strip("elephant-drink"), frames: 16, cell: [288, 224], x: 900, y: 470, script: [[0, 4, 7, 1.4], [5, 9, 7, 0.9], [10, 15, 7, 2.2]] },
    { name: "calf", src: strip("calf-play"), frames: 12, cell: [176, 144], x: 1050, y: 486, script: [[0, 5, 8, 0.6], [6, 11, 8, 1.8]], delay: 0.7 },
    { name: "giraffe", src: strip("giraffe-browse"), frames: 16, cell: [176, 288], x: 660, y: 1280, script: [[0, 7, 7, 1.6], [8, 15, 7, 2.4]] },
    { name: "giraffe", src: strip("giraffe-browse"), frames: 16, cell: [176, 288], x: 840, y: 1300, scale: 0.9, script: [[0, 7, 6, 2.2], [8, 15, 6, 1.4]], delay: 2.1 },
    { name: "rhino", src: strip("rhino-graze"), frames: 12, cell: [240, 160], x: 2840, y: 400, script: [[0, 11, 6, 0.8]], delay: 1.2 },
  ],
  // The group walks the road right to left; `gap` is how far behind the leader each one walks.
  walkers: [
    { name: "zebra", src: strip("zebra-walk"), frames: 16, cell: [192, 160], stride: 100, gap: 0, lane: 4 },
    { name: "zebra", src: strip("zebra-walk"), frames: 16, cell: [192, 160], stride: 100, gap: 190, lane: -6, scale: 0.94, phase: 5 },
    { name: "warthog", src: strip("warthog-walk"), frames: 16, cell: [128, 96], stride: 64, gap: 340, lane: 10 },
    { name: "zebra", src: strip("zebra-walk"), frames: 16, cell: [192, 160], stride: 100, gap: 470, lane: 0, scale: 0.97, phase: 10 },
  ],
  walkSpeed: 100,
  // The jeep follows the group, stops for a photo at `stop` (distance along the road), then drives on.
  jeep: { drive: strip("jeep-drive"), photo: strip("jeep-photo"), driveFrames: 4, photoFrames: 8, cell: [320, 224], wheel: 36, stop: 1150, lane: 8, keepBack: 420, camera: [52, -116] },
  // Under reduced motion the group and the jeep stand at these distances along the road.
  still: { group: 2100, jeep: 1150 },
};

// Landing spots where flying animals stop. Mammals has no fliers; the savanna animals walk instead.
export const LANDING_SPOTS = { layer: "landing/ground", width: 0, height: 0, left: [], right: [] };
export const spotsReady = (spots = LANDING_SPOTS, source = painted) =>
  !!(spots.width && spots.height && source(spots.layer) && (spots.left.length || spots.right.length));
