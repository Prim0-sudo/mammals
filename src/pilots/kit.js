// Pilots (25 Dec 2026): new game ideas from docs/GAME-PITCHES.md, one level each, beside the finished games until
// the owner picks. This is their small shared frame: a message line, a drawn stage, a tray of choices and a result
// card. Every line is on the screen and said aloud (voice-lines.js lists them for the recordings), and a pointing hand
// shows the first move until the child makes one.
// Everything moves through GSAP here, so a Teacher dialog or hidden tab holds it and leaving clears it.
import { showHand } from "./hand.js";

const NS = "http://www.w3.org/2000/svg";
export const W = 1000, H = 600;
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const rand = (a, b) => a + Math.random() * (b - a);
export const pick = (list) => list[Math.floor(Math.random() * list.length)];
export function shuffled(list, rnd = Math.random) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
export const esc = (v) => String(v).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
export const number = (n) => ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"][n] ?? String(n);
export const capital = (s) => s.charAt(0).toUpperCase() + s.slice(1);
export const plural = (n, one, many = `${one}s`) => `${number(n)} ${n === 1 ? one : many}`;

// SVG node: s("circle", { cx: 5 }, parent)
export function s(tag, attrs = {}, parent = null, text = "") {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) if (v !== null && v !== undefined) el.setAttribute(k, v);
  if (text) el.textContent = text;
  parent?.append(el);
  return el;
}

export class Pilot {
  // env: { reduced(), held(), tone(f, d), speak(text), say(text), art(id), confetti(stars, node), leave() }
  constructor(host, env, meta) {
    this.host = host;
    this.env = env;
    this.meta = meta;
    this.gsap = window.gsap;
    if (window.MotionPathPlugin) this.gsap.registerPlugin(window.MotionPathPlugin);
    this.live = new Set();
    this.paused = false;
    this.start();
  }
  get reduced() { return this.env.reduced(); }
  held() { return this.paused || this.env.held(); }
  start() {
    this.clear();
    this.events = new AbortController();
    this.over = false;
    this.slips = 0;
    this.shaking = new Set();
    this.said = "";
    this.lesson = null;
    this.host.innerHTML = `<div class="pl pl--${this.meta.id}"><div class="pl-dock"><p class="pl-say" role="status" aria-live="polite"></p><span class="pl-turn">Turn your phone upright for a bigger picture</span><span class="pl-count"></span></div><div class="pl-stage"></div><div class="pl-tray" hidden></div></div>`;
    this.frame = this.host.firstElementChild;
    this.sayEl = this.host.querySelector(".pl-say");
    this.countEl = this.host.querySelector(".pl-count");
    this.stage = this.host.querySelector(".pl-stage");
    this.tray = this.host.querySelector(".pl-tray");
    this.svg = s("svg", { viewBox: `0 0 ${W} ${H}`, role: "group", "aria-label": this.meta.title }, this.stage);
    this.defs = s("defs", {}, this.svg);
    // An upright phone gets a picture of its own shape, so that things to tap are big enough. Chosen as a round starts.
    const upright = matchMedia("(max-width: 640px) and (orientation: portrait)"), began = Date.now();
    this.narrow = upright.matches;
    // Turned just after the start: lay it out again. Later on the picture stays as it is, so nothing is lost.
    this.on(upright, "change", () => { if (!this.over && Date.now() - began < 12000) this.start(); });
    this.where = null;
    this.on(this.frame, "focusin", (e) => { this.where = this.tray.contains(e.target) ? this.tray : this.stage.contains(e.target) ? this.svg : null; });
    this.on(this.frame, "pointerdown", () => this.touched(), { capture: true });
    this.on(this.frame, "keydown", () => this.touched(), { capture: true });
    // A mouse can lead without a press: then nobody is waiting.
    this.on(this.frame, "pointermove", () => { if (this.shows && !this.hand) this.nudge?.restart(true); });
    this.setup();
  }
  clear() {
    this.hand?.stop();
    this.hand = this.nudge = null;
    this.stopLoop();
    this.events?.abort();
    for (const t of this.live) t.kill();
    this.live.clear();
  }
  destroy() {
    this.dead = true;
    this.clear();
    this.host.replaceChildren();
  }
  setPaused(paused) {
    this.paused = paused;
    for (const t of this.live) paused ? t.pause() : t.resume();
  }

  /* ---- Motion ---- */
  track(tween) {
    this.live.add(tween);
    const done = tween.eventCallback("onComplete");
    tween.eventCallback("onComplete", () => { this.live.delete(tween); done?.(); });
    if (this.paused) tween.pause();
    return tween;
  }
  // Reduced motion: the thing is simply at its end place, and what follows still happens.
  to(target, vars) {
    if (this.reduced && !vars.always) {
      if (vars.yoyo || vars.repeat) return null;
      const { duration, ease, stagger, delay, onComplete, motionPath, ...end } = vars;
      if (motionPath) { const last = motionPath.path[motionPath.path.length - 1]; end.x = last.x; end.y = last.y; }
      this.gsap.set(target, end);
      if (onComplete) this.after((duration || 0) * 300, onComplete);
      return null;
    }
    const { always, ...rest } = vars;
    return this.track(this.gsap.to(target, rest));
  }
  from(target, vars) { return this.reduced ? null : this.track(this.gsap.from(target, vars)); }
  after(ms, fn) { return this.track(this.gsap.delayedCall(ms / 1000, () => { if (!this.dead) fn(); })); }
  wait(ms) { return new Promise((r) => this.after(ms, r)); }
  loop(fn) {
    this.stopLoop();
    this.tick = (time, delta) => { if (!this.over && !this.held()) fn(Math.min(delta, 50) / 1000); };
    this.gsap.ticker.add(this.tick);
  }
  stopLoop() { if (this.tick) this.gsap?.ticker.remove(this.tick); this.tick = null; }

  /* ---- Drawing ---- */
  // Which part of the drawing fills the stage.
  view(x, y, w, h) {
    this.svg.setAttribute("viewBox", `${x} ${y} ${w} ${h}`);
    this.stage.style.setProperty("--shape", w / h);
  }
  group(x = 0, y = 0, parent = this.svg) {
    const outer = s("g", { transform: `translate(${x} ${y})` }, parent);
    const inner = s("g", {}, outer);
    inner.outer = outer;
    return this.pivot(inner);
  }
  // Turning point for a drawn part, in its own units. Set once: GSAP shifts the part if it is set again after a turn.
  pivot(node, at = "0 0") { this.gsap.set(node, { svgOrigin: at }); return node; }
  gradient(id, stops, vertical = true) {
    const key = `pl-${this.meta.id}-${id}`;
    const g = s("linearGradient", { id: key, x1: 0, y1: 0, x2: vertical ? 0 : 1, y2: vertical ? 1 : 0 }, this.defs);
    stops.forEach(([offset, colour]) => s("stop", { offset, "stop-color": colour }, g));
    return `url(#${key})`;
  }
  // A picture the app already has, centred on x, y in a square of this size.
  pic(href, x, y, size, parent = this.svg) {
    return s("image", { href, x: x - size / 2, y: y - size / 2, width: size, height: size, preserveAspectRatio: "xMidYMid meet" }, parent);
  }
  words(text, x, y, size = 26, parent = this.svg, fill = "#173c33") {
    return s("text", { x, y, "font-size": size, "text-anchor": "middle", fill, "font-weight": 800, class: "pl-words" }, parent, text);
  }
  // Makes a drawn thing a real button: tap, Enter or Space.
  tap(node, label, fn) {
    node.setAttribute("role", "button");
    node.setAttribute("tabindex", "0");
    node.setAttribute("aria-label", label);
    node.classList.add("pl-tap");
    const go = (e) => { if (this.over || this.held() || node.getAttribute("aria-disabled") === "true") return; fn(e); };
    this.on(node, "click", go);
    this.on(node, "keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(e); } });
    return node;
  }
  // Keyboard players keep their place when a new round replaces what they were on.
  refocus() {
    const at = document.activeElement;
    if (!this.where || (at !== document.body && !this.frame.contains(at))) return;
    this.where.querySelector('.pl-tap:not([aria-disabled="true"]), .pl-choice:not(:disabled)')?.focus({ preventScroll: true });
  }
  // After Play again: put the keyboard back in the game.
  enter() {
    const first = '.pl-tap:not([aria-disabled="true"]), .pl-choice:not(:disabled)';
    (this.svg.hasAttribute("tabindex") ? this.svg : this.stage.querySelector(first) || this.tray.querySelector(first))?.focus({ preventScroll: true });
  }
  off(node, off = true) {
    node.setAttribute("aria-disabled", String(off));
    node.setAttribute("tabindex", off ? "-1" : "0");
  }
  on(target, type, fn, options = {}) { target.addEventListener(type, fn, { ...options, signal: this.events.signal }); }
  point(e) {
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(this.svg.getScreenCTM().inverse());
    return { x: p.x, y: p.y };
  }

  /* ---- Tray of choices under the stage ---- */
  choices(list, fn) {
    this.tray.hidden = !list.length;
    this.tray.innerHTML = list.map((c, i) => `<button type="button" class="pl-choice ${c.cls || ""}" data-i="${i}" aria-label="${esc(c.label)}"${c.pressed === undefined ? "" : ` aria-pressed="${c.pressed}"`}>${c.html}</button>`).join("");
    const nodes = [...this.tray.children];
    nodes.forEach((el, i) => (el.onclick = () => { if (!this.over && !this.held()) fn(list[i], el, i); }));
    return nodes;
  }

  /* ---- Words, sounds, marks ---- */
  // next: a line that follows on waits for the one being said; any other line is said at once, as it answers the child.
  // voice: what is said when the line on the screen holds a number that changes all the time.
  say(text, { next = false, voice = text } = {}) {
    this.sayEl.textContent = text;
    const said = [voice].flat(), key = said.join(" "), now = performance.now();
    if (key === this.said && now - this.saidAt < 4000) return; // the same slip again and again
    this.said = key;
    this.saidAt = now;
    if (next) this.env.say(said);
    else this.env.speak(said);
  }
  // Shows the first move: fn gives { tap: [...] } or { drag: [...] }, each a node or [x, y] in the drawing, or null for
  // nothing to show now. It plays as the round opens and again if the child waits; a touch sends it away.
  teach(fn) {
    this.lesson = fn;
    this.shows = 0;
    this.waitThenShow(1.4);
  }
  touched() {
    this.hand?.stop();
    this.hand = null;
    if (this.lesson) this.waitThenShow(12);
  }
  waitThenShow(seconds) {
    this.nudge?.kill();
    this.nudge = this.shows < 3 ? this.after(seconds * 1000, () => this.showMove()) : null;
  }
  showMove() {
    const move = !this.over && this.lesson?.();
    if (move) {
      const box = this.frame.getBoundingClientRect(), m = this.svg.getScreenCTM();
      const at = (p) => {
        const r = Array.isArray(p) ? null : p.getBoundingClientRect(), q = r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : new DOMPoint(...p).matrixTransform(m);
        return { x: q.x - box.left, y: q.y - box.top };
      };
      this.shows++;
      this.hand?.stop();
      this.hand = showHand(this.frame, (move.tap || move.drag).map(at), { gsap: this.gsap, track: (t) => this.track(t), reduced: this.reduced, drag: Boolean(move.drag) });
    }
    this.waitThenShow(12);
  }
  count(text) { this.countEl.textContent = text; }
  good() { this.env.tone(880, 0.14); }
  bad() { this.slips++; this.env.tone(230, 0.16); }
  // One shake at a time, so that quick taps can't push the thing off its place.
  shake(node) {
    if (this.reduced || this.shaking.has(node)) return;
    this.shaking.add(node);
    this.to(node, { x: "+=9", duration: 0.06, yoyo: true, repeat: 5, ease: "sine.inOut", onComplete: () => this.shaking.delete(node) });
  }
  sparkle(x, y, colour = "#ffd84d", n = 9) {
    if (this.reduced) return;
    for (let i = 0; i < n; i++) {
      const dot = s("circle", { cx: x, cy: y, r: 7, fill: colour, "pointer-events": "none" }, this.svg), a = (i / n) * Math.PI * 2;
      this.to(dot, { x: Math.cos(a) * 70, y: Math.sin(a) * 70, opacity: 0, duration: 0.6, ease: "power2.out", onComplete: () => dot.remove() });
    }
  }
  finish({ title, lines = [], stars = this.slips === 0 ? 3 : this.slips <= 2 ? 2 : 1 }) {
    if (this.over) return;
    this.over = true;
    this.touched();
    this.lesson = null;
    this.stopLoop();
    // The stars show how it went; the voice says the title and what the game teaches.
    this.env.say([title, lines.at(-1)]);
    const wrap = document.createElement("div");
    wrap.className = "pl-end";
    wrap.innerHTML = `<section role="dialog" aria-modal="true" aria-label="${esc(title)}"><h2>${esc(title)}</h2><p class="pl-stars" aria-label="${stars} of 3 stars">${"★".repeat(stars)}<span>${"★".repeat(3 - stars)}</span></p>${lines.map((l) => `<p>${esc(l)}</p>`).join("")}<div class="pl-end__row"><button type="button" class="pl-button" data-again>Play again</button><button type="button" class="pl-button pl-button--plain" data-leave>New ideas</button></div></section>`;
    for (const el of this.frame.children) el.inert = true;
    this.frame.append(wrap);
    wrap.querySelector("[data-again]").onclick = () => { this.start(); this.enter(); };
    wrap.querySelector("[data-leave]").onclick = () => this.env.leave();
    if (!this.reduced) this.track(this.gsap.from(wrap.firstElementChild, { scale: 0.85, autoAlpha: 0, duration: 0.35, ease: "back.out(1.7)" }));
    this.env.confetti(stars, wrap.querySelector(".pl-stars"));
    wrap.querySelector("[data-again]").focus({ preventScroll: true });
  }
}
