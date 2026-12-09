// Media for Mammal Discovery Club (ported from Plants, the series reference): Flashcards (flashcards in
// four A4 layouts and sound mats; tracing sheets moved to Arts & Crafts > Worksheets, 2 Dec 2026), Videos (storybooks, then the
// narrated lessons, owner 5 Dec 2026) and the whole-topic Presentation. Books and Songs tabs show even while empty, with a "coming soon" note (owner, 19 November 2026).
import { topicFlashcards } from "../topics/flashcards.js";
import { soundMats } from "../topics/sound-mats.js";
import { topicPresentation, introPresentation, lookalikePresentation, batBirdPresentation } from "../topics/presentation.js";
import { storyVideos, lessonVideos } from "../topics/story-videos.js";

const LAYOUTS = [[1, "A4 · 1 large card"], [2, "A4 · 2 cards"], [4, "A4 · 4 cards"], [8, "A4 landscape · 8 cards"]];
// "Flashcards", not "Printables" (owner, 4 Dec 2026): worksheets and tracing sheets are printable too and live in Worksheets.
const SECTIONS = [["printables", "Flashcards"], ["books", "Books"], ["videos", "Videos"], ["songs", "Songs"], ["presentation", "Presentation"]];
// Start here (owner, 1 Dec 2026): the short "What is a mammal?" lesson comes before the whole topic,
// first in Presentation and pinned at the top of Media.
const DECKS = [["intro", introPresentation, "Start here", "what a mammal is, to use before the words"], ["full", topicPresentation, "Whole topic", "every word, with quick checks and safety"], ["lookalike", lookalikePresentation, "Dolphin or shark?", "six clues; the narrated lesson is in Videos"], ["bat-bird", batBirdPresentation, "Bat or bird?", "six clues; the narrated lesson is in Videos"]];
const EMPTY = { books: ["Mammal books", "words in Meet the Words"], songs: ["Mammal songs", "words in Meet the Words"] };
// A list with nothing in it yet shows this note in place of its cards (Mammals, 21 November 2026).
const soon = (what) => `<p class="printables-hint media-soon">${what} are coming soon.</p>`;
const esc = (t) => String(t).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
const size = (b) => (b < 1e6 ? `${Math.round(b / 1e3)} KB` : `${(b / 1e6).toFixed(1)} MB`);
const links = (title, path) => `<div class="printable-actions"><a href="${esc(path)}" target="_blank" rel="noopener" aria-label="Open ${esc(title)} PDF, new tab">Open</a><a href="${esc(path)}" download aria-label="Download ${esc(title)} PDF">Download</a></div>`;

// Open Media straight on the Start here deck (from the pinned Media card and the home banner).
export const openStartHere = (game) => {
  const m = (game.mediaState ??= { section: "printables", cards: 4, trace: "A4", mat: "A4", slide: 0, deck: "intro", slides: {} });
  Object.assign(m, { section: "presentation", deck: "intro" });
  game.media();
  game.focus("[data-presentation-stage]");
};

export class MediaView {
  constructor(game, root) {
    this.game = game;
    // Choices survive moving between tabs while the app stays open.
    const m = (game.mediaState ??= { section: "printables", cards: 4, trace: "A4", mat: "A4", slide: 0, deck: "intro", slides: {} });
    // Presentation already lists Start here first in its Lesson picker, so the bar stays off there (9 Dec 2026:
    // with it, the side column ran 77–128 px past the card at 1024 × 768).
    const intro = introPresentation.slides.length && m.section !== "presentation";
    const pin = intro ? `<aside class="media-start-here"><p><b>Start here</b> ${esc(introPresentation.title.replace(/^Start here: /, ""))} A short first lesson, ${introPresentation.slides.length} slides.</p><button type="button" data-media-start-here>Open</button></aside>` : "";
    root.innerHTML = `${pin}<nav class="media-sections" aria-label="Media type">${SECTIONS.map(([id, label]) => `<button type="button" data-media-section="${id}" aria-pressed="${id === m.section}">${label}</button>`).join("")}</nav><div class="media-body"></div>`;
    root.querySelectorAll("[data-media-section]").forEach((b) => (b.onclick = () => {
      if (game.paused || b.dataset.mediaSection === m.section) return;
      m.section = b.dataset.mediaSection;
      game.media();
      game.focus(`[data-media-section="${m.section}"]`);
    }));
    const open = root.querySelector("[data-media-start-here]");
    if (open) open.onclick = () => !game.paused && openStartHere(game);
    const body = root.querySelector(".media-body");
    this.players = [];
    // Narrated lessons are videos, not presentations (owner, 5 Dec 2026): they sit in Videos under the
    // storybooks, and Presentation keeps only the slide decks.
    if (m.section === "presentation") this.presentation(body, m);
    else if (m.section === "videos") {
      body.insertAdjacentHTML("beforeend", '<h2 class="media-lessons-title">Storybook videos</h2>');
      this.videos(body, storyVideos, "videos");
      body.insertAdjacentHTML("beforeend", '<h2 class="media-lessons-title">Narrated lessons</h2>');
      this.videos(body, lessonVideos, "lessons");
    }
    else if (EMPTY[m.section]) this.empty(body, m.section);
    else this.printables(body, m);
  }
  printables(body, m) {
    const game = this.game;
    const art = new Map(game.topic.categories.map((c) => [c.id, c.image]));
    art.set("all", game.topic.menu.tiles.find((t) => t.id === "media").image);
    const packs = topicFlashcards.filter((p) => p.cardsPerSheet === m.cards);
    const hint = { 1: "", 2: " Cut along the centre line.", 4: " Trim along the dashed card edges.", 8: " Trim along the dashed card edges." }[m.cards];
    const mats = soundMats.map((x) => (m.mat === "A5" && x.a5Path ? { ...x, title: `${x.title} · 2 per page`, path: x.a5Path, bytes: x.a5Bytes, detail: x.a5Detail } : m.mat === "A5" ? { ...x, title: `${x.title} · A4 only` } : x));
    body.innerHTML = `
     <section class="printables-library" aria-labelledby="flashcards-title">
      <div class="printables-toolbar"><h2 id="flashcards-title">Picture flashcards</h2>
       ${packs.length ? `<label>Print layout <select data-media-layout>${LAYOUTS.map(([n, l]) => `<option value="${n}">${l}</option>`).join("")}</select></label>` : ""}</div>
      ${packs.length ? `<p class="printables-hint">Print on A4${m.cards === 8 ? " in landscape" : ""} at actual size (100%).${hint}</p>` : ""}
      ${packs.length ? `<div class="printables-grid">${packs.map((p) => `<article class="printable-card${p.scopeId === "all" ? " printable-card--complete" : ""}"><img src="${esc(art.get(p.scopeId))}" alt="" width="88" height="72" loading="lazy"><div class="printable-details"><h3>${esc(p.title)}</h3><p>${p.wordCount} words · ${p.pageCount} ${p.pageCount === 1 ? "page" : "pages"} · ${size(p.bytes)}</p></div>${links(p.title, p.path)}</article>`).join("")}</div>` : soon("Picture flashcards")}
     </section>
     <section class="printables-library" aria-labelledby="mats-title">
      <div class="printables-toolbar"><h2 id="mats-title">Sound mats</h2>
       ${mats.length ? `<label>Print layout <select data-media-mat><option value="A4">A4 · 1 mat</option><option value="A5">A4 landscape · 2 A5 mats</option></select></label>` : ""}</div>
      ${mats.length ? `<p class="printables-hint">Print on A4${m.mat === "A5" ? " in landscape" : ""} at actual size (100%).${m.mat === "A5" ? " Cut the mats apart along the centre line." : ""}</p>` : ""}
      ${mats.length ? `<div class="printables-grid">${mats.map((p) => `<article class="printable-card"><img src="${esc(p.cover)}" alt="" width="88" height="72" loading="lazy"><div class="printable-details"><h3>${esc(p.title)}</h3><p>${esc(p.detail)} · ${size(p.bytes)}</p></div>${links(p.title, p.path)}</article>`).join("")}</div>` : soon("Sound mats")}
     </section>`;
    const pick = (sel, key, parse) => {
      const el = body.querySelector(sel);
      if (!el) return; // an empty shelf has no print layout to pick
      el.value = String(m[key]);
      el.onchange = () => {
        if (game.paused) return;
        m[key] = parse(el.value);
        game.media();
        game.focus(sel);
      };
    };
    pick("[data-media-layout]", "cards", Number);
    pick("[data-media-mat]", "mat", (v) => (v === "A5" ? "A5" : "A4"));
  }
  empty(body, id) {
    const label = SECTIONS.find(([x]) => x === id)[1];
    body.innerHTML = `<section class="printables-library media-empty" aria-labelledby="media-empty-title"><h2 id="media-empty-title">${label}</h2><p class="printables-hint">${EMPTY[id][0]} are coming soon. Until then, try the ${EMPTY[id][1]}.</p></section>`;
  }
  presentation(body, m) {
    const game = this.game;
    m.deck = DECKS.some(([id, d]) => id === m.deck && d.slides.length) ? m.deck : DECKS.find(([, d]) => d.slides.length)?.[0] ?? "full";
    m.slides ??= {};
    const [, deck, , about] = DECKS.find(([id]) => id === m.deck), slides = deck.slides, count = slides.length;
    const picker = DECKS.filter(([, d]) => d.slides.length).length > 1 ? `<label class="presentation-decks">Lesson <select data-presentation-deck>${DECKS.filter(([, d]) => d.slides.length).map(([id, , label]) => `<option value="${id}"${id === m.deck ? " selected" : ""}>${label}</option>`).join("")}</select></label>` : "";
    if (!count) { body.innerHTML = `<section class="printables-library media-empty" aria-labelledby="presentation-title"><h2 id="presentation-title">${esc(deck.title)}</h2>${soon("The slides")}</section>`; return; }
    let index = Math.max(0, Math.min(count - 1, (m.deck === "full" ? m.slide : m.slides[m.deck]) | 0));
    const firstCheck = slides.findIndex((x) => x.id.startsWith("is-it-"));
    const parts = slides.map((slide, at) => ({ slide, at })).filter(({ slide, at }) => at === 0 || slide.id.endsWith("-intro") || ["recap", "clue-1", "remember"].includes(slide.id) || at === firstCheck);
    body.innerHTML = `<section class="media-presentation" aria-labelledby="presentation-title">
     <header class="presentation-header">${picker}<div><h2 id="presentation-title">${esc(deck.title)}</h2><p>${count} slides · ${about}</p></div>
      <label>Jump to <select data-presentation-jump>${parts.map(({ slide, at }) => `<option value="${at}">${at === 0 ? "Start" : slide.id === "clue-1" ? "The clues" : at === firstCheck ? "Is it a mammal?" : esc(slide.title)}</option>`).join("")}</select></label></header>
     <div class="presentation-player" data-presentation-player>
      <div class="presentation-stage" data-presentation-stage tabindex="0" role="group" aria-roledescription="slide"><div class="presentation-canvas" style="width:${deck.width}px;height:${deck.height}px"></div></div>
      <nav class="presentation-controls" aria-label="Slides">
       <button type="button" data-presentation-previous>Previous</button>
       <span class="presentation-count" aria-live="polite"></span>
       <button type="button" class="is-main" data-presentation-next>Next</button>
       <button type="button" data-presentation-fullscreen>Full screen</button>
      </nav>
     </div>
     <details class="presentation-notes"><summary>Teacher notes</summary><p data-presentation-notes></p></details>
    </section>`;
    const $ = (s) => body.querySelector(s);
    const player = $("[data-presentation-player]"), stage = $("[data-presentation-stage]"), canvas = $(".presentation-canvas");
    const previous = $("[data-presentation-previous]"), next = $("[data-presentation-next]"), counter = $(".presentation-count");
    const notes = $("[data-presentation-notes]"), jump = $("[data-presentation-jump]"), full = $("[data-presentation-fullscreen]");
    const waiting = () => canvas.querySelector("[data-build-in]:not(.is-shown)");
    const fit = () => {
      const box = stage.getBoundingClientRect();
      if (!box.width || !box.height) return;
      const scale = Math.min(box.width / deck.width, box.height / deck.height);
      canvas.style.transform = `translate(${(box.width - deck.width * scale) / 2}px,${(box.height - deck.height * scale) / 2}px) scale(${scale})`;
    };
    const syncNext = () => { next.textContent = waiting() ? "Show answer" : index === count - 1 ? "Start over" : "Next"; };
    const show = (at) => {
      index = Math.max(0, Math.min(count - 1, at));
      if (m.deck === "full") m.slide = index; else m.slides[m.deck] = index;
      const slide = slides[index];
      canvas.innerHTML = slide.html;
      canvas.querySelectorAll("img").forEach((img) => { img.decoding = "async"; img.onerror = () => { img.style.visibility = "hidden"; }; });
      stage.setAttribute("aria-label", `Slide ${index + 1} of ${count}: ${slide.title}`);
      counter.textContent = `${index + 1} / ${count}`;
      notes.textContent = slide.notes || "No notes for this slide.";
      previous.disabled = index === 0;
      let part = 0;
      parts.forEach(({ at: start }, i) => { if (start <= index) part = i; });
      jump.selectedIndex = part;
      syncNext();
      fit();
    };
    const forward = () => {
      if (game.paused) return;
      const step = waiting();
      if (step) { step.classList.add("is-shown"); syncNext(); return; }
      show(index === count - 1 ? 0 : index + 1);
    };
    const back = () => { if (!game.paused && index > 0) show(index - 1); };
    const deckPick = $("[data-presentation-deck]");
    if (deckPick) deckPick.onchange = () => {
      if (game.paused || deckPick.value === m.deck) { deckPick.value = m.deck; return; }
      m.deck = deckPick.value;
      game.media();
      game.focus("[data-presentation-deck]");
    };
    previous.onclick = back;
    next.onclick = forward;
    jump.onchange = () => { if (!game.paused) show(Number(jump.value)); };
    stage.onkeydown = (e) => {
      if (["ArrowRight", "PageDown", " "].includes(e.key)) { e.preventDefault(); forward(); }
      else if (["ArrowLeft", "PageUp"].includes(e.key)) { e.preventDefault(); back(); }
    };
    full.hidden = !player.requestFullscreen;
    full.onclick = () => {
      if (game.paused) return;
      if (document.fullscreenElement) document.exitFullscreen?.();
      else player.requestFullscreen?.().then(() => stage.focus()).catch(() => {});
    };
    this.onFullscreen = () => { full.textContent = document.fullscreenElement === player ? "Exit full screen" : "Full screen"; requestAnimationFrame(fit); };
    document.addEventListener("fullscreenchange", this.onFullscreen);
    this.observer = new ResizeObserver(fit);
    this.observer.observe(stage);
    show(index);
  }
  // Storybooks and narrated lessons (owner, 4 Dec 2026): one big player in the middle with the list of
  // titles beside it. Tap a title and it plays at once; Play all moves on to the next video when one
  // ends. Native controls, so the bar seeks backwards and forwards (the dev server now serves byte
  // ranges, which seeking needs). English captions and Download stay, as in Plants.
  videos(body, items, key) {
    const game = this.game;
    if (!items.length) { body.insertAdjacentHTML("beforeend", key === "lessons" ? soon("Narrated lessons") : `<section class="printables-library media-empty"><h2>Videos</h2>${soon("Storybook videos")}</section>`); return; }
    const m = game.mediaState;
    const state = (m.playlists ??= {})[key] ??= { index: 0, all: true };
    const box = document.createElement("section");
    box.className = "media-playlist";
    box.setAttribute("aria-label", key === "lessons" ? "Narrated lessons" : "Storybook videos");
    box.innerHTML = `<div class="playlist-main"><video class="playlist-video" controls playsinline preload="metadata"></video>
      <div class="playlist-info"><h3 class="playlist-title"></h3><p class="playlist-summary"></p></div>
      <p class="media-resource-status" role="status" hidden></p>
      <div class="media-resource-actions"><button type="button" class="playlist-all"></button><button type="button" class="media-caption-toggle">English captions</button><a class="media-download" download>Download</a></div>
      <p class="media-resource-credit"></p></div>
      <ol class="playlist-list">${items.map((item, i) => `<li><button type="button" class="playlist-item" data-playlist-index="${i}"><img src="${esc(item.poster)}" alt="" loading="lazy" width="96" height="54"><span><b>${esc(item.title)}</b><small>${i + 1} of ${items.length}</small></span></button></li>`).join("")}</ol>`;
    body.append(box);
    const player = box.querySelector("video"), status = box.querySelector(".media-resource-status");
    const all = box.querySelector(".playlist-all"), captions = box.querySelector(".media-caption-toggle"), download = box.querySelector(".media-download");
    let track = null;
    const syncAll = () => { all.textContent = state.all ? "Play all: on" : "Play all: off"; all.setAttribute("aria-pressed", String(state.all)); };
    const syncCaptions = () => captions.setAttribute("aria-pressed", String(track?.track.mode === "showing"));
    const load = (i, play) => {
      const item = items[i];
      state.index = i;
      status.hidden = true;
      const showing = track?.track.mode === "showing";
      track?.remove();
      player.src = item.src;
      player.poster = item.poster;
      player.muted = game.audio.muted;
      track = Object.assign(document.createElement("track"), { kind: "captions", label: "English", srclang: "en", src: item.captions });
      player.append(track);
      if (showing) track.track.mode = "showing";
      box.querySelector(".playlist-title").textContent = item.title;
      box.querySelector(".playlist-summary").textContent = item.summary;
      box.querySelector(".media-resource-credit").textContent = item.credit;
      download.href = item.src;
      download.setAttribute("aria-label", `Download ${item.title} video`);
      box.querySelectorAll(".playlist-item").forEach((el, n) => el.setAttribute("aria-current", n === i ? "true" : "false"));
      // Keep the playing title in view inside the list only (never scroll the whole page).
      const list = box.querySelector(".playlist-list"), li = box.querySelector(`[data-playlist-index="${i}"]`);
      if (li && list.scrollHeight > list.clientHeight) {
        const top = li.offsetTop - list.offsetTop;
        if (top < list.scrollTop || top + li.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = top - 8;
      }
      syncCaptions();
      if (play) player.play().catch(() => {});
    };
    player.onplay = () => {
      if (game.paused) { player.pause(); return; }
      game.audio.stop();
      this.players.forEach((other) => other !== player && other.pause());
    };
    player.onended = () => { if (state.all && state.index < items.length - 1) load(state.index + 1, true); };
    player.onerror = () => { status.hidden = false; status.textContent = "This video could not load."; };
    player.textTracks.onchange = syncCaptions;
    box.querySelectorAll(".playlist-item").forEach((el) => (el.onclick = () => { if (!game.paused) load(Number(el.dataset.playlistIndex), true); }));
    all.onclick = () => { if (game.paused) return; state.all = !state.all; syncAll(); };
    captions.onclick = () => { if (game.paused || !track) return; track.track.mode = track.track.mode === "showing" ? "disabled" : "showing"; syncCaptions(); };
    this.players.push(player);
    syncAll();
    load(Math.min(state.index, items.length - 1), false);
  }
  setPaused(paused) { if (paused) this.players?.forEach((p) => p.pause()); }
  destroy() {
    this.players?.forEach((p) => p.pause());
    this.observer?.disconnect();
    if (this.onFullscreen) {
      document.removeEventListener("fullscreenchange", this.onFullscreen);
      if (document.fullscreenElement) document.exitFullscreen?.();
    }
  }
}
