// Mammal Check-up (education): run the vet checks on each visitor, then stamp the card.
// A mammal has hair or fur, breathes air and feeds its babies milk. Design: DESIGN.md, section 1.
// Easy runs the checks for you, Medium asks you to answer each check, Hard allows one check only (see SETTINGS).
import { CHECKS, CHEERS, SETTINGS, FIRST_LINES, RIGHT_GUESS, WRONG_GUESS, ONE_ONLY, arriveLine, buildRound, checksNeeded, isMammal, stampLine, why, withA } from "../../topics/games/checkup.js";
import { roundStars } from "../../topics/topic-games.js";
import { TopicGameView, esc } from "../topic-games-kit.js";
import { painted } from "../../topics/painted-art.js";

// Where each picture's feet are (owner, 14 Dec 2026: the animals floated above the rug). Every picture has its own
// empty margin under the animal, so find the lowest painted row once per picture, on a small copy for speed.
const FEET = new Map();
function feetOf(img) {
  const w = 128, h = Math.max(1, Math.round((w * img.naturalHeight) / img.naturalWidth));
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  const g = c.getContext("2d", { willReadFrequently: true });
  g.drawImage(img, 0, 0, w, h);
  let d;
  try { d = g.getImageData(0, 0, w, h).data; } catch { return { below: 0, width: img.naturalWidth * 0.8 }; }
  let bottom = -1, x0 = w, x1 = -1;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 40) { bottom = y; if (x < x0) x0 = x; if (x > x1) x1 = x; }
  if (bottom < 0) return { below: 0, width: img.naturalWidth * 0.8 };
  const k = img.naturalWidth / w;
  return { below: (h - 1 - bottom) * k, width: (x1 - x0 + 1) * k };
}

const LEVEL_NOTES = {
  easy: `${SETTINGS.easy.visitors} visitors that are easy to tell apart. The checks give the answers, and the next one glows.`,
  medium: `${SETTINGS.medium.visitors} visitors. You answer each check yourself: Yes or No?`,
  hard: `${SETTINGS.hard.visitors} tricky visitors and only one check each. Pick the check that settles it.`,
};
const ARRIVE_HINT = {
  run: "Run the three checks.",
  decide: "Answer the three checks: Yes or No?",
  one: "You get one check. Pick the one that settles it.",
};
const YES = "Mammal", NO = "Not a mammal", YES_KEY = "m";

// Narration (owner, 15 Dec 2026): it talks a child through the first two games in full; after that right answers
// get one quick cheer word ("Yep!", "Correct!" ...), and it speaks the name, wrong answers and the stamp in full. Lines wait their
// turn (audio.say) instead of cutting each other off when checks are tapped quickly.
const HEARD_KEY = "checkup-rounds-heard", FULL_ROUNDS = 2;
const roundsHeard = () => { try { return Number(localStorage.getItem(HEARD_KEY)) || 0; } catch { return 0; } };

export class View extends TopicGameView {
  constructor(game, root, meta) {
    super(game, root, meta);
    this.on(document, "keydown", (e) => this.onKey(e));
    this.levels();
  }
  levelNote(level) {
    return LEVEL_NOTES[level];
  }
  name(id) {
    return (this.item(id)?.name || id).toLowerCase();
  }
  play() {
    this.setStage("play");
    this.cfg = SETTINGS[this.level];
    this.mode = this.cfg.mode;
    this.needed = checksNeeded(this.level);
    this.round = buildRound(this.level);
    this.index = 0;
    this.chatty = roundsHeard() < FULL_ROUNDS;
    this.slips = 0;
    this.wrongStamps = 0;
    this.wrongGuesses = 0;
    const rug = painted("games/checkup-rug");
    const inner = (c) => `<span class="cu-check__art"><img src="${esc(this.art(c.art))}" alt="" draggable="false"></span><span class="cu-check__text"><strong>${esc(c.label)}</strong><span class="cu-check__answer" aria-live="polite"></span></span>`;
    // Medium: a check is a row with its own Yes and No buttons; the other levels tap the whole check.
    const checks = CHECKS.map((c) => (this.mode === "decide"
      ? `<div class="cu-check cu-check--ask" role="group" aria-label="${esc(c.label)}" data-check="${c.id}">${inner(c)}<span class="cu-guess"><button class="cu-guess__btn cu-guess__btn--yes" type="button" data-guess="yes">Yes</button><button class="cu-guess__btn cu-guess__btn--no" type="button" data-guess="no">No</button></span></div>`
      : `<button class="cu-check" type="button" data-check="${c.id}">${inner(c)}<kbd aria-hidden="true">${c.key}</kbd></button>`)).join("");
    this.root.innerHTML = `<div class="ig-play cu-play"><div class="ig-stage cu-room"><div class="cu-visitor"><button class="cu-pic" type="button">${rug ? `<span class="cu-rug" aria-hidden="true" style="background-image:url('${esc(rug)}')"></span>` : ""}<img alt="" draggable="false"></button><span class="cu-name"></span><span class="cu-stamp" aria-hidden="true"></span></div><div class="cu-panel"><div class="cu-checks cu-checks--${this.mode}" role="group" aria-label="Checks">${checks}</div><div class="cu-stamps" role="group" aria-label="Stamp the card"><button class="cu-stamp-btn cu-stamp-btn--yes" type="button" data-stamp="yes">${YES}<kbd aria-hidden="true">${YES_KEY.toUpperCase()}</kbd></button><button class="cu-stamp-btn cu-stamp-btn--no" type="button" data-stamp="no">${NO}<kbd aria-hidden="true">N</kbd></button></div></div></div><div class="ig-dock cu-dock"><p class="cu-status" role="status" aria-live="polite"></p><span class="cu-count"></span></div></div>`;
    const room = this.root.querySelector(".cu-room");
    if (this.layered(room, "checkup")) room.classList.add("is-layered");
    this.status = this.root.querySelector(".cu-status");
    if (this.mode === "decide") {
      this.root.querySelectorAll("[data-guess]").forEach((b) => (b.onclick = () => this.check(b.closest("[data-check]").dataset.check, b.dataset.guess === "yes")));
      // Tap a check's picture to look at it big (owner, 15 Dec 2026: the trait pictures were too small to see).
      this.root.querySelectorAll(".cu-check--ask .cu-check__art").forEach((a) => (a.onclick = () => this.zoom(a.closest("[data-check]").dataset.check)));
    } else {
      this.root.querySelectorAll("[data-check]").forEach((el) => (el.onclick = () => this.check(el.dataset.check)));
    }
    this.root.querySelectorAll("[data-stamp]").forEach((el) => (el.onclick = () => this.stamp(el.dataset.stamp === "yes")));
    // Tap the visitor (or its name tag) to hear its name.
    const sayName = () => this.visitor && this.game.audio.speak(this.name(this.visitor.id));
    this.root.querySelector(".cu-pic").onclick = sayName;
    this.root.querySelector(".cu-name").onclick = sayName;
    this.nextVisitor();
  }
  // Seat the visitor on the rug: slide the picture down until its feet touch the bottom of the box, where the
  // rug's middle sits, and size the rug to the animal. Runs again whenever the box changes size.
  seat(img) {
    const pic = img.parentElement, rug = pic.querySelector(".cu-rug");
    const place = () => {
      const f = FEET.get(img.src);
      if (!f || !img.naturalWidth) return;
      const bw = pic.clientWidth, bh = pic.clientHeight, s = Math.min(bw / img.naturalWidth, bh / img.naturalHeight);
      img.style.translate = `0 ${Math.round(f.below * s)}px`;
      if (rug) rug.style.width = `${Math.round(Math.min(bw * 0.95, Math.max(bw * 0.45, f.width * s * 1.15)))}px`;
    };
    const measure = () => { if (!FEET.has(img.src)) FEET.set(img.src, feetOf(img)); place(); };
    if (img.complete && img.naturalWidth) measure(); else img.addEventListener("load", measure, { once: true });
    this.reseat = place;
    if (this.seatPic !== pic) {
      this.seatObserver?.disconnect();
      this.seatObserver = new ResizeObserver(() => this.reseat?.());
      this.seatObserver.observe(pic);
      this.seatPic = pic;
    }
  }

  say(text) {
    this.status.textContent = text;
  }
  // A cheer word, never the same one twice running.
  cheer() {
    const pick = CHEERS.filter((w) => w !== this.lastCheer);
    this.lastCheer = pick[Math.floor(Math.random() * pick.length)];
    return this.lastCheer;
  }
  // The first check still open, in order (Medium's Y and N keys answer it).
  openCheck() {
    return CHECKS.find((c) => !this.done.has(c.id) && !this.running.has(c.id));
  }
  focusNext() {
    const c = this.openCheck();
    const el = c && this.root.querySelector(`[data-check="${c.id}"]`);
    (this.mode === "decide" ? el?.querySelector("[data-guess]") : el)?.focus({ preventScroll: true });
  }
  nextVisitor() {
    this.visitor = this.round[this.index];
    this.done = new Set();
    this.running = new Set();
    this.busy = false;
    const v = this.visitor;
    const box = this.root.querySelector(".cu-visitor");
    box.querySelector(".cu-name").textContent = this.name(v.id);
    const img = box.querySelector(".cu-pic img");
    img.src = this.art(v.id);
    this.seat(img);
    img.alt = "";
    box.querySelector(".cu-pic").setAttribute("aria-label", `${this.name(v.id)}: hear the name`);
    box.querySelector(".cu-stamp").className = "cu-stamp";
    box.querySelector(".cu-stamp").removeAttribute("style"); // the last stamp's pop-in left it showing (an empty frame)
    box.querySelector(".cu-stamp").textContent = "";
    this.root.querySelectorAll("[data-check]").forEach((el) => {
      el.classList.remove("is-yes", "is-no", "is-done", "is-locked", "is-right-guess", "is-wrong-guess");
      el.querySelector(".cu-check__answer").textContent = "";
      el.removeAttribute("aria-disabled");
      const c = CHECKS.find((x) => x.id === el.dataset.check);
      el.setAttribute("aria-label", c.label);
    });
    this.root.querySelectorAll("[data-guess]").forEach((b) => (b.disabled = false));
    this.root.querySelector(".cu-count").textContent = `Visitor ${this.index + 1} of ${this.round.length}`;
    this.setStamps(false);
    this.say(`Here comes ${withA(this.name(v.id))}. ${ARRIVE_HINT[this.mode]}`);
    this.game.audio.say(this.chatty ? arriveLine(this.name(v.id)) : this.name(v.id));
    this.glow();
    if (!this.reduced) this.fromTo(box, { x: 120, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.6, ease: "power2.out" });
    else this.gsap.set(box, { x: 0, autoAlpha: 1 });
    this.focusNext();
  }
  // Easy: the next check to run glows; once all are run, both stamps glow (never just the right one).
  glow() {
    const next = this.cfg.glow && CHECKS.find((c) => !this.done.has(c.id));
    this.root.querySelectorAll("[data-check]").forEach((el) => el.classList.toggle("is-glow", !!next && el.dataset.check === next.id));
  }
  setStamps(on) {
    this.root.querySelectorAll("[data-stamp]").forEach((el) => {
      el.setAttribute("aria-disabled", String(!on));
      el.classList.toggle("is-ready", on);
    });
  }
  // guess (Medium only): the player's Yes (true) or No (false) for this check.
  async check(id, guess) {
    if (this.busy || this.done.has(id) || this.running.has(id) || !this.visitor) return;
    // Hard: one check per visitor. A second tap says so instead of running.
    if (this.mode === "one" && this.done.size + this.running.size >= 1) {
      this.say(ONE_ONLY);
      this.game.audio.say(ONE_ONLY);
      this.nudge(this.root.querySelector(`[data-check="${id}"]`));
      return;
    }
    // Medium needs an answer; keys and taps always bring one.
    if (this.mode === "decide" && typeof guess !== "boolean") return;
    const c = CHECKS.find((x) => x.id === id);
    const el = this.root.querySelector(`[data-check="${id}"]`);
    // Checks can run side by side, so a quick second tap is never lost.
    this.running.add(id);
    el.classList.add("is-running");
    el.querySelectorAll("[data-guess]").forEach((b) => (b.disabled = true));
    if (this.mode === "one") {
      this.root.querySelectorAll("[data-check]").forEach((o) => {
        if (o !== el) { o.classList.add("is-locked"); o.setAttribute("aria-disabled", "true"); }
      });
    }
    const token = this.token;
    const [yes, reason] = this.visitor[id];
    // Owner, 15 Dec 2026: the picture grows and sits on the left of the room, a tick or cross lands on it,
    // and only then does the box fill in and the voice speak. Medium marks the guess; Easy and Hard the answer.
    const mark = this.mode === "decide" ? guess === yes : yes;
    await this.showcase(this.art(c.art), el.querySelector(".cu-check__art"), mark);
    if (token !== this.token) return;
    this.running.delete(id);
    this.done.add(id);
    el.classList.remove("is-running");
    el.classList.add("is-done", yes ? "is-yes" : "is-no");
    el.querySelector(".cu-check__answer").textContent = reason;
    el.setAttribute("aria-label", `${c.label} ${reason}`);
    let lead = "";
    if (this.mode === "decide") {
      const right = guess === yes;
      el.classList.add(right ? "is-right-guess" : "is-wrong-guess");
      if (!right) { this.slips++; this.wrongGuesses++; this.nudge(el); }
      lead = right ? RIGHT_GUESS : WRONG_GUESS;
    }
    if (!this.reduced) this.fromTo(el.querySelector(".cu-check__answer"), { scale: 0.6, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.35, ease: "back.out(2)", transformOrigin: "0% 50%" });
    this.glow();
    const shown = lead ? `${lead} ${reason}` : reason;
    // A wrong answer is always explained; right ones only while it is still talking a child through.
    const spoken = lead === WRONG_GUESS ? [lead, reason] : this.chatty ? (lead ? [lead, reason] : reason) : (lead ? this.cheer() : null);
    if (this.done.size >= this.needed) {
      this.setStamps(true);
      this.say(`${shown} Now stamp the card.`);
      if (spoken) this.game.audio.say(spoken);
      this.root.querySelector("[data-stamp]").focus({ preventScroll: true });
    } else {
      this.say(shown);
      if (spoken) this.game.audio.say(spoken);
      this.focusNext();
    }
  }
  // The check picture flies out of its box, grows on the left of the room, and gets a big tick or cross.
  showcase(src, from, right) {
    const room = this.root.querySelector(".cu-visitor").getBoundingClientRect(), a = from.getBoundingClientRect();
    const size = Math.round(Math.min(room.height * 0.8, room.width * 0.5, 320));
    const x = room.left + Math.max(8, room.width * 0.02), y = room.top + (room.height - size) / 2;
    const card = document.createElement("div");
    card.className = "cu-show";
    card.style.cssText = `left:${x}px;top:${y}px;width:${size}px;height:${size}px`;
    card.innerHTML = `<img src="${esc(src)}" alt="" draggable="false"><span class="cu-show__mark cu-show__mark--${right ? "yes" : "no"}" aria-hidden="true">${right ? "✓" : "✗"}</span>`;
    document.getElementById("effects").append(card);
    const markEl = card.querySelector(".cu-show__mark");
    const sound = () => this.game.audio.tone(right ? 660 : 230);
    const wait = (sec) => new Promise((r) => setTimeout(r, sec * 1000));
    const leave = () => (this.reduced ? card.remove() : this.to(card, { autoAlpha: 0, scale: 0.85, duration: 0.3, onComplete: () => card.remove() }));
    if (this.reduced) { sound(); return wait(0.9).then(leave); }
    return new Promise((resolve) => {
      this.fromTo(card, { x: a.left - x, y: a.top - y, scale: a.width / size, transformOrigin: "0 0" }, { x: 0, y: 0, scale: 1, duration: 0.55, ease: "power2.out" });
      this.fromTo(markEl, { scale: 2.4, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, delay: 0.5, duration: 0.35, ease: "back.out(2)", onStart: sound,
        onComplete: () => wait(0.75).then(() => { leave(); resolve(); }) });
    });
  }
  // Medium: a centred popout with the check picture big. A tap anywhere closes it.
  zoom(id) {
    const c = CHECKS.find((x) => x.id === id);
    if (!c || this.root.querySelector(".cu-zoom")) return;
    const pop = document.createElement("div");
    pop.className = "cu-zoom";
    pop.innerHTML = `<div class="cu-zoom__box" role="dialog" aria-label="${esc(c.label)}"><img src="${esc(this.item(c.art)?.image || this.art(c.art))}" alt=""><strong>${esc(c.label)}</strong><button class="cu-zoom__close" type="button" aria-label="Close">×</button></div>`;
    pop.onclick = () => pop.remove();
    this.root.querySelector(".cu-play").append(pop);
    pop.querySelector(".cu-zoom__close").focus({ preventScroll: true });
    if (!this.reduced) this.fromTo(pop.querySelector(".cu-zoom__box"), { scale: 0.7, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.25, ease: "back.out(1.6)" });
  }
  stamp(yes) {
    if (this.busy || !this.visitor) return;
    const btn = this.root.querySelector(`[data-stamp="${yes ? "yes" : "no"}"]`);
    if (this.done.size < this.needed) {
      const line = FIRST_LINES[this.mode];
      this.say(line);
      this.game.audio.say(line);
      this.nudge(this.root.querySelector(".cu-checks"));
      return;
    }
    const v = this.visitor;
    if (yes !== isMammal(v)) {
      this.slips++;
      this.wrongStamps++;
      this.say(why(v, this.name(v.id)));
      this.game.audio.say(why(v, this.name(v.id)));
      this.game.audio.tone(230);
      this.nudge(btn);
      return;
    }
    this.busy = true;
    const mark = this.root.querySelector(".cu-stamp");
    mark.textContent = yes ? YES : NO;
    mark.className = `cu-stamp is-on ${yes ? "is-yes" : "is-no"}`;
    this.game.audio.tone(880);
    // Hard: breathing air does not settle it (birds and frogs do too), so a right stamp after that still hears what does.
    const line = this.mode === "one" && this.done.has("air") && v.air[0] ? why(v, this.name(v.id)) : stampLine(v, this.name(v.id));
    this.say(line);
    this.game.audio.say(line);
    if (!this.reduced) this.fromTo(mark, { scale: 1.8, autoAlpha: 0, rotation: -14 }, { scale: 1, autoAlpha: 1, rotation: -8, duration: 0.35, ease: "back.out(2)" });
    this.after(1500, () => this.leave());
  }
  leave() {
    const box = this.root.querySelector(".cu-visitor");
    const go = () => {
      this.index++;
      if (this.index >= this.round.length) this.finish();
      else this.nextVisitor();
    };
    if (this.reduced) return go();
    this.to(box, { x: -140, autoAlpha: 0, duration: 0.45, ease: "power2.in", onComplete: go });
  }
  finish() {
    this.visitor = null;
    try { localStorage.setItem(HEARD_KEY, String(roundsHeard() + 1)); } catch {}
    this.setStamps(false);
    const stars = roundStars(this.slips, this.cfg.slips);
    const isBest = this.game.saveGameBest(this.meta.id, this.level, stars);
    const mammals = this.round.filter((v) => v.mammal).map((v) => this.name(v.id));
    const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;
    const slipLine = !this.slips
      ? (this.mode === "decide" ? "Every check and every stamp right first time!" : "Every stamp right first time!")
      : [this.wrongGuesses && `${plural(this.wrongGuesses, "check")} answered wrong`, this.wrongStamps && `${plural(this.wrongStamps, "wrong stamp")} fixed along the way`].filter(Boolean).join(", and ") + ".";
    this.showResults({
      title: stars === 3 ? "Super vet!" : "Clinic closed!",
      stars,
      lines: [`Mammals today: ${mammals.join(", ")}.`, slipLine[0].toUpperCase() + slipLine.slice(1)],
      best: isBest,
      bestLine: isBest ? "New best for this level!" : "",
    });
  }
  nudge(el) {
    if (!el || this.reduced) return;
    this.to(el, { x: 7, duration: 0.06, yoyo: true, repeat: 5, ease: "sine.inOut", clearProps: "x" });
  }
  // Keys while playing: 1 2 3 run the checks (Medium: Y and N answer the next check), M and N stamp.
  // Ignored under a hold or in a text field. On Medium, N answers a check until all three are done, then stamps.
  onKey(e) {
    if (this.stage !== "play" || !this.visitor || this.isHeld() || e.ctrlKey || e.metaKey || e.altKey) return;
    if (document.querySelector(".ig-rules-wrap, .ig-results-wrap")) return;
    const k = e.key.toLowerCase();
    if (this.mode === "decide") {
      const open = this.openCheck();
      if (open && (k === "y" || k === "n")) { e.preventDefault(); this.check(open.id, k === "y"); return; }
    } else {
      const c = CHECKS.find((x) => x.key === e.key);
      if (c) { e.preventDefault(); this.check(c.id); return; }
    }
    if (k === YES_KEY || k === "n") { e.preventDefault(); this.stamp(k === YES_KEY); }
  }
  onReset() {
    this.visitor = null;
  }
}
