// Painted art from Codex that the games, the landing and the app backdrop use once it arrives.
// Install a piece by converting it to WebP at quality 85 as assets/painted/<id>.webp, then add its
// id to READY. Until then every screen keeps its fallback look (the landing background picture),
// so nothing breaks while art is out.
// 29 November 2026: the owner replaced the Burrow Bank with the savanna waterhole, seen from a high
// three-quarter angle (docs/landing-art/2026-11-29-savanna/).
const LANDING = ["ground", "canopy", "emblem"];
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
  // The landing and the app backdrop behind every screen: the savanna waterhole. The animals walk on
  // their own plane between the ground and the tree crowns (landing-savanna.js).
  backdrop: {
    // The crowns move with the ground so they stay on their trunks.
    layers: [["landing/ground", 0.3], ["landing/canopy", 0.3]],
    clouds: [],
  },
};

// Savanna animals, measured on the 3344 x 1882 ground layer (docs/landing-art/2026-11-29-savanna/layers/check.png).
// x, y: where the animal's feet touch the ground; width: how wide its canvas is drawn, in layer pixels;
// aspect: canvas height / width. Idlers swap poses in a loop of [pose, seconds]; walkers follow the
// track (its centre line, from beyond the top edge to beyond the bottom edge) once a lap, then rest.
// Walkers enter from off screen after `delay` seconds, in order: a zebra, the warthog, two zebras.
// Every walker's lap plus rest is 60 s, so the order holds; the warthog starts late enough never to
// catch the first zebra. `still` is where each one stands under reduced motion.
const art = (name, n) => Array.from({ length: n }, (_, i) => `assets/painted/landing/savanna/${name}-${i + 1}.webp`);
const zebra = (delay, still) => ({ name: "zebra", width: 300, aspect: 1, frames: art("zebra-walk", 8), step: 0.08, duration: 46, rest: 14, delay, still });
export const LANDING_SAVANNA = {
  width: 3344,
  height: 1882,
  front: "canopy",
  depth: 0.3,
  track: [[2880, -200], [2950, 100], [3010, 300], [2980, 480], [2900, 680], [2910, 900], [2920, 1080], [2830, 1220], [2650, 1330], [2400, 1410], [2050, 1490], [1700, 1540], [1400, 1570], [1200, 1620], [1060, 1720], [980, 1900], [930, 2220]],
  idlers: [
    { name: "elephant", x: 1180, y: 1160, width: 360, aspect: 1, frames: art("elephant", 6), loop: [[0, 3], [1, 0.3], [2, 1.6], [1, 0.3], [0, 2.5], [3, 0.3], [4, 1.4], [5, 0.3]], fade: 0.2, delay: 0.5 },
    { name: "calf", x: 960, y: 1130, width: 235, aspect: 1, frames: art("calf", 6), loop: [[0, 2.4], [1, 0.2], [2, 0.6], [1, 0.2], [0, 1.8], [3, 0.3], [4, 2], [5, 0.3]], fade: 0.2, delay: 1.3 },
    { name: "giraffe", x: 990, y: 1580, width: 380, aspect: 1.25, frames: art("giraffe", 4), loop: [[0, 6], [1, 0.5], [2, 4.5], [3, 0.5]], fade: 0.35, delay: 2 },
    { name: "hippo", x: 690, y: 1440, width: 300, aspect: 0.75, frames: art("hippo", 6), loop: [[0, 3], [1, 0.25], [2, 1.2], [1, 0.25], [0, 2], [3, 0.4], [4, 3], [5, 0.4]], fade: 0.25, ripple: true },
  ],
  // Whole trees (trunk and crown in one picture) standing among the animals, nearer ones in front.
  trees: [
    { name: "tree", x: 2350, y: 1260, width: 700, aspect: 1, src: "assets/painted/landing/savanna/tree-1.webp" },
    { name: "tree", x: 1950, y: 1800, width: 400, aspect: 1, src: "assets/painted/landing/savanna/tree-2.webp" },
  ],
  walkers: [
    zebra(0.5, 0.62),
    { name: "warthog", width: 220, aspect: 1, frames: art("warthog-trot", 8), step: 0.055, duration: 34, rest: 26, delay: 13, still: 0.5 },
    zebra(18, 0.3), zebra(21, 0.24),
  ],
};

// Landing spots where flying animals stop. Mammals has no fliers; the savanna animals walk instead.
export const LANDING_SPOTS = { layer: "landing/ground", width: 0, height: 0, left: [], right: [] };
export const spotsReady = (spots = LANDING_SPOTS, source = painted) =>
  !!(spots.width && spots.height && source(spots.layer) && (spots.left.length || spots.right.length));
