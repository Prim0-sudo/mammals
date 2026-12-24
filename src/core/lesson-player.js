// Guided lessons (owner, 9 Dec 2026): Explore opens two doors, Lessons and Library (the menu as it was).
// Lessons lists the 20 planned lessons (src/topics/lessons.js, built from docs/lessons). A lesson page shows
// each step with a button that opens its screen, the teacher notes under it, and the swap. While a step is
// open a bar at the bottom offers Back to lesson and Next step. A step's Teacher scope lasts only for that
// step: the class's own selection and saved round come back when the step ends.
import { guidedLessons } from "../topics/lessons.js";
import { routeKind, videoKey } from "./lesson-routes.js";
import { storyVideos, lessonVideos } from "../topics/story-videos.js";
import { normaliseScope } from "../topics/curriculum.js";
import { foundationsData } from "./literacy.js";
import { drawIcons } from "./shell-controls.js";
import { painted } from "../topics/painted-art.js";
import { worksheets } from "../topics/worksheets.js";
import { pixelPicture } from "../topics/pixel-pictures.js";
import { TOPIC_GAMES } from "../topics/topic-games.js";
import { lessonPictures, weekPictures, weekTitles, samePicture, lookAlike, cardSkip, lessonKeep } from "../topics/lesson-pictures.js";

const esc = (v) => String(v).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
// Bold, and anything in double quotes is something to say to the class (highlighted).
const inline = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/`([^`]+)`/g, "$1").replace(/&quot;(.+?)&quot;/g, '<q class="lesson-say">$1</q>');
// The plans' text: numbered and bulleted lists, indented "- " sub-bullets (the leading questions),
// indented continuation lines, and paragraphs.
export function prose(text) {
  const blocks = [];
  for (const line of String(text || "").split("\n")) {
    const item = line.match(/^(\d+)\. (.*)$/) || line.match(/^(-) (.*)$/);
    const sub = line.match(/^\s+- (.*)$/);
    const last = blocks.at(-1);
    const lastItem = last?.items?.at(-1);
    if (item) {
      const tag = item[1] === "-" ? "ul" : "ol";
      if (last?.tag === tag) last.items.push({ text: item[2], subs: [] });
      else blocks.push({ tag, items: [{ text: item[2], subs: [] }] });
    } else if (sub && lastItem) lastItem.subs.push(sub[1]);
    else if (!line.trim()) blocks.push({ tag: "gap" });
    else if (/^\s/.test(line) && lastItem) {
      if (lastItem.subs.length) lastItem.subs[lastItem.subs.length - 1] += " " + line.trim();
      else lastItem.text += " " + line.trim();
    } else if (last?.tag === "p") last.text += " " + line.trim();
    else blocks.push({ tag: "p", text: line.trim() });
  }
  const li = (i) => `<li>${inline(i.text)}${i.subs.length ? `<ul>${i.subs.map((x) => `<li>${inline(x)}</li>`).join("")}</ul>` : ""}</li>`;
  return blocks
    .filter((b) => b.tag !== "gap")
    .map((b) => (b.tag === "p" ? `<p>${inline(b.text)}</p>` : `<${b.tag}>${b.items.map(li).join("")}</${b.tag}>`))
    .join("");
}
const KIND_LABEL = { song: "Song", deck: "Slides", video: "Video", media: "Media", words: "Meet the Words", knowledge: "Knowledge & Safety", mode: "Activity", game: "Mammal Games", phonics: "Phonics", wordplay: "Word Play", arts: "Arts & Sheets", craft: "Craft", menu: "Games" };
// Activity and game names come from the app itself (the wheel is Picture Pick, spelling is Homeward Trail).
const MODE_LABEL = {};
const GAME_LABEL = Object.fromEntries(TOPIC_GAMES.map((g) => [g.id, g.title]));
export const routeLabel = (r) => (r.mode ? MODE_LABEL[r.mode] || KIND_LABEL.mode : r.game ? GAME_LABEL[r.game] || KIND_LABEL.game : KIND_LABEL[routeKind(r)] || "Open");

export class LessonPlayer {
  constructor(game) {
    this.game = game;
    for (const m of game.topic.modes) MODE_LABEL[m.id] = m.label;
    this.step = null; // { lesson, step, which, scope, rounds }
  }
  get saved() {
    const prefs = this.game.progress.data.prefs;
    return (prefs.guided ||= { done: {}, last: null });
  }
  save() { this.game.progress.write(); }
  doneSteps(n) { return new Set(this.saved.done[n] || []); }
  markDone(n, s) {
    const done = this.doneSteps(n);
    done.add(s);
    this.saved.done[n] = [...done].sort((a, b) => a - b);
    this.saved.last = n;
    this.save();
  }
  inStep() { return !!this.step; }

  // Explore: two doors.
  doors() {
    const game = this.game;
    this.endStep();
    game.returnUnplayed();
    game.clean();
    game.state = { screen: "doors" };
    document.getElementById("home").hidden = false;
    game.app.className = "game-screen chooser-screen doors-screen";
    const doors = [
      { id: "lessons", title: "Lessons", line: "20 planned lessons, one step at a time", art: "assets/painted/games/card-lessons.webp" },
      { id: "library", title: "Library", line: "Every game, word and picture to explore", art: game.topic.menu.tiles.find((t) => t.id === "media")?.image || "" },
    ];
    game.app.innerHTML = `<div class="game-toolbar"><button class="back-button" data-action="back" data-icon="previous">Home</button><div class="toolbar-progress"><span class="round-pill"></span></div></div><section class="game-card chooser-card doors-card"><div class="card-heading"><h1>How shall we explore?</h1></div><div class="choice-cards">${doors.map((d) => `<button class="choice-card" type="button" data-door="${d.id}" aria-label="${esc(`${d.title}. ${d.line}`)}"><span class="choice-card__art"><img src="${esc(d.art)}" alt="" draggable="false"></span><strong>${esc(d.title)}</strong></button>`).join("")}</div></section>`;
    drawIcons(game.app);
    game.bind("back", () => game.launch());
    game.app.querySelector('[data-door="lessons"]').onclick = () => this.list();
    game.app.querySelector('[data-door="library"]').onclick = () => game.menu();
    game.focus();
  }

  // The 20 lessons as week tabs (owner picked mockup C, 9 Dec 2026; docs/mockups/lesson-list.html): four week
  // buttons with their lessons' pictures, and the chosen week's five lessons as big picture cards. One page at
  // 1280x800, little text: a tick when a lesson is done, a thin bar while it is part done.
  list(focusN) {
    const game = this.game;
    this.endStep();
    game.returnUnplayed();
    game.clean();
    game.state = { screen: "game", mode: "lessons", stage: "list", score: 0 };
    document.getElementById("home").hidden = false;
    const weekOf = (n) => guidedLessons.find((l) => l.n === n)?.week;
    const allDone = (l) => this.doneSteps(l.n).size >= l.steps.length;
    // The week to show: the one asked for, else the last lesson opened, else the first not finished.
    this.week = weekOf(focusN) || this.week || weekOf(this.saved.last) || guidedLessons.find((l) => !allDone(l))?.week || 1;
    const picture = (l) => game.topic.items.find((i) => i.id === lessonPictures[l.n])?.image || "";
    // Lesson cards (owner, 9 and 13 Dec 2026): up to four pictures, from the lesson's own picture, its key words,
    // then other words its title and aims name. A card never shows one picture twice, two look-alikes (lookAlike)
    // or a picture on a white box (cardSkip), and never repeats a picture another card in the same week shows, unless the lesson needs it (lessonKeep).
    const base = (src) => src.split("/").pop();
    const look = (src) => lookAlike.find((g) => g.includes(base(src)))?.[0] || base(src);
    const srcOf = (id) => game.topic.items.find((i) => i.id === (samePicture[id] || id))?.image;
    const words = (l) => {
      const said = ` ${[l.title, ...l.objectives].join(" ").toLowerCase().replace(/[^a-z]+/g, " ")} `;
      const named = game.topic.items.filter((i) => i.image && said.includes(` ${i.id.replace(/-/g, " ")} `)).map((i) => i.id);
      return [lessonPictures[l.n], ...l.keyWords.replace(/[()]/g, ",").split(",").map((w) => w.trim().replace(/^and\s+/, "").toLowerCase().replace(/\s+/g, "-")), ...named];
    };
    const weekCards = (ls) => {
      const seen = new Set(), cards = new Map();
      const own = new Set(ls.map((l) => srcOf(lessonPictures[l.n])).filter(Boolean).map(look));
      for (const l of ls) {
        const keep = lessonKeep[l.n] || [], mine = new Set(), srcs = [];
        for (const [k, id] of words(l).entries()) {
          const src = srcOf(id);
          if (!src || cardSkip.includes(base(src)) || mine.has(look(src))) continue;
          if (k > 0 && (seen.has(look(src)) || own.has(look(src))) && !keep.includes(base(src))) continue;
          mine.add(look(src));
          srcs.push(src);
          if (srcs.length === 4) break;
        }
        mine.forEach((s) => seen.add(s));
        cards.set(l.n, srcs);
      }
      return cards;
    };
    const tints = game.topic.theme?.cardColors || [];
    const weeks = [1, 2, 3, 4].map((w) => {
      const ls = guidedLessons.filter((l) => l.week === w), n = ls.filter(allDone).length;
      const note = n === ls.length ? "All done" : n ? `${n} of ${ls.length} done` : `Lessons ${ls[0].n}–${ls.at(-1).n}`;
      // A painted group picture for the week, and one dot per lesson: green when done, half yellow while part done.
      const art = game.topic.categories.find((c) => c.id === weekPictures[w])?.image || "";
      const dots = ls.map((l) => { const d = this.doneSteps(l.n).size; return `<i class="${d >= l.steps.length ? "is-done" : d ? "is-part" : ""}"></i>`; }).join("");
      return `<button class="lesson-weektab" type="button" data-week="${w}" aria-pressed="${w === this.week}" aria-label="${esc(`Week ${w}: ${weekTitles[w] || ""}. ${note}`)}"><img class="lesson-weektab__art" src="${esc(art)}" alt="" draggable="false"><span class="lesson-weektab__text"><small>${esc(weekTitles[w] || "")}</small><b>Week ${w}</b><span class="lesson-weektab__dots" aria-hidden="true">${dots}</span></span></button>`;
    }).join("");
    const cards = weekCards(guidedLessons.filter((l) => l.week === this.week));
    const days = guidedLessons.filter((l) => l.week === this.week).map((l) => {
      const done = this.doneSteps(l.n).size, total = l.steps.length;
      const mark = done >= total ? '<span class="lesson-tile__tick" aria-hidden="true">✓</span>' : done ? `<span class="lesson-tile__bar" aria-hidden="true"><b style="width:${Math.round((done / total) * 100)}%"></b></span>` : "";
      const state = done >= total ? "Done" : done ? `${done} of ${total} steps` : `${total} steps`;
      return `<button class="lesson-tile${done >= total ? " is-done" : ""}${this.saved.last === l.n ? " is-last" : ""}" type="button" data-lesson="${l.n}" style="--tint:${tints[(l.day - 1) % tints.length] || "#e4edcf"}" aria-label="${esc(`Lesson ${l.n}, Day ${l.day}: ${l.title}. ${state}`)}"><span class="lesson-tile__art"><span class="lesson-tile__pics">${(cards.get(l.n) || []).map((src) => `<img src="${esc(src)}" alt="" draggable="false">`).join("")}</span><span class="lesson-tile__num" aria-hidden="true">${l.n}</span>${mark}</span><span class="lesson-tile__text" aria-hidden="true"><small>Day ${l.day}</small><strong>${esc(l.title)}</strong></span></button>`;
    }).join("");
    game.shell("Lessons", "", `<div class="lesson-list"><div class="lesson-weektabs" role="group" aria-label="Weeks">${weeks}</div><div class="lesson-days" role="group" aria-label="Week ${this.week}">${days}</div></div>`, 0, 0, { setup: true, label: "20 lessons", listen: false });
    game.app.querySelector(".game-card").classList.add("lessons-card", "lesson-list-card");
    game.app.querySelectorAll("[data-lesson]").forEach((el) => (el.onclick = () => { if (!game.paused) this.lesson(+el.dataset.lesson); }));
    game.app.querySelectorAll("[data-week]").forEach((el) => (el.onclick = () => {
      if (game.paused) return;
      this.week = +el.dataset.week;
      this.list();
      game.focus(`[data-week="${this.week}"]`);
    }));
    game.focus(focusN ? `[data-lesson="${focusN}"]` : "h1");
  }

  // One lesson as a run sheet (owner picked mockup C, 9 Dec 2026): cards for the aims, key words and what to
  // get ready, then one slim row per step with its type, Open and Swap. A row opens to Why, How, Look for and
  // Swap. The step you come back to (or the first not done) is open.
  lesson(n, focusStep) {
    const game = this.game;
    const l = guidedLessons.find((x) => x.n === n);
    if (!l) return this.list();
    this.endStep();
    game.returnUnplayed();
    game.clean();
    game.state = { screen: "game", mode: "lessons", stage: "lesson", lesson: n, score: 0 };
    document.getElementById("home").hidden = false;
    const done = this.doneSteps(n);
    const openStep = focusStep || l.steps.find((s) => !done.has(s.n))?.n || null;
    const list = (items) => `<ul>${items.map((o) => `<li>${inline(o)}</li>`).join("")}</ul>`;
    const [mainWords, moreWords] = (() => { const m = l.keyWords.match(/^(.*?)\s*\((.*)\)\s*$/); return m ? [m[1], m[2]] : [l.keyWords, ""]; })();
    const chips = mainWords.split(",").map((w) => w.trim()).filter(Boolean).map((w) => `<span class="lesson-word">${esc(w)}</span>`).join("");
    const steps = l.steps.map((s) => {
      const parts = s.title.match(/^([^:]+):\s*(.+)$/);
      const tag = parts ? parts[1] : /song/i.test(s.title) ? "Song" : routeLabel(s.open);
      const name = parts ? parts[2] : s.title;
      const kind = /song/i.test(s.title) ? "song" : routeKind(s.open) === "deck" || routeKind(s.open) === "video" ? "show" : /recall|remember/i.test(s.title) ? "recall" : "do";
      const open = s.n === openStep;
      // Script layout (owner picked mockup B, 9 Dec 2026): How runs large on the left, Why / Look for / Swap are callouts beside it.
      const sec = (label, html, cls) => (html ? `<div class="lesson-row__sec lesson-row__sec--${cls}"><h4>${label}</h4><div>${html}</div></div>` : "");
      return `<li class="lesson-row${done.has(s.n) ? " is-done" : ""}${open ? " is-open" : ""}" data-step-row="${s.n}">
       <div class="lesson-row__head">
        <button class="lesson-row__toggle" type="button" aria-expanded="${open}" aria-controls="lesson-row-${s.n}">
         <span class="lesson-row__chev" aria-hidden="true"></span>
         <span class="lesson-row__num" aria-hidden="true">${done.has(s.n) ? "✓" : s.n}</span>
         <span class="lesson-row__tag lesson-row__tag--${kind}">${esc(tag)}</span>
         <strong class="lesson-row__name">${esc(name)}</strong>${done.has(s.n) ? '<span class="sr-only"> (done)</span>' : ""}
        </button>
        <button class="lesson-step__open" type="button" data-step="${s.n}" aria-label="Open step ${s.n}: ${esc(s.title)}">Open</button>
        ${s.swap ? `<button class="lesson-step__swap" type="button" data-swap="${s.n}" aria-label="Swap step ${s.n}: ${esc(s.swapTitle || routeLabel(s.swap))}">Swap</button>` : ""}
       </div>
       <div class="lesson-row__body" id="lesson-row-${s.n}"${open ? "" : " hidden"}>
        ${s.bigQuestion ? `<div class="lesson-bigq"><span class="lesson-bigq__mark" aria-hidden="true">?</span><div><small>Big question</small><span class="lesson-bigq__q">${inline(s.bigQuestion)}</span></div></div>` : ""}
        <div class="lesson-row__how">${prose(s.teacher)}${s.gotIt ? `<div class="lesson-gotit"><span class="lesson-gotit__tick" aria-hidden="true">✓</span><div><b>Got it if:</b> ${inline(s.gotIt)}</div></div>` : ""}</div>
        ${s.purpose || s.look || s.swapText ? `<aside class="lesson-row__notes">
         ${sec("Why", s.purpose && inline(s.purpose.replace(/^./, (c) => c.toUpperCase())), "why")}
         ${sec("Look for", s.look && inline(s.look), "look")}
         ${sec("Swap", s.swapText && `${s.swapTitle ? `<b>${esc(s.swapTitle)}:</b> ` : ""}${inline(s.swapText)}`, "swap")}
        </aside>` : ""}
       </div>
      </li>`;
    }).join("");
    const extras = l.extras.length ? `<section class="lesson-extras"><h2>Extras</h2><div class="lesson-extras__list">${l.extras.map((r, i) => `<button class="lesson-extra" type="button" data-extra="${i}">${esc(extraLabel(r))}</button>`).join("")}</div></section>` : "";
    const facts = [l.topicLesson && `<b>Topic:</b> ${inline(l.topicLesson)}`, l.newWords && `<b>New words:</b> ${inline(l.newWords)}`, l.sightWords && `<b>Sight words:</b> ${inline(l.sightWords)}`].filter(Boolean).join('<span aria-hidden="true"> · </span>');
    // The plan as an A4 PDF (scripts/create-lesson-plans.py), this lesson or all twenty.
    const pdf = `<span class="lesson-pdf"><a class="lesson-extra" href="assets/printables/lesson-plans/lesson-${String(n).padStart(2, "0")}-a4-v1.pdf" download>Download plan (PDF)</a><a class="lesson-extra" href="assets/printables/lesson-plans/mammals-lesson-plans-all-a4-v1.pdf" download>All 20 plans</a></span>`;
    const cards = `<div class="lesson-facts-row"><p class="lesson-facts">${facts}</p>${pdf}</div>
     <div class="lesson-top">
      <section class="lesson-card-box"><h2>By the end, children can</h2>${list(l.objectives)}</section>
      <section class="lesson-card-box"><h2>Key words</h2><div class="lesson-words">${chips}</div>${moreWords ? `<p class="lesson-words__more">${inline(moreWords.replace(/^and\s+/, "Also: "))}</p>` : ""}</section>
      <section class="lesson-card-box"><h2>Get ready</h2>${list(l.preparation)}</section>
     </div>`;
    const after = `<details class="lesson-more"><summary>Checking understanding, support and home link</summary>
      ${l.checking ? `<h3>Checking understanding</h3>${prose(l.checking)}` : ""}
      ${l.support.length ? `<h3>Support and extend</h3>${list(l.support)}` : ""}
      ${l.home ? `<h3>Home link</h3>${prose(l.home)}` : ""}
     </details>`;
    const nav = `<nav class="lesson-nav" aria-label="Other lessons">${n > 1 ? `<button class="lesson-extra" type="button" data-goto="${n - 1}">‹ Lesson ${n - 1}</button>` : "<span></span>"}<span>Week ${l.week}, Day ${l.day}</span>${n < guidedLessons.length ? `<button class="lesson-extra" type="button" data-goto="${n + 1}">Lesson ${n + 1} ›</button>` : "<span></span>"}</nav>`;
    game.shell(`Lesson ${n} · ${l.title}`, "", `<div class="lesson-page">${cards}<ol class="lesson-rows">${steps}</ol>${extras}${after}${nav}</div>`, 0, 0, { setup: true, label: `Week ${l.week} · Day ${l.day}`, listen: false });
    game.app.querySelector(".game-card").classList.add("lessons-card", "lesson-page-card");
    const on = (sel, fn) => game.app.querySelectorAll(sel).forEach((el) => (el.onclick = () => { if (!game.paused) fn(el); }));
    on("[data-step]", (el) => this.openStep(n, +el.dataset.step, "open"));
    on("[data-swap]", (el) => this.openStep(n, +el.dataset.swap, "swap"));
    on("[data-extra]", (el) => this.openExtra(n, +el.dataset.extra));
    on("[data-goto]", (el) => this.lesson(+el.dataset.goto));
    on(".lesson-row__toggle", (el) => {
      const row = el.closest(".lesson-row"), body = row.querySelector(".lesson-row__body"), open = body.hidden;
      body.hidden = !open;
      row.classList.toggle("is-open", open);
      el.setAttribute("aria-expanded", String(open));
    });
    if (focusStep) {
      const row = game.app.querySelector(`[data-step-row="${focusStep}"]`);
      row?.scrollIntoView({ block: "start" });
      game.focus(`[data-step="${focusStep}"]`);
    } else game.focus();
  }
  backLabel() { return this.game.state.stage === "lesson" ? "Lessons" : "Explore"; }
  back() {
    const s = this.game.state;
    if (s.stage === "lesson") this.list(s.lesson);
    else this.doors();
  }

  // Open a step (or its swap): set the step's scope, open its screen, show the bar.
  openStep(n, stepN, which = "open") {
    const l = guidedLessons.find((x) => x.n === n), s = l?.steps.find((x) => x.n === stepN);
    if (!s) return;
    const route = which === "swap" && s.swap ? s.swap : s.open;
    this.endStep();
    this.markDone(n, stepN);
    this.begin({ lesson: n, step: stepN, which, title: s.title }, route);
  }
  openExtra(n, i) {
    const l = guidedLessons.find((x) => x.n === n), route = l?.extras[i];
    if (!route) return;
    this.endStep();
    this.begin({ lesson: n, step: null, which: "extra", title: extraLabel(route) }, route);
  }
  begin(step, route) {
    const game = this.game;
    this.step = { ...step, route };
    const all = normaliseScope({}), picked = Object.keys(all).some((k) => game.scope[k] !== all[k]);
    if (route.scope || picked) {
      // The step's own selection, without touching the class's saved selection or rounds. A step with none
      // plays every word: a selection left on in Settings could empty it (23 Dec 2026).
      this.step.scope = game.scope;
      this.step.rounds = { ...game.progress.data.rounds };
      this.step.learn = { ...game.progress.data.learn };
      if (route.mode) delete game.progress.data.rounds[route.mode];
      if (picked) game.progress.data.learn = {};
      game.scope = normaliseScope(route.scope || {});
    }
    try { openRoute(game, route); } catch (e) { console.error("Lesson step could not open", route, e); }
    this.bar();
  }
  // Leave the step: the class's own selection and saved rounds come back.
  endStep() {
    const step = this.step;
    if (!step) return;
    this.step = null;
    const game = this.game;
    if (step.scope) {
      game.returnUnplayed?.();
      game.scope = step.scope;
      game.progress.data.rounds = step.rounds;
      game.progress.data.learn = step.learn;
      game.progress.write();
    }
    document.querySelector(".lesson-bar")?.remove();
    document.body.classList.remove("in-lesson-step");
  }
  backToLesson() {
    const step = this.step;
    if (!step) return this.list();
    this.lesson(step.lesson, step.step);
  }
  nextStep() {
    const step = this.step;
    const l = guidedLessons.find((x) => x.n === step?.lesson);
    if (!l || step.step === null) return this.backToLesson();
    if (step.step >= l.steps.length) {
      this.endStep();
      return this.lesson(l.n);
    }
    this.openStep(l.n, step.step + 1, "open");
  }
  bar() {
    const step = this.step, l = guidedLessons.find((x) => x.n === step.lesson);
    document.querySelector(".lesson-bar")?.remove();
    const last = step.step !== null && step.step >= l.steps.length;
    const next = step.step === null ? null : l.steps.find((x) => x.n === step.step + 1);
    const bar = document.createElement("nav");
    bar.className = "lesson-bar";
    bar.setAttribute("aria-label", "Lesson steps");
    bar.innerHTML = `<button type="button" class="lesson-bar__back" data-lesson-back>‹ Lesson ${l.n}</button><span class="lesson-bar__now">${step.step === null ? "Extra" : `Step ${step.step} of ${l.steps.length}${step.which === "swap" ? " · swap" : ""}`}<b>${esc(step.title)}</b></span>${step.step === null ? "" : `<button type="button" class="lesson-bar__next" data-lesson-next>${last ? "Finish lesson" : `Next: ${esc(next.title)} ›`}</button>`}`;
    document.body.append(bar);
    document.body.classList.add("in-lesson-step");
    bar.querySelector("[data-lesson-back]").onclick = () => { if (!this.game.paused) this.backToLesson(); };
    const nx = bar.querySelector("[data-lesson-next]");
    if (nx) nx.onclick = () => { if (!this.game.paused) this.nextStep(); };
  }
}

const extraLabel = (r) => {
  if (r.craft) return `Craft: ${titleCase(r.craft)}`;
  if (r.arts === "trace") return r.level === "mine" ? "Draw my own" : `Trace: ${titleCase(r.item.replace(/^(easy|medium|hard)-\d+-/, ""))}`;
  if (r.arts === "pixels") return `Pixel picture: ${titleCase(r.item)}`;
  if (r.arts === "worksheets") return `Worksheet: ${titleCase(r.item)}`;
  return routeLabel(r);
};
const titleCase = (id) => id.replace(/-/g, " ").replace(/^./, (c) => c.toUpperCase());

// Wait for an element a view draws later (the phonics packs load their data), then act on it.
const when = (find, act, tries = 40) => {
  const el = find();
  if (el) return act(el);
  if (tries > 0) setTimeout(() => when(find, act, tries - 1), 75);
};

// Open the screen a route names, the way a teacher would tap through to it.
export function openRoute(game, r) {
  const app = game.app;
  const media = (section, extra = {}) => {
    const m = (game.mediaState ??= { section: "printables", cards: 4, trace: "A4", mat: "A4", slide: 0, deck: "intro", slides: {} });
    Object.assign(m, { section }, extra);
    game.media();
  };
  switch (routeKind(r)) {
    case "song": return media("songs");
    case "deck": {
      const m = (game.mediaState ??= { section: "printables", cards: 4, trace: "A4", mat: "A4", slide: 0, deck: "intro", slides: {} });
      m.slides ??= {};
      if (r.deck === "full") m.slide = r.slide; else m.slides[r.deck] = r.slide;
      return media("presentation", { deck: r.deck });
    }
    case "video": {
      const lesson = lessonVideos.findIndex((v) => videoKey(v.src) === r.video);
      const story = storyVideos.findIndex((v) => videoKey(v.src) === r.video);
      const key = story >= 0 ? "videos" : "lessons";
      game.mediaState ??= { section: "printables", cards: 4, trace: "A4", mat: "A4", slide: 0, deck: "intro", slides: {} };
      ((game.mediaState.playlists ??= {})[key] ??= { index: 0, all: true }).index = story >= 0 ? story : lesson;
      game.mediaState.playlists[key].all = false;
      media("videos");
      app.querySelectorAll(".media-playlist")[key === "videos" ? 0 : 1]?.scrollIntoView({ block: "start" });
      return;
    }
    case "media":
      if (r.media === "videos") return media("videos");
      media("printables");
      return;
    case "words": {
      game.start("learn");
      if (app.querySelector(".scope-empty")) return; // nothing in this selection: the note says so
      if (r.family && r.family !== "all") return game.chooseCategory(r.family);
      return game.familyList(r.words).length ? game.familyPicker(r.words) : game.chooseCategory(r.words);
    }
    case "knowledge":
      game.start("knowledge");
      if (app.querySelector(`[data-knowledge-group="${r.knowledge}"]`)) game.chooseKnowledgeGroup(r.knowledge);
      return;
    case "mode": return openMode(game, r);
    case "game":
      game.games(r.game);
      app.querySelector(`[data-level="${r.level}"]`)?.click();
      return;
    case "phonics": {
      const store = (game.phonicsWords ||= {});
      if (["words", "cvc", "reading"].includes(r.phonics) && (r.word || r.item || r.line || r.group)) {
        store[r.phonics] = { query: "", group: r.group || "all", id: r.word || r.item || r.line || null };
      }
      game.phonics(r.phonics);
      if (r.week) app.querySelector(`[data-sight-week="${r.week}"]`)?.click();
      if (r.phonics === "families" && r.item) {
        const fam = foundationsData?.families?.find?.((f) => f.id === r.item);
        const label = fam?.ipa || fam?.label; // the sound symbol finds just that card
        if (label) when(() => app.querySelector(".foundation-mount .foundation-search"), (input) => { input.value = label; input.dispatchEvent(new Event("input")); });
      }
      return;
    }
    case "wordplay":
      game.wordPlay();
      app.querySelector(`[data-wp-week="${r.wordplay}"]`)?.click();
      return;
    case "arts": {
      if (r.arts === "worksheets") {
        game.arts("arts");
        const title = worksheets.find((w) => w.id === r.item)?.title;
        // The lesson's sheet stands out with its Open button ready, so the teacher doesn't hunt the gallery (11 Dec 2026).
        const card = title && [...app.querySelectorAll(".ws-card h3")].find((h) => h.textContent === title)?.closest(".ws-card");
        if (card) {
          card.classList.add("ws-card--lesson");
          card.scrollIntoView({ block: "center" });
          card.querySelector(".primary-button")?.focus({ preventScroll: true });
        }
        return;
      }
      const tab = r.arts === "pixels" ? "pixel" : r.arts === "colour" ? "colour" : "trace";
      // Draw, Trace & Colour builds its tab and level from these saved choices.
      const level = r.level || r.item?.match(/^(easy|medium|hard)-/)?.[1];
      // (It reads the Arts store first, then the engine's copy, so both get the step's choice.)
      // A pixel picture opens on its own Easy / Medium / Hard list (19 Dec 2026).
      const pixelLevel = r.arts === "pixels" && r.item ? pixelPicture(r.item)?.level : null;
      const prefs = { ...(game.drawTracePrefs || {}), tab, ...(level ? { level } : {}), ...(pixelLevel ? { pixelLevel } : {}) };
      game.drawTracePrefs = prefs;
      (game.artsState ||= {}).drawTrace = prefs;
      game.arts("trace");
      if (r.item) {
        app.querySelector(`[data-trace-picture="${r.item}"],[data-colour-picture="${r.item}"],[data-pixel-picture="${r.item}"]`)?.click();
      }
      return;
    }
    case "craft":
      game.arts("crafts");
      app.querySelector(`[data-craft-item="${r.craft}"]`)?.click();
      return;
    case "menu": return game.games();
  }
}

function openMode(game, r) {
  game.start(r.mode);
  const s = game.state;
  if (game.app.querySelector(".scope-empty")) return; // nothing in this selection: the note says so
  const group = r.family && r.family !== "all" ? r.family : r.group;
  switch (r.mode) {
    case "sort":
      game.chooseSortRule(r.rule);
      break;
    case "detective":
      game.beginDetective(r.reveal || game.detectiveSettings.kind || "mosaic", game.detectiveSettings.duration, group || "all");
      break;
    case "flip":
      if (!group || group === "all") { game.clean(); s.category = "all"; s.flipMixed = true; game.flipCountSetup(); }
      else game.chooseCategory(group);
      // A small family or group plays all its words, not a board it cannot fill.
      if (r.count) return game.startFlip(Math.min(r.count, game.sessionPool().length));
      return;
    case "identify":
      if (group && group !== "all") { s.category = group; game.wordCount(); }
      break;
    default: // learn, wheel, spelling: the group (or its family) picked for them
      if (group && group !== "all") game.chooseCategory(group);
      else if (group === "all") game.chooseCategory("all");
  }
  if (r.count !== undefined && game.state.stage === "count") game.beginSession(r.count);
}
