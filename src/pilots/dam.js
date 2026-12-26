// Beaver Dam: choose logs whose lengths fill the gap exactly.
import { Pilot, s, number, capital } from "./kit.js";

export const WIDE = 6; // the dam is six steps wide; stones fill what is not the gap
export const GAPS = [
  { n: 3, logs: [1, 2, 2] },
  { n: 4, logs: [1, 2, 3] },
  { n: 5, logs: [2, 4, 3] },
  { n: 6, logs: [3, 2, 5, 4] },
  { n: 6, logs: [4, 1, 3, 2] },
];
// Every way to fill a gap with the logs on the bank, as lists of positions.
export function ways({ n, logs }) {
  const out = [];
  for (let mask = 1; mask < 1 << logs.length; mask++) {
    const used = logs.map((_, i) => i).filter((i) => mask & (1 << i));
    if (used.reduce((sum, i) => sum + logs[i], 0) === n) out.push(used);
  }
  return out;
}
const STEP = 84, LEFT = 248, FLOOR = 540, HIGH = 49;
export const list = (nums) => nums.map(number).join(" and ");

export class Game extends Pilot {
  setup() {
    if (this.narrow) this.view(110, 130, 660, 460);
    s("rect", { width: 1000, height: 600, fill: this.gradient("sky", [[0, "#bfe6fb"], [1, "#eef9e4"]]) }, this.svg);
    s("path", { d: "M0 250Q160 170 330 240T680 220T1000 240V600H0Z", fill: "#8fc26a" }, this.svg);
    for (const [x, h] of [[60, 150], [140, 110], [860, 140], [945, 170]]) {
      s("rect", { x: x - 8, y: 230, width: 16, height: 50, fill: "#7a4a26" }, this.svg);
      s("path", { d: `M${x} ${250 - h}L${x + 52} 250H${x - 52}Z`, fill: "#3f8a4b" }, this.svg);
    }
    s("rect", { x: LEFT, y: 288, width: STEP * WIDE, height: FLOOR - 288, fill: "#d8c096" }, this.svg);
    this.water = s("rect", { x: LEFT, y: FLOOR - 26, width: STEP * WIDE, height: 26, fill: "#4aa3dc" }, this.svg);
    s("path", { d: `M0 300Q150 280 ${LEFT} 300V600H0ZM1000 300Q880 280 ${LEFT + STEP * WIDE} 300V600H1000Z`, fill: "#a8733f" }, this.svg);
    s("path", { d: `M0 300Q150 280 ${LEFT} 300V322Q150 302 0 322ZM1000 300Q880 280 ${LEFT + STEP * WIDE} 300V322Q880 302 1000 322Z`, fill: "#6fae4c" }, this.svg);
    s("rect", { x: LEFT, y: FLOOR, width: STEP * WIDE, height: 60, fill: "#8a5d33" }, this.svg);
    this.rows = s("g", {}, this.svg);
    this.beaver = this.group(this.narrow ? 190 : 130, 235);
    this.pic(this.env.art("beaver"), 0, 0, 190, this.beaver);
    this.done = 0;
    this.changed = false;
    this.round();
  }
  log(n, parent) {
    const w = n * STEP;
    s("rect", { x: 3, y: 4, width: w - 6, height: HIGH - 8, rx: 18, fill: "#b5733a", stroke: "#6b3d17", "stroke-width": 5 }, parent);
    for (let i = 1; i < n; i++) s("path", { d: `M${i * STEP} 8V${HIGH - 8}`, stroke: "#6b3d17", "stroke-width": 4, "stroke-dasharray": "7 6" }, parent);
    s("ellipse", { cx: w - 17, cy: HIGH / 2, rx: 11, ry: HIGH / 2 - 10, fill: "#e9bd84", stroke: "#6b3d17", "stroke-width": 4 }, parent);
  }
  round() {
    const gap = (this.now = GAPS[this.done]), y = FLOOR - (this.done + 1) * HIGH, solid = WIDE - gap.n;
    this.y = y;
    this.placed = [];
    this.busy = false;
    this.count(`Row ${this.done + 1} of ${GAPS.length}`);
    for (let i = 0; i < solid; i++) s("rect", { x: LEFT + (gap.n + i) * STEP + 3, y: y + 4, width: STEP - 6, height: HIGH - 8, rx: 22, fill: "#9aa3a8", stroke: "#5f686d", "stroke-width": 5 }, this.rows);
    this.marks = s("g", {}, this.rows);
    for (let i = 0; i < gap.n; i++) s("rect", { x: LEFT + i * STEP + 4, y: y + 5, width: STEP - 8, height: HIGH - 10, rx: 10, fill: "#fff8d6", stroke: "#b88a1e", "stroke-width": 4, "stroke-dasharray": "10 8" }, this.marks);
    this.inRow = s("g", {}, this.rows);
    this.nodes = this.choices(gap.logs.map((n, i) => ({ n, i, label: `Log ${number(n)} long`, html: `<svg class="pl-log" viewBox="0 0 ${n * STEP} ${HIGH}" style="width:${n * 34}px;height:26px" aria-hidden="true"></svg>` })), (c) => this.put(c.i));
    this.nodes.forEach((el, i) => this.log(gap.logs[i], el.firstElementChild));
    this.refocus();
    this.say(`This gap is ${number(gap.n)} steps long. Which logs fill it exactly?`, { next: true });
    // The first gap shows how: the next log of a way that fits.
    if (!this.done) this.teach(() => {
      const way = !this.done && !this.busy && ways(this.now).find((w) => this.placed.every((p) => w.includes(p.i)));
      return way ? { tap: way.filter((i) => !this.placed.some((p) => p.i === i)).map((i) => this.nodes[i]) } : null;
    });
  }
  left() { return this.now.n - this.placed.reduce((sum, p) => sum + p.n, 0); }
  put(i) {
    if (this.busy) return;
    const n = this.now.logs[i], room = this.left();
    if (n > room) {
      this.bad();
      this.shake(this.nodes[i]);
      this.say(`Too long! There ${room === 1 ? "is only one step" : `are only ${number(room)} steps`} left. Tap a log in the dam to take it out.`);
      return;
    }
    const x = LEFT + (this.now.n - room) * STEP, g = this.group(0, 0, this.inRow), p = { i, n, g };
    this.log(n, g);
    s("rect", { y: -22, width: n * STEP, height: HIGH + 44, fill: "#fff", opacity: 0.01 }, g);
    this.gsap.set(g, { x, y: this.y });
    this.from(g, { y: this.y - 160, duration: 0.4, ease: "bounce.out" });
    this.placed.push(p);
    this.nodes[i].disabled = true;
    this.refocus();
    this.env.tone(300 + n * 60, 0.12);
    this.tap(g, `Take out the log ${number(n)} long`, () => this.take(p));
    const now = this.left();
    if (now) {
      const stuck = !ways(this.now).some((w) => this.placed.every((q) => w.includes(q.i)));
      const more = `${capital(number(now))} more ${now === 1 ? "step" : "steps"} to fill.`, help = "No log fits? Tap one in the dam to take it out.";
      this.say(stuck ? `${more} ${help}` : more, { voice: stuck ? [more, help] : more });
      return;
    }
    this.full();
  }
  take(p) {
    if (this.busy) return;
    p.g.outer.remove();
    this.placed.splice(this.placed.indexOf(p), 1);
    this.changed = true;
    this.nodes[p.i].disabled = false;
    let at = LEFT;
    for (const q of this.placed) { this.to(q.g, { x: at, duration: 0.25, ease: "power2.out" }); at += q.n * STEP; }
    this.env.tone(260, 0.1);
    this.say(`The gap has ${number(this.left())} ${this.left() === 1 ? "step" : "steps"} left to fill.`);
    if (document.activeElement === document.body) this.nodes[p.i].focus({ preventScroll: true });
  }
  full() {
    this.busy = true;
    this.placed.forEach((p) => this.off(p.g));
    this.good();
    this.say(`${capital(list(this.placed.map((p) => p.n)))} ${this.placed.length > 1 ? "make" : "makes"} ${number(this.now.n)}. It fits!`);
    this.done++;
    const top = FLOOR - this.done * HIGH + 12;
    this.to(this.water, { attr: { y: top, height: FLOOR - top }, duration: 1.1, ease: "sine.inOut" });
    this.to(this.beaver, { y: -26, duration: 0.18, yoyo: true, repeat: 3, ease: "sine.out" });
    this.sparkle(LEFT + (this.now.n * STEP) / 2, this.y + HIGH / 2);
    this.after(2300, () => {
      this.marks.remove();
      this.done === GAPS.length ? this.finish({ title: "The dam holds!", lines: ["A beaver's dam makes a deep, still pond, and the beaver builds its home there.", this.slips || this.changed ? "Count the steps in the gap before you pick." : "Every log fitted first time."] }) : this.round();
    });
  }
}
