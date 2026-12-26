// Whose Footprints?: follow a trail in the snow, look closely at three clues, then name the mammal behind the tree.
// Every print and way of walking is drawn from the real animal's track.
import { Pilot, s, shuffled, capital } from "./kit.js";

// size: beside a child's mitten. The third clue tells apart the ones that share the first two.
export const ANIMALS = {
  deer: { name: "deer", foot: "hoof", size: "small", last: "two" },
  horse: { name: "horse", foot: "hoof", size: "big", last: "one" },
  fox: { name: "fox", foot: "paw", size: "small", last: "claws" },
  cat: { name: "cat", foot: "paw", size: "small", last: "no claws" },
  bear: { name: "bear", foot: "paw", size: "big", last: "claws" },
  rabbit: { name: "rabbit", foot: "paw", size: "small", last: "hops" },
};
export const ORDER = ["deer", "bear", "rabbit", "cat", "horse", "fox"];
export const ASK = {
  foot: { say: "Look closely. Is this a hoof or a paw?", picks: ["hoof", "paw"], no: { hoof: "This print has no toe pads. It is a hard hoof.", paw: "Can you see the round toes? That is a soft paw." } },
  size: { say: "Look at the mitten beside it. Is this print big or small?", picks: ["big", "small"], no: { big: "It is as big as the mitten, or bigger.", small: "It is much smaller than the mitten." } },
  two: { say: "How many parts has this hoof got?", picks: ["one", "two"], no: { one: "It is all in one piece, with a gap at the back.", two: "Look for the line down the middle. It has two parts." } },
  claws: { say: "Can you see marks from sharp claws?", picks: ["claws", "no claws"], no: { claws: "Look in front of each toe. There is a little sharp mark.", "no claws": "The toes are smooth. No claw marks here." } },
  hops: { say: "Look along the trail. Did it walk or hop?", picks: ["walks", "hops"], no: { hops: "The prints are in groups with a gap between. It hopped." } },
};
ASK.one = ASK.two;
ASK["no claws"] = ASK.claws;
export const clues = (id) => [["foot", ANIMALS[id].foot], ["size", ANIMALS[id].size], [ANIMALS[id].last, ANIMALS[id].last]];
export const YES = { hoof: "Yes, a hard hoof.", paw: "Yes, a soft paw with toes.", big: "Yes, a big foot!", small: "Yes, a small foot.", one: "Yes, one part.", two: "Yes, two parts.", claws: "Yes, sharp claws.", "no claws": "Yes, no claw marks. Its claws are tucked in.", hops: "Yes, it hops along." };
export function guessLine(id) {
  const { foot, size, last } = ANIMALS[id], tail = { one: "with one part", two: "with two parts", claws: "with claws", "no claws": "with no claw marks" }[last];
  return `${last === "hops" ? "It has small paws and it hops" : `A ${size} ${foot} ${tail}`}. Who is behind the tree?`;
}
// Why the animal on this card did not make these prints.
export function wrongLine(card, id) {
  const a = ANIMALS[card], { foot, size } = ANIMALS[id];
  if (a.foot !== foot) return `A ${a.name} has a ${a.foot}. We found a ${foot}.`;
  if (a.size !== size) return `A ${a.name} has ${a.size} feet. These prints are ${size}.`;
  return { claws: `A ${a.name}'s print shows claws. These don't fit.`, "no claws": `A ${a.name} tucks its claws in. Look at the clues again.`, hops: `A ${a.name} hops. This one walked.` }[a.last];
}
const fits = (id, want) => clues(id).filter(([, v], i) => v === clues(want)[i][1]).length;
// The other two cards are the ones most like the answer, so the clues have to be used together.
export function suspects(id, rnd = Math.random) {
  const others = shuffled(ORDER.filter((x) => x !== id), rnd).sort((a, b) => fits(b, id) - fits(a, id));
  return shuffled([id, ...others.slice(0, 2)], rnd);
}

// One print, about 100 long, with its toes towards the top.
export function print(id, g, fill, hind = true) {
  const o = (cx, cy, rx, ry, turn = 0) => s("ellipse", { cx, cy, rx, ry, fill, transform: `rotate(${turn} ${cx} ${cy})` }, g), p = (d) => s("path", { d, fill }, g);
  if (id === "deer") { p("M-4 -50Q-30 -30 -32 16Q-32 46 -17 48Q-3 46 -4 18Z"); p("M4 -50Q30 -30 32 16Q32 46 17 48Q3 46 4 18Z"); }
  if (id === "horse") p("M-26 46Q-52 16 -44 -16Q-32 -50 0 -50Q32 -50 44 -16Q52 16 26 46L14 38Q34 12 28 -10Q20 -32 0 -32Q-20 -32 -28 -10Q-34 12 -14 38ZM0 -8L13 40H-13Z");
  if (id === "fox" || id === "cat") {
    const claw = id === "fox";
    for (const [x, y, t] of claw ? [[-32, -4, -14], [-13, -28, -5], [13, -28, 5], [32, -4, 14]] : [[-35, -8, -22], [-14, -30, -7], [14, -30, 7], [35, -8, 22]]) {
      o(x, y, claw ? 10 : 12, claw ? 15 : 14, t);
      if (claw) s("path", { d: "M-3.5 0L0 -13L3.5 0Z", fill, transform: `translate(${x + t * 0.27} ${y - 18}) rotate(${t})` }, g);
    }
    p(claw ? "M0 8Q18 14 25 36Q22 46 8 40Q0 37 -8 40Q-22 46 -25 36Q-18 14 0 8Z" : "M0 2Q22 4 31 28Q34 44 20 44Q10 39 0 43Q-10 39 -20 44Q-34 44 -31 28Q-22 4 0 2Z");
  }
  if (id === "bear") {
    for (const [x, y, r] of [[-28, -26, 7], [-15, -33, 8], [0, -36, 8.5], [15, -34, 9], [29, -27, 10]]) { o(x, y, r, r + 1.5); s("path", { d: `M${x - 3} ${y - 13}L${x} ${y - 25}L${x + 3} ${y - 13}Z`, fill }, g); }
    p("M-34 -8Q0 -28 36 -10Q40 10 26 28Q18 52 0 52Q-18 50 -24 26Q-38 8 -34 -8Z");
  }
  if (id === "rabbit") {
    const [w, top] = hind ? [15, -30] : [11, -8];
    hind ? o(0, 10, 15, 38) : o(0, 6, 11, 12);
    for (const [x, y] of [[-0.9, 2], [-0.32, -7], [0.32, -7], [0.9, 2]]) o(x * w, top + y, w * 0.32, w * 0.5, x * 14);
  }
}
// Where the feet fall for a stretch of trail: [along, to the side, hind foot].
export function steps(id, length) {
  const out = [], gait = { deer: [62, 9, 0.44], horse: [84, 17, 0.62], fox: [54, 4, 0.36], cat: [46, 8, 0.32], bear: [92, 25, 0.86] }[id];
  if (id === "rabbit") { for (let d = 30; d < length - 40; d += 132) out.push([d, -4, false], [d + 27, 5, false], [d + 62, -17, true], [d + 66, 17, true]); return { list: out, k: 0.42 }; }
  for (let d = 26, i = 0; d < length - 20; d += gait[0], i++) out.push([d, i % 2 ? gait[1] : -gait[1], true]);
  return { list: out, k: gait[2] };
}
// A small drawing for each answer, so that a child can choose without reading.
export const ICONS = {
  hoof: [["deer", 0, 0, 0.8]], paw: [["cat", 0, 0, 0.9]], one: [["horse", 0, 0, 0.85]], two: [["deer", 0, 0, 0.85]], claws: [["fox", 0, 6, 0.95]], "no claws": [["cat", 0, 0, 0.9]],
  big: [["bear", -20, 4, 0.72], ["mitten", 32, 6, 0.42]], small: [["cat", -24, 14, 0.26], ["mitten", 26, 6, 0.55]],
  walks: [["cat", -14, 34, 0.3], ["cat", 14, 11, 0.3], ["cat", -14, -12, 0.3], ["cat", 14, -35, 0.3]], hops: [["rabbit", -17, 24, 0.4], ["rabbit", 17, 24, 0.4], ["rabbit", -17, -28, 0.4], ["rabbit", 17, -28, 0.4]],
};
function mitten(g) {
  s("path", { d: "M-24 34V-18Q-24 -50 4 -50Q30 -50 30 -18V34ZM-20 10Q-46 6 -44 -14Q-34 -28 -20 -10Z", fill: "#e0452f", stroke: "#8e2415", "stroke-width": 4, "stroke-linejoin": "round" }, g);
  s("rect", { x: -29, y: 30, width: 64, height: 20, rx: 8, fill: "#fff", stroke: "#8e2415", "stroke-width": 4 }, g);
}
function icon(v) {
  const svg = s("svg", { viewBox: "-54 -54 108 108", width: 58, height: 58, "aria-hidden": "true" });
  for (const [id, x, y, k] of ICONS[v]) { const g = s("g", { transform: `translate(${x} ${y}) scale(${k})` }, svg); id === "mitten" ? mitten(g) : print(id, g, "#5f86a3"); }
  return svg.outerHTML;
}
const REAL = { deer: 0.5, horse: 1.02, fox: 0.4, cat: 0.31, bear: 1.62, rabbit: 0.62 }; // beside a mitten 100 tall

export class Game extends Pilot {
  setup() {
    this.at = this.narrow ? { w: 620, h: 800, glass: [310, 262, 205], tree: [500, 690], path: [[-30, 640], [170, 560], [250, 760], [470, 706]] } : { w: 1000, h: 600, glass: [250, 222, 190], tree: [860, 270], path: [[-30, 520], [330, 430], [560, 620], [840, 300]] };
    const { w, h } = this.at;
    this.view(0, 0, w, h);
    s("rect", { width: w, height: h, fill: this.gradient("snow", [[0, "#e3f1fb"], [1, "#ffffff"]]) }, this.svg);
    for (const [x, y, k] of this.narrow ? [[70, 60, 0.5], [560, 70, 0.55]] : [[520, 110, 0.7], [640, 60, 0.55], [960, 80, 0.6]]) this.fir(x, y + 60, k, this.svg);
    this.trail = s("g", {}, this.svg);
    this.hider = s("g", {}, this.svg);
    this.fir(...this.at.tree, this.narrow ? 1 : 1.5, this.svg);
    this.marker = s("circle", { r: 44, fill: "none", stroke: "#e0452f", "stroke-width": 7 }, this.svg);
    const [x, y, r] = this.at.glass;
    s("path", { d: `M${x + r * 0.7} ${y + r * 0.7}l46 46`, stroke: "#7a4a26", "stroke-width": 30, "stroke-linecap": "round" }, this.svg);
    s("circle", { cx: x, cy: y, r, fill: "#f6fbff", stroke: "#7a4a26", "stroke-width": 14 }, this.svg);
    this.big = this.group(x, y);
    this.guide = document.createElementNS("http://www.w3.org/2000/svg", "path");
    const [a, b, c, d] = this.at.path;
    this.guide.setAttribute("d", `M${a}C${b} ${c} ${d}`);
    this.order = ORDER.slice(0, 2).concat(shuffled(ORDER.slice(2)).slice(0, 3));
    this.done = 0;
    this.round();
  }
  fir(x, y, k, parent) {
    const g = s("g", { transform: `translate(${x} ${y}) scale(${k})` }, parent);
    s("rect", { x: -11, y: -10, width: 22, height: 44, fill: "#7a4a26" }, g);
    for (const [dy, r] of [[0, 78], [-46, 62], [-88, 44]]) { s("path", { d: `M0 ${dy - 82}L${r} ${dy}H${-r}Z`, fill: "#2f7a55" }, g); s("path", { d: `M0 ${dy - 82}L${r * 0.42} ${dy - 48}Q0 ${dy - 34} ${-r * 0.42} ${dy - 48}Z`, fill: "#fff" }, g); }
  }
  spot(d) {
    const a = this.guide.getPointAtLength(d), b = this.guide.getPointAtLength(d + 2);
    return { x: a.x, y: a.y, turn: (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI + 90 };
  }
  round() {
    const id = (this.id = this.order[this.done]), length = this.guide.getTotalLength(), { list, k } = steps(id, length);
    this.clue = 0;
    this.busy = false;
    this.count(`Trail ${this.done + 1} of ${this.order.length}`);
    this.trail.replaceChildren();
    this.hider.replaceChildren();
    for (const [d, side, hind] of list) {
      const p = this.spot(d);
      print(id, s("g", { transform: `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${p.turn.toFixed(1)}) translate(${side} 0) scale(${k})` }, this.trail), "#7f9fb8", hind);
    }
    this.from(this.trail.childNodes, { opacity: 0, duration: 0.2, stagger: 0.05 });
    // Look at a real print each time: the nearest one to a third, a half and most of the way.
    const feet = list.filter((q) => q[2]);
    this.stops = [0.24, 0.5, 0.74].map((f) => {
      const [d, side] = feet.reduce((m, q) => (Math.abs(q[0] - f * length) < Math.abs(m[0] - f * length) ? q : m)), p = this.spot(d), a = (p.turn * Math.PI) / 180;
      return { x: p.x + Math.cos(a) * side, y: p.y + Math.sin(a) * side };
    });
    this.marker.setAttribute("r", Math.max(38, 56 * k + 14));
    this.look();
  }
  look() {
    const [kind, answer] = clues(this.id)[this.clue], ask = ASK[kind], at = this.stops[this.clue], g = this.big, first = !this.clue;
    this.busy = false;
    if (first) this.gsap.set(this.marker, { x: at.x, y: at.y, opacity: 1 });
    else this.to(this.marker, { x: at.x, y: at.y, duration: 0.8, ease: "sine.inOut" });
    g.replaceChildren();
    const ink = "#5f86a3", size = kind === "size", hop = kind === "hops";
    if (hop) {
      for (const [x, y, hind] of [[-13, 142, false], [15, 112, false], [-32, 62, true], [32, 58, true], [-13, -42, false], [15, -72, false], [-32, -122, true], [32, -126, true]]) print("rabbit", s("g", { transform: `translate(${x} ${y}) scale(0.72)` }, g), ink, hind);
    } else print(this.id, s("g", { transform: size ? `translate(${this.id === "bear" ? -72 : -66} ${this.id === "bear" ? 0 : 20}) scale(${REAL[this.id] * 1.25})` : "translate(0 6) scale(2.5)" }, g), ink);
    if (size) mitten(s("g", { transform: "translate(82 14) scale(1.25)" }, g));
    this.from(g, { scale: 0.6, opacity: 0, duration: 0.35, ease: "back.out(1.8)" });
    this.say(ask.say, { next: true });
    this.choices(ask.picks.map((v) => ({ v, cls: "is-tall", html: icon(v) + capital(v), label: capital(v) })), (c, el) => {
      if (this.busy) return;
      if (c.v !== answer) { this.bad(); this.shake(el); this.say(ask.no[answer]); return; }
      this.busy = true;
      this.good();
      this.say(YES[answer]);
      this.clue++;
      this.after(1500, () => (this.clue < 3 ? this.look() : this.guess()));
    });
    this.refocus();
    if (!this.done && first) this.teach(() => (this.done || this.clue || this.busy ? null : { tap: [this.tray.children[ask.picks.indexOf(answer)]] }));
  }
  guess() {
    this.busy = false;
    this.to(this.marker, { opacity: 0, duration: 0.3 });
    this.say(guessLine(this.id), { next: true });
    this.choices(suspects(this.id).map((id) => ({ id, cls: "is-tall", label: capital(ANIMALS[id].name), html: `<img src="${this.env.art(id)}" alt="">${capital(ANIMALS[id].name)}` })), (c, el) => {
      if (this.busy) return;
      if (c.id !== this.id) {
        this.bad();
        this.shake(el);
        this.say(wrongLine(c.id, this.id));
        return;
      }
      this.busy = true;
      this.good();
      const [x, y] = this.at.tree, wide = this.narrow ? 210 : 270, out = this.group(x - (this.narrow ? 150 : 190), y - (this.narrow ? 40 : 30), this.hider);
      this.pic(this.env.art(this.id), 0, 0, wide, out);
      this.from(out, { x: this.narrow ? 150 : 190, duration: 0.8, ease: "back.out(1.3)" });
      this.say(`It is a ${ANIMALS[this.id].name}! You followed every clue.`);
      this.after(500, () => this.sparkle(x - 160, y - 60));
      this.done++;
      this.after(3000, () => (this.done === this.order.length ? this.finish({ title: "Super tracker!", stars: this.slips === 0 ? 3 : this.slips <= 4 ? 2 : 1, lines: ["Many mammals are shy, but their footprints show who has walked by.", "Look for toes, claws, size and how far apart the prints are."] }) : this.round()));
    });
    this.refocus();
  }
}
