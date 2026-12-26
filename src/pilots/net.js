// Bubble Net: the whale leaves a trail of bubbles. Close a ring of them round the fish, and up she comes.
import { Pilot, s, rand, pick, clamp, plural } from "./kit.js";

export const SECONDS = 70, SPEED = 330, GAP = 20, LIFE = 4.5, SHOALS = 3, FISH = 6;
export const starsFor = (fish) => (fish >= 36 ? 3 : fish >= 18 ? 2 : 1);
export function area(ring) {
  let sum = 0;
  ring.forEach((p, i) => { const q = ring[(i + 1) % ring.length]; sum += p.x * q.y - q.x * p.y; });
  return Math.abs(sum / 2);
}
export function inside(p, ring) {
  let is = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const a = ring[i], b = ring[j];
    if (a.y > p.y !== b.y > p.y && p.x < ((b.x - a.x) * (p.y - a.y)) / (b.y - a.y) + a.x) is = !is;
  }
  return is;
}
// Has the newest bubble met an older part of the trail? Gives back the ring, or null. Small wiggles don't count.
export function closed(trail, reach = 34) {
  const head = trail[trail.length - 1];
  for (let i = 0; i < trail.length - 9; i++) {
    if (Math.hypot(trail[i].x - head.x, trail[i].y - head.y) > reach) continue;
    const ring = trail.slice(i);
    if (area(ring) > 9000) return ring;
  }
  return null;
}
const COLOURS = ["#ffb23e", "#ff7d6b", "#ffe26a"];

export class Game extends Pilot {
  setup() {
    this.stage.classList.add("is-drawing");
    const wide = (this.wide = this.narrow ? 620 : 1000), high = (this.high = this.narrow ? 760 : 600);
    this.view(0, 0, wide, high);
    s("rect", { width: 1000, height: high, fill: this.gradient("sea", [[0, "#5cc3e8"], [0.5, "#2583b8"], [1, "#0f4a7a"]]) }, this.svg);
    for (let i = 0; i < 5; i++) s("path", { d: `M${80 + i * 210} 0L${20 + i * 210} ${high}L${110 + i * 210} ${high}L${150 + i * 210} 0Z`, fill: "#fff", opacity: 0.08 }, this.svg);
    s("path", { transform: `translate(0 ${high - 600})`, d: "M0 600V560Q120 530 260 556T560 550T820 556T1000 540V600Z", fill: "#0b355a" }, this.svg);
    this.trailG = s("g", {}, this.svg);
    this.fishG = s("g", {}, this.svg);
    this.whale = s("g", {}, this.svg);
    this.drawWhale(this.whale);
    this.svg.setAttribute("tabindex", "0");
    this.svg.setAttribute("aria-label", "The sea. Drag, or use the arrow keys, to steer the whale.");
    this.w = { x: wide / 2, y: high / 2, a: 0 };
    this.target = null;
    this.lunging = this.drag = this.wasKeys = false;
    this.keys = new Set();
    this.trail = [];
    this.time = 0;
    this.fed = 0;
    this.shoals = Array.from({ length: SHOALS }, (_, i) => (this.narrow ? this.shoal(i % 2 ? 420 : 200, 170 + i * 200) : this.shoal(200 + i * 300, i % 2 ? 150 : 430)));
    this.on(this.svg, "pointerdown", (e) => { this.drag = true; this.target = this.point(e); try { this.svg.setPointerCapture(e.pointerId); } catch { /* a scripted tap */ } });
    this.on(this.svg, "pointermove", (e) => { if (this.drag || e.pointerType === "mouse") this.target = this.point(e); });
    const up = () => { this.drag = false; };
    this.on(this.svg, "pointerup", up);
    this.on(this.svg, "pointercancel", up);
    this.on(this.svg, "keydown", (e) => { if (e.key.startsWith("Arrow")) { e.preventDefault(); this.keys.add(e.key); } });
    this.on(this.svg, "keyup", (e) => this.keys.delete(e.key));
    this.on(this.svg, "blur", () => this.keys.clear());
    this.say("Swim in a ring round the fish. Close the ring of bubbles!");
    // Once round the nearest shoal and back to the start.
    this.teach(() => {
      const p = [...this.shoals].sort((a, b) => Math.hypot(a.x - this.w.x, a.y - this.w.y) - Math.hypot(b.x - this.w.x, b.y - this.w.y))[0], from = Math.atan2(this.w.y - p.y, this.w.x - p.x);
      return { drag: Array.from({ length: 9 }, (_, i) => [clamp(p.x + Math.cos(from + (i * Math.PI) / 4) * 115, 60, wide - 60), clamp(p.y + Math.sin(from + (i * Math.PI) / 4) * 105, 45, high - 45)]) };
    });
    this.loop((dt) => this.update(dt));
  }
  drawWhale(g) {
    s("path", { d: "M-78 0C-100 -8 -118 -30 -140 -30C-132 -12 -128 -4 -118 2C-128 8 -134 18 -138 36C-116 32 -98 16 -78 8Z", fill: "#2b4a66" }, g);
    s("path", { d: "M-90 4C-60 -36 20 -46 66 -26C92 -14 96 4 78 16C40 38 -40 34 -90 4Z", fill: "#355c7d" }, g);
    s("path", { d: "M90 0C70 12 30 14 0 20C20 32 60 28 78 16C88 10 92 6 90 0Z", fill: "#e8eef2" }, g);
    s("path", { d: "M80 8Q50 16 16 21M74 15Q48 22 28 25", stroke: "#9fb2c0", "stroke-width": 2.5, fill: "none" }, g);
    s("path", { d: "M8 14C0 40 -24 56 -44 58C-38 40 -28 22 -14 10Z", fill: "#e8eef2", stroke: "#355c7d", "stroke-width": 4 }, g);
    s("path", { d: "M-34 -26L-52 -42L-54 -20Z", fill: "#2b4a66" }, g);
    s("circle", { cx: 58, cy: -4, r: 5, fill: "#0b1d2c" }, g);
    s("circle", { cx: 60, cy: -6, r: 1.8, fill: "#fff" }, g);
  }
  shoal(x, y) {
    const colour = COLOURS[this.nextColour = ((this.nextColour ?? -1) + 1) % COLOURS.length];
    const fish = Array.from({ length: FISH }, (_, i) => {
      const node = s("g", {}, this.fishG);
      s("path", { d: "M18 0C8 -11 -8 -10 -14 0C-8 10 8 11 18 0ZM-12 0L-26 -10V10Z", fill: colour, stroke: "#8a3d12", "stroke-width": 2 }, node);
      s("circle", { cx: 9, cy: -2, r: 2.4, fill: "#222" }, node);
      return { node, a: (i / FISH) * Math.PI * 2, r: i % 2 ? 40 : 22 };
    });
    return { x, y, a: rand(0, 6.28), turn: rand(0.4, 0.8), fish };
  }
  update(dt) {
    this.time += dt;
    this.count(`Fish ${this.fed} · ${Math.max(0, Math.ceil(SECONDS - this.time))}s`);
    if (this.time >= SECONDS) {
      this.finish({ title: this.fed ? "Well fed whale!" : "Hungry whale!", stars: starsFor(this.fed), lines: [this.fed ? `The whale caught ${this.fed} fish.` : "No fish this time. Swim in a ring round a shoal.", "Humpback whales really do blow rings of bubbles to trap fish."] });
      return;
    }
    const w = this.w, kx = (this.keys.has("ArrowRight") ? 1 : 0) - (this.keys.has("ArrowLeft") ? 1 : 0), ky = (this.keys.has("ArrowDown") ? 1 : 0) - (this.keys.has("ArrowUp") ? 1 : 0);
    if (kx || ky) this.target = { x: w.x + kx * 60, y: w.y + ky * 60 };
    else if (this.wasKeys) this.target = null;
    this.wasKeys = Boolean(kx || ky);
    if (this.target && !this.lunging) {
      const dx = this.target.x - w.x, dy = this.target.y - w.y, d = Math.hypot(dx, dy);
      if (d > 6) {
        const step = Math.min(d, SPEED * dt);
        w.x = clamp(w.x + (dx / d) * step, 50, this.wide - 50);
        w.y = clamp(w.y + (dy / d) * step, 40, this.high - 40);
        w.a = Math.atan2(dy, dx);
      }
    }
    if (!this.lunging) {
      const back = Math.cos(w.a) < 0;
      this.whale.setAttribute("transform", `translate(${w.x.toFixed(1)} ${w.y.toFixed(1)}) rotate(${((w.a * 180) / Math.PI).toFixed(1)}) scale(0.8 ${back ? -0.8 : 0.8})`);
      this.blow();
    }
    while (this.trail.length && this.time - this.trail[0].t > LIFE) this.trail.shift().node.remove();
    for (const b of this.trail) b.node.setAttribute("opacity", clamp(1.6 - ((this.time - b.t) / LIFE) * 1.5, 0.15, 0.95).toFixed(2));
    for (const p of this.shoals) this.swim(p, dt);
  }
  blow() {
    const { w } = this, last = this.trail[this.trail.length - 1];
    if (last && Math.hypot(last.x - w.x, last.y - w.y) < GAP) return;
    this.trail.push({ x: w.x, y: w.y, t: this.time, node: s("circle", { cx: w.x + rand(-4, 4), cy: w.y + rand(-4, 4), r: rand(8, 13), fill: "#e6f8ff", stroke: "#fff", "stroke-width": 3 }, this.trailG) });
    const ring = closed(this.trail);
    if (ring) this.catchRing(ring);
  }
  swim(p, dt) {
    const dx = p.x - this.w.x, dy = p.y - this.w.y, near = Math.hypot(dx, dy) < 120;
    p.a += rand(-1.6, 1.6) * dt;
    if (near) { p.x += (dx / (Math.hypot(dx, dy) || 1)) * 34 * dt; p.y += (dy / (Math.hypot(dx, dy) || 1)) * 34 * dt; }
    p.x += Math.cos(p.a) * 30 * dt;
    p.y += Math.sin(p.a) * 30 * dt;
    if (p.x < 170 || p.x > this.wide - 170) { p.a = Math.PI - p.a; p.x += Math.sign(this.wide / 2 - p.x) * 60 * dt; }
    if (p.y < 150 || p.y > this.high - 170) { p.a = -p.a; p.y += Math.sign(this.high / 2 - 10 - p.y) * 60 * dt; }
    for (const f of p.fish) {
      f.a += p.turn * dt;
      f.x = p.x + Math.cos(f.a) * f.r;
      f.y = p.y + Math.sin(f.a) * f.r * 0.8;
      f.node.setAttribute("transform", `translate(${f.x.toFixed(1)} ${f.y.toFixed(1)}) rotate(${((f.a * 180) / Math.PI + 90).toFixed(0)})`);
    }
  }
  catchRing(ring) {
    const hit = this.shoals.flatMap((p) => p.fish.filter((f) => f.x !== undefined && inside(f, ring)).map((f) => ({ p, f })));
    const mid = { x: ring.reduce((n, q) => n + q.x, 0) / ring.length, y: ring.reduce((n, q) => n + q.y, 0) / ring.length };
    s("path", { d: `M${ring.map((q) => `${q.x.toFixed(0)} ${q.y.toFixed(0)}`).join("L")}Z`, fill: "#e6f8ff", opacity: 0.35, class: "pl-ring" }, this.trailG);
    const clear = () => { this.trail = []; this.trailG.replaceChildren(); };
    if (!hit.length) {
      this.env.tone(260, 0.12);
      this.say("No fish inside that ring. Swim round a shoal.");
      this.trail = [];
      this.after(350, clear);
      return;
    }
    this.lunging = true;
    this.fed += hit.length;
    this.good();
    const caught = `You caught ${hit.length} fish.`;
    this.say(hit.length >= 5 ? `What a net! ${caught}` : caught, { voice: hit.length >= 5 ? ["What a net!", caught] : caught });
    const back = Math.cos(this.w.a) < 0;
    // Up from below, mouth first.
    this.whale.setAttribute("transform", `translate(${mid.x.toFixed(1)} ${mid.y.toFixed(1)}) rotate(-90) scale(0.95 ${back ? -0.95 : 0.95})`);
    hit.forEach(({ p, f }) => { p.fish.splice(p.fish.indexOf(f), 1); f.node.remove(); });
    this.sparkle(mid.x, mid.y - 60, "#e6f8ff", 12);
    this.shoals.forEach((p, i) => {
      if (p.fish.length > 1) return;
      p.fish.forEach((f) => f.node.remove());
      this.shoals[i] = this.shoal(pick([190, this.wide - 190]), rand(170, this.high - 190));
    });
    this.after(750, () => {
      Object.assign(this.w, { x: clamp(mid.x, 50, this.wide - 50), y: clamp(mid.y, 40, this.high - 40) });
      if (!this.drag) this.target = null;
      clear();
      this.lunging = false;
    });
  }
}
