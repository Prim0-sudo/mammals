// Word Play (owner, 6 Dec 2026): its own Home card, shared by every Ludimi app. No pictures at all:
// big word cards in the theme's colours. Every word and meaning plays from the af_heart bank.
//   Top: 36 weeks. Each week has 2 opposite pairs, 1 similar-word pair, 1 two-meaning word and
//        1 verb with its past form, a Find the word check and "The class knows week N" tick.
//   Below: the full lists (opposites, similar words, two meanings, verbs) with a search box.
//        Tapping a row opens it as a big centred card and says it.
import { el, button } from "./foundation-dom.js";
import { playVoice } from "./shared-voice-player.js";
import { phonicsLife } from "./phonics-life.js";
import { WORD_PLAY_WEEKS, WORD_PLAY_LISTS, weekWords, wordLine } from "../topics/word-play.js";
import { wordPlaySheetsPack } from "../topics/word-play-sheets.js";

const shuffle = (list) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};

export class WordPlayView {
  constructor(game, root) {
    this.game = game; this.root = root;
    this.life = phonicsLife(game);
    const prefs = game.progress.data.prefs;
    this.done = new Set(Array.isArray(prefs.wordPlayDone) ? prefs.wordPlayDone : []);
    this.box = el("div", "sight-root wp-root");
    root.append(this.box);
    this.page = "list";
    this.list();
  }
  save() {
    this.game.progress.data.prefs.wordPlayDone = [...this.done].sort((a, b) => a - b);
    this.game.progress.write();
  }
  fresh() { this.voice?.cancel(); this.pageLife?.destroy(); this.pageLife = phonicsLife(this.game); this.box.replaceChildren(); }
  // Inside a week or a list, Back returns to the Word Play page; on that page it leaves for Home.
  backLabel() { return this.page === "list" ? null : "Word Play"; }
  back() {
    if (this.page === "list") return false;
    const from = this.page;
    this.list();
    this.box.querySelector(`[data-wp-${from.startsWith("week") ? "week" : "list"}="${from.split(":")[1]}"]`)?.focus();
    return true;
  }
  // Say one line. With sound off, or no recording yet, the class reads it together.
  say(text, status, card, quiet = "Read it together.") {
    if (this.game.paused) return;
    this.voice?.cancel();
    this.root.ownerDocument.querySelectorAll(".wp-root .is-speaking, .wp-pop .is-speaking").forEach((c) => c.classList.remove("is-speaking"));
    if (this.game.audio.muted) { if (status) status.textContent = `Sound is off. ${quiet}`; return; }
    if (status) status.textContent = "";
    card?.classList.add("is-speaking");
    const off = () => card?.classList.remove("is-speaking");
    this.voice = playVoice(text, { onEnded: off, onCancelled: off, onError: () => { off(); if (status) status.textContent = quiet; } });
  }
  list() {
    this.page = "list";
    this.fresh();
    const next = WORD_PLAY_WEEKS.find((w) => !this.done.has(w.week))?.week;
    this.box.append(el("p", "sight-intro", "Each week: 2 opposites, 1 pair of similar words, 1 word with two meanings and 1 doing word. Tick a week when the class knows it."));
    const grid = el("div", "sight-weeks");
    for (const w of WORD_PLAY_WEEKS) {
      const b = el("button", "sight-week-tile wp-week-tile");
      b.type = "button";
      b.dataset.wpWeek = String(w.week);
      if (this.done.has(w.week)) b.classList.add("is-done");
      if (w.week === next) b.classList.add("is-next");
      const [a, z] = w.opposites[0];
      b.setAttribute("aria-label", `Week ${w.week}: ${weekWords(w).join(", ")}${this.done.has(w.week) ? "; done" : ""}`);
      // Look C tile (owner, 7 Dec 2026): the week's first opposite pair big in the frame, the rest under it,
      // and a green "Week n" band, like every other card in the app.
      const badge = this.done.has(w.week) ? '<span class="sight-week-tick" aria-hidden="true">✓</span>' : w.week === next ? '<span class="sight-week-next">Up next</span>' : "";
      b.innerHTML = `<span class="wk-art wk-art--pair"><b>${a}</b><i aria-hidden="true">↔</i><span>${z}</span></span><span class="wk-words">${w.opposites[1].join(" ↔ ")} · ${w.twoMeaning.word} · ${w.verb[0]}</span><strong class="wk-band">Week ${w.week}</strong>${badge}`;
      b.onclick = () => { if (!this.game.paused) this.week(w.week); };
      grid.append(b);
    }
    const all = el("section", "sight-panel wp-lists");
    all.append(el("h3", "", "All the words"), el("p", "sight-hint", "Every list, from the easiest words. Search, then tap a word to hear it."));
    const tiles = el("div", "wp-list-tiles");
    for (const l of WORD_PLAY_LISTS) {
      const t = el("button", `wp-list-tile wp-kind--${l.id}`);
      t.type = "button"; t.dataset.wpList = l.id;
      t.innerHTML = `<strong>${l.label}</strong><span class="wp-list-sample">${l.sample}</span><span class="count-pill">${l.items.length} ${l.unit}</span>`;
      t.onclick = () => { if (!this.game.paused) this.browse(l.id); };
      tiles.append(t);
    }
    all.append(tiles);
    this.box.append(grid, all);
    this.game.refreshBack?.();
  }
  // One word card: a pair side by side in two colours, a word with two meanings, or a verb and its past.
  card(kind, item, status) {
    const l = WORD_PLAY_LISTS.find((x) => x.id === kind);
    const c = el("button", `wp-card wp-kind--${kind}`);
    c.type = "button";
    c.setAttribute("aria-label", l.text(item));
    if (kind === "meanings") {
      c.innerHTML = `<span class="wp-word wp-a">${item.word}</span><ol class="wp-meanings">${item.meanings.map((m) => `<li>${m}</li>`).join("")}</ol>`;
    } else {
      const [a, b] = item;
      c.innerHTML = `<span class="wp-word wp-a">${a}</span><span class="wp-join" aria-hidden="true">${l.join}</span><span class="wp-word wp-b">${b}</span>`;
    }
    c.onclick = () => this.say(l.text(item), status, c, `Read "${l.read(item)}" together.`);
    return c;
  }
  week(n) {
    const w = WORD_PLAY_WEEKS.find((x) => x.week === n);
    if (!w) return this.list();
    this.page = `week:${n}`;
    this.fresh();
    const top = el("div", "sight-week-top");
    const back = button("All weeks", () => { if (!this.game.paused) this.back(); }, "learn-action sight-nav secondary-button");
    back.dataset.wpBack = "";
    const title = el("h2", "sight-week-title", `Week ${n}`);
    const prev = button(`‹ Week ${n - 1}`, () => { if (!this.game.paused) this.week(n - 1); }, "learn-action sight-nav secondary-button");
    prev.disabled = n === 1; prev.classList.toggle("is-hidden", n === 1);
    const nextWeek = button(`Week ${n + 1} ›`, () => { if (!this.game.paused) this.week(n + 1); }, "learn-action sight-nav secondary-button");
    nextWeek.disabled = n === WORD_PLAY_WEEKS.length; nextWeek.classList.toggle("is-hidden", n === WORD_PLAY_WEEKS.length);
    top.append(back, title, prev, nextWeek);
    this.box.append(top);

    const panel = (kind, heading, hint, items) => {
      const p = el("section", `sight-panel wp-panel wp-panel--${kind}`);
      const status = el("p", "sight-status"); status.setAttribute("aria-live", "polite");
      const cards = el("div", "wp-cards");
      for (const item of items) cards.append(this.card(kind, item, status));
      p.append(el("h3", "", heading), el("p", "sight-hint", hint), cards, status);
      return p;
    };
    const opp = panel("opposites", "Opposites", "Words that mean the opposite. Tap a pair to hear it.", w.opposites);
    const sim = panel("similar", "Similar words", "Two words that mean nearly the same. Tap to hear them.", [w.similar]);
    const two = panel("meanings", "Two meanings", "One word, two meanings. Tap to hear both.", [w.twoMeaning]);
    const verb = panel("verbs", "Doing word", "What we do today, and what we did yesterday. Tap to hear it.", [w.verb]);

    // Find the word: hear a word from this week and tap it.
    const find = el("section", "sight-panel sight-panel--words wp-panel--find");
    const findStatus = el("p", "sight-status"); findStatus.setAttribute("aria-live", "polite");
    const check = button("Find the word", () => { if (!this.game.paused) this.findGame(w, find, findStatus); }, "learn-action sight-action primary-button");
    check.dataset.wpFind = "";
    find.append(el("h3", "", "Find the word"), el("p", "sight-hint", "Listen, then tap the word you hear. All the words are from this week."), check, findStatus);

    const doneBox = el("label", "sight-done");
    const tick = el("input"); tick.type = "checkbox"; tick.checked = this.done.has(n); tick.dataset.wpDone = "";
    tick.onchange = () => { if (tick.checked) this.done.add(n); else this.done.delete(n); this.save(); };
    doneBox.append(tick, document.createTextNode(` The class knows week ${n}`));

    // Take-home sheet: this week's words to read, trace and write (scripts/create-word-play-sheets.py).
    const sheet = wordPlaySheetsPack?.weeks.find((x) => x.week === n);
    const take = sheet ? el("section", "sight-panel sight-panel--sheet") : null;
    if (take) {
      const link = el("a", "learn-action sight-action primary-button", "Print this week's sheet");
      link.href = sheet.path; link.target = "_blank"; link.rel = "noopener"; link.dataset.wpSheet = "";
      link.setAttribute("aria-label", `Print the week ${n} Word Play take-home sheet (PDF, A4, new tab)`);
      take.append(el("h3", "", "Take-home sheet"), el("p", "sight-hint", "Trace the opposites, draw both meanings and read the words to a grown-up."), link);
    }

    this.box.append(opp, sim, two, verb, find, ...(take ? [take] : []), doneBox);
    this.pageLife.cleanups.push(() => this.voice?.cancel());
    this.game.refreshBack?.();
  }
  // 8 turns: hear a word (or read it, with sound off) and tap it among six of this week's words.
  findGame(w, panel, status) {
    const words = weekWords(w);
    const turns = shuffle(words).slice(0, 8);
    let turn = 0, score = 0;
    const box = el("div", "sight-find");
    const prompt = el("p", "sight-find-prompt");
    const again = button("Hear it again", () => this.say(wordLine(turns[turn]), status), "learn-action sight-nav secondary-button");
    const choices = el("div", "sight-words sight-find-choices wp-find-choices");
    const close = button("Stop", () => { box.remove(); status.textContent = ""; }, "learn-action sight-nav secondary-button");
    box.append(prompt, again, choices, close);
    panel.querySelector(".sight-find")?.remove();
    panel.insertBefore(box, status);
    const show = () => {
      if (turn >= turns.length) {
        prompt.textContent = `Well read! ${score} of ${turns.length} found first time.`;
        again.hidden = true; choices.replaceChildren();
        close.textContent = "Close";
        return;
      }
      const target = turns[turn];
      const quiet = this.game.audio.muted;
      prompt.textContent = quiet ? `Find: ${target}` : `Find the word you hear (${turn + 1} of ${turns.length}).`;
      again.hidden = quiet;
      const pool = shuffle([target, ...shuffle(words.filter((x) => x !== target)).slice(0, 5)]);
      choices.replaceChildren();
      let missed = false;
      for (const word of pool) {
        const c = button(word, () => {
          if (this.game.paused) return;
          if (word === target) {
            if (!missed) score++;
            turn++;
            c.classList.add("is-right");
            choices.querySelectorAll("button").forEach((b) => (b.disabled = true));
            const t = setTimeout(() => { if (box.isConnected) show(); }, 550);
            this.pageLife.cleanups.push(() => clearTimeout(t));
          } else { missed = true; c.disabled = true; c.classList.add("is-wrong"); }
        }, "sight-word");
        choices.append(c);
      }
      if (!quiet) this.say(wordLine(target), status);
    };
    show();
  }
  // A full list with a search box. Rows are compact; a tap opens the big card in a centred popout.
  browse(kind) {
    const l = WORD_PLAY_LISTS.find((x) => x.id === kind);
    if (!l) return this.list();
    this.page = `list:${kind}`;
    this.fresh();
    const top = el("div", "sight-week-top");
    const back = button("Word Play", () => { if (!this.game.paused) this.back(); }, "learn-action sight-nav secondary-button");
    back.dataset.wpBack = "";
    top.append(back, el("h2", "sight-week-title", l.label));
    const search = el("input", "wp-search");
    search.type = "search"; search.placeholder = "Search"; search.setAttribute("aria-label", `Search ${l.label.toLowerCase()}`);
    search.autocomplete = "off"; search.spellcheck = false;
    const count = el("p", "wp-count"); count.setAttribute("aria-live", "polite");
    const rows = el("ul", `wp-rows wp-kind--${kind}`);
    const pop = el("dialog", "popout wp-pop");
    pop.setAttribute("aria-label", l.label);
    const popStatus = el("p", "sight-status"); popStatus.setAttribute("aria-live", "polite");
    const popCard = el("div", "wp-pop-card");
    const again = button("Hear it again", () => popCard.firstChild?.click(), "learn-action sight-nav secondary-button");
    const shut = button("Close", () => pop.close(), "popout__close button");
    const actions = el("div", "wp-pop-actions"); actions.append(again, shut);
    pop.append(popCard, popStatus, actions);
    pop.addEventListener("click", (e) => { if (e.target === pop) pop.close(); });
    pop.addEventListener("close", () => { this.voice?.cancel(); this.lastRow?.focus(); });
    const open = (item, row) => {
      if (this.game.paused) return;
      this.lastRow = row;
      popStatus.textContent = "";
      const c = this.card(kind, item, popStatus);
      popCard.replaceChildren(c);
      pop.showModal();
      shut.focus();
      c.click();
    };
    const all = l.items.map((item, i) => {
      const li = el("li");
      const r = el("button", "wp-row"); r.type = "button"; r.dataset.wpRow = String(i);
      r.innerHTML = kind === "meanings"
        ? `<b>${item.word}</b><span class="wp-row-note">${item.meanings[0]}</span>`
        : `<b>${item[0]}</b><span class="wp-join" aria-hidden="true">${l.join}</span><span>${item[1]}</span>`;
      r.setAttribute("aria-label", l.read(item));
      r.onclick = () => open(item, r);
      li.append(r);
      return { li, key: l.keys(item).join(" ").toLowerCase() };
    });
    rows.append(...all.map((x) => x.li));
    const filter = () => {
      const q = search.value.trim().toLowerCase();
      let shown = 0;
      for (const x of all) { const hit = !q || x.key.split(" ").some((k) => k.startsWith(q)) || (q.length > 2 && x.key.includes(q)); x.li.hidden = !hit; if (hit) shown++; }
      count.textContent = q ? `${shown} of ${all.length} found` : `${all.length} ${l.unit}`;
    };
    search.oninput = filter;
    filter();
    const bar = el("div", "wp-search-bar"); bar.append(search, count);
    this.box.append(top, bar, rows, pop);
    this.pageLife.cleanups.push(() => { this.voice?.cancel(); if (pop.open) pop.close(); });
    this.game.refreshBack?.();
  }
  setPaused(paused) { this.life.setPaused(paused); this.pageLife?.setPaused(paused); if (paused) this.voice?.pause?.(); else this.voice?.resume?.(); }
  destroy() { this.voice?.cancel(); this.pageLife?.destroy(); this.life.destroy(); }
}
