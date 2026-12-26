// Squirrel's Secret Store: watch where the nuts go, then find them under the snow.
import { Pilot, s, shuffled, number, plural, capital, rand } from "./kit.js";

export const ROUNDS = [{ spots: 6, nuts: 2 }, { spots: 8, nuts: 3 }, { spots: 8, nuts: 4 }];
// Where the squirrel digs this time: different spots, in the order she visits them.
export const hide = ({ spots, nuts }, rnd = Math.random) => shuffled(Array.from({ length: spots }, (_, i) => i), rnd).slice(0, nuts);
const PLACES = {
  6: [[230, 250], [500, 230], [770, 250], [230, 470], [500, 490], [770, 470]],
  8: [[150, 250], [385, 235], [620, 235], [855, 250], [150, 470], [385, 490], [620, 490], [855, 470]],
};
const THINGS = ["stump", "rock", "bush", "flower", "toadstool", "log", "fern", "post"];

export class Game extends Pilot {
  setup() {
    // An upright phone: two spots across and more rows.
    this.w = this.narrow ? 640 : 1000;
    this.h = this.narrow ? 860 : 600;
    this.view(0, 0, this.w, this.h);
    s("rect", { width: 1000, height: this.h, fill: "#7fb95a" }, this.svg);
    s("rect", { width: 1000, height: 130, fill: this.gradient("sky", [[0, "#ffe0b0"], [1, "#fff4dc"]]) }, this.svg);
    for (let x = 20; x < 1000; x += 96) { s("rect", { x: x - 7, y: 90, width: 14, height: 44, fill: "#7a4a26" }, this.svg); s("circle", { cx: x, cy: 66, r: 44, fill: x % 5 ? "#d98a2b" : "#c4602a" }, this.svg); }
    this.snow = s("g", { opacity: 0 }, this.svg);
    s("rect", { width: 1000, height: this.h, y: 118, fill: "#f3f9ff" }, this.snow);
    for (let x = 20; x < 1000; x += 96) s("ellipse", { cx: x, cy: 32, rx: 34, ry: 15, fill: "#fff" }, this.snow);
    this.ground = s("g", {}, this.svg);
    this.flakes = s("g", { "pointer-events": "none" }, this.svg);
    this.squirrel = this.group(0, 0);
    this.pic(this.env.art("red-squirrel"), 0, -52, 150, this.squirrel);
    this.squirrel.outer.setAttribute("pointer-events", "none");
    this.done = 0;
    this.choices([{ html: "Watch again", label: "Watch again" }], () => this.again());
    this.round();
  }
  thing(kind, g) {
    const white = (d) => s("path", { d, fill: "#fff", class: "pl-cap", opacity: 0 }, g);
    if (kind === "stump") { s("path", { d: "M-34 0V-50H34V0Q0 14 -34 0Z", fill: "#8a5a30" }, g); s("ellipse", { cy: -50, rx: 34, ry: 12, fill: "#e0b57c", stroke: "#8a5a30", "stroke-width": 4 }, g); white("M-36 -50Q0 -82 36 -50Q0 -36 -36 -50Z"); }
    if (kind === "rock") { s("path", { d: "M-46 2Q-50 -40 -10 -52Q36 -54 46 2Z", fill: "#8f9aa3", stroke: "#5f6a73", "stroke-width": 4 }, g); white("M-38 -30Q-10 -72 38 -30Q0 -40 -38 -30Z"); }
    if (kind === "bush") { for (const [x, y] of [[-26, -18], [26, -18], [0, -40]]) s("circle", { cx: x, cy: y, r: 27, fill: "#2f7a3d" }, g); for (const [x, y] of [[-22, -24], [20, -12], [4, -46]]) s("circle", { cx: x, cy: y, r: 6, fill: "#e2473a" }, g); white("M-26 -54Q0 -84 26 -54Q0 -44 -26 -54Z"); }
    if (kind === "flower") { for (const x of [-22, 0, 22]) { s("path", { d: `M${x} 4V-40`, stroke: "#2f7a3d", "stroke-width": 6 }, g); for (let i = 0; i < 5; i++) s("circle", { cx: x + Math.cos(i * 1.257) * 11, cy: -44 + Math.sin(i * 1.257) * 11, r: 8, fill: "#8b5fd3" }, g); s("circle", { cx: x, cy: -44, r: 6, fill: "#ffd84d" }, g); } white("M-30 -56Q0 -76 30 -56Q0 -50 -30 -56Z"); }
    if (kind === "toadstool") { s("path", { d: "M-11 2V-34H11V2Z", fill: "#f4e8d2" }, g); s("path", { d: "M-42 -30Q0 -92 42 -30Z", fill: "#d8433b" }, g); for (const [x, y] of [[-18, -42], [4, -54], [20, -40]]) s("circle", { cx: x, cy: y, r: 6, fill: "#fff" }, g); white("M-28 -46Q0 -84 28 -46Q0 -56 -28 -46Z"); }
    if (kind === "log") { s("rect", { x: -54, y: -36, width: 108, height: 38, rx: 19, fill: "#a06a3a", stroke: "#6b3d17", "stroke-width": 4 }, g); s("ellipse", { cx: 42, cy: -17, rx: 11, ry: 17, fill: "#e9bd84" }, g); white("M-46 -34Q0 -60 40 -34Q0 -28 -46 -34Z"); }
    if (kind === "fern") { for (let a = -60; a <= 60; a += 24) s("path", { d: "M0 0Q8 -34 0 -62Q-8 -34 0 0Z", fill: "#3f9a55", transform: `rotate(${a})` }, g); white("M-24 -50Q0 -78 24 -50Q0 -42 -24 -50Z"); }
    if (kind === "post") { s("rect", { x: -10, y: -70, width: 20, height: 74, fill: "#a97a48" }, g); s("path", { d: "M-42 -62H34L50 -48L34 -34H-42Z", fill: "#d9a565", stroke: "#7a4f22", "stroke-width": 4 }, g); white("M-42 -62Q0 -80 34 -62Z"); }
  }
  round() {
    const r = (this.now = ROUNDS[this.done]), places = this.narrow ? PLACES[r.spots].map((_, i) => [165 + (i % 2) * 300, 245 + Math.floor(i / 2) * (r.spots > 6 ? 170 : 220)]) : PLACES[r.spots], things = shuffled(THINGS);
    this.turn = (this.turn || 0) + 1;
    this.count(`Winter ${this.done + 1} of ${ROUNDS.length}`);
    this.ground.replaceChildren();
    this.flakes.replaceChildren();
    this.to(this.snow, { opacity: 0, duration: 0.4 });
    this.spots = places.map(([x, y], i) => {
      const node = this.group(x, y, this.ground), spot = { x, y, node };
      s("rect", { x: -100, y: -95, width: 200, height: 165, rx: 30, fill: "#fff", opacity: 0.01 }, node);
      const thing = s("g", { transform: "translate(-44 0)" }, node);
      this.thing(things[i], thing);
      spot.cap = thing.querySelector(".pl-cap");
      spot.soil = s("ellipse", { cx: 40, cy: 22, rx: 44, ry: 18, fill: "#8a5d33" }, node);
      spot.drift = s("ellipse", { cx: 40, cy: 20, rx: 50, ry: 22, fill: "#fff", stroke: "#c9dcec", "stroke-width": 4, opacity: 0 }, node);
      this.tap(node, `Spot ${i + 1}, by the ${things[i]}`, () => this.dig(spot));
      this.off(node);
      return spot;
    });
    this.order = hide(r);
    this.watch();
  }
  async watch() {
    const turn = this.turn, live = () => turn === this.turn && !this.dead && !this.over;
    this.finding = false;
    this.say(`Watch where the squirrel hides her ${number(this.order.length)} nuts.`, { next: true });
    let from = { x: -90, y: 330 };
    this.gsap.set(this.squirrel, { ...from, opacity: 1 });
    await this.wait(700);
    for (const i of this.order) {
      if (!live()) return;
      const spot = this.spots[i], to = { x: spot.x + 40, y: spot.y + 6 };
      await this.hop(from, to);
      if (!live()) return;
      const nut = this.nut(spot);
      this.env.tone(520, 0.1);
      await this.wait(650);
      if (!live()) return;
      this.to(nut, { y: 26, opacity: 0, duration: 0.4 });
      await this.wait(500);
      from = to;
    }
    if (!live()) return;
    await this.hop(from, { x: this.w + 100, y: 330 });
    if (!live()) return;
    this.say("Winter comes. Snow covers the ground.", { next: true });
    this.to(this.snow, { opacity: 1, duration: 1.2 });
    this.spots.forEach((p) => { this.to([p.drift, p.cap], { opacity: 1, duration: 1.2 }); });
    for (let i = 0; i < 26 && !this.reduced; i++) {
      const f = s("circle", { cx: rand(0, this.w), cy: -20, r: rand(5, 9), fill: "#fff", stroke: "#c9dcec" }, this.flakes);
      this.to(f, { y: this.h + 60, x: rand(-60, 60), duration: rand(1.1, 2), delay: rand(0, 0.7), ease: "none", onComplete: () => f.remove() });
    }
    await this.wait(2300);
    if (!live()) return;
    this.found = this.found?.turn === turn ? this.found : Object.assign(new Set(), { turn });
    this.spots.forEach((p) => this.off(p.node, false));
    this.finding = true;
    this.say(`She is hungry. Where are the ${number(this.order.length)} nuts?`, { next: true });
    // The first winter shows how to dig, at the first nut's place.
    if (!this.done) this.teach(() => { const p = !this.done && this.finding && !this.found.size && this.spots[this.order[0]]; return p ? { tap: [[p.x + 40, p.y + 16]] } : null; });
    this.refocus();
  }
  nut(spot) {
    const g = this.group(40, 0, spot.node);
    s("path", { d: "M0 24C-20 20 -26 2 -22 -10H22C26 2 20 20 0 24Z", fill: "#c98a45", stroke: "#6b3d17", "stroke-width": 4, "stroke-linejoin": "round" }, g);
    s("path", { d: "M-26 -8Q-24 -28 0 -28T26 -8Q0 0 -26 -8ZM0 -28V-36", fill: "#8a5a30", stroke: "#6b3d17", "stroke-width": 4, "stroke-linejoin": "round" }, g);
    s("path", { d: "M-10 2Q-10 10 -5 15", stroke: "#f0c48c", "stroke-width": 4, "stroke-linecap": "round", fill: "none" }, g);
    this.from(g, { y: -40, duration: 0.3, ease: "power2.in" });
    return g;
  }
  hop(a, b) {
    return new Promise((done) => this.to(this.squirrel, { motionPath: { path: [a, { x: (a.x + b.x) / 2, y: Math.min(a.y, b.y) - 90 }, b] }, duration: 0.75, ease: "power1.inOut", onComplete: done }));
  }
  again() {
    if (!this.finding || this.found.size) { if (this.finding) this.say("You have started digging. Keep going!"); return; }
    this.slips++;
    this.turn++;
    this.finding = false;
    this.spots.forEach((p) => { p.drift.setAttribute("rx", 50); this.off(p.node); this.to([p.drift, p.cap], { opacity: 0, duration: 0.4 }); });
    this.to(this.snow, { opacity: 0, duration: 0.4 });
    this.watch();
  }
  dig(spot) {
    if (!this.finding) return;
    const i = this.spots.indexOf(spot);
    this.off(spot.node);
    spot.drift.setAttribute("rx", 30);
    this.to(spot.drift, { opacity: 0, duration: 0.25 });
    if (!this.order.includes(i)) {
      this.bad();
      this.say("No nut here. Think back to where she stopped.");
      this.refocus();
      return;
    }
    this.good();
    this.found.add(i);
    this.nut(spot);
    this.sparkle(spot.x + 40, spot.y);
    const left = this.order.length - this.found.size;
    if (left) { this.say(`You found one! ${capital(plural(left, "nut"))} to go.`); this.refocus(); return; }
    this.finding = false;
    this.say("All the nuts are found. She has a winter feast!");
    this.gsap.set(this.squirrel, { x: this.w / 2, y: 400 });
    this.from(this.squirrel, { y: 700, duration: 0.5, ease: "back.out(1.6)" });
    this.done++;
    this.after(2500, () => (this.done === ROUNDS.length ? this.finish({ title: "A full store!", stars: this.slips === 0 ? 3 : this.slips <= 3 ? 2 : 1, lines: ["Squirrels bury nuts in autumn and dig them up in winter.", "A nut they forget may grow into a tree."] }) : this.round()));
  }
}
