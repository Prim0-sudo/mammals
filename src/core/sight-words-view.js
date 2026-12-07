// Weekly sight words (owner, 2 December 2026; 36 weeks since 7 Dec): the class plan of 4 to 15 sight
// words and 1 word family a week, for 36 weeks, with a reader book for each week. The week list shows every week with a tick
// once the teacher marks it done (kept on this device). A week page has three parts:
//   1. Sight words: four big word cards (tap to hear) and a Find the word check.
//   2. Word family: the four family words, start and family ending in two colours, with pictures.
//   3. This week's book: our own reader series, coming from StoryLoom; until then a placeholder
//      that says which words the book may use.
// Words play from the af_heart narration bank. A word with no recording yet says "Read it together".
import { el, button } from "./foundation-dom.js";
import { playVoice } from "./shared-voice-player.js";
import { phonicsLife } from "./phonics-life.js";
import { SIGHT_WEEKS, wordsUpTo, splitFamilyWord, sightSentence } from "../topics/sight-words.js";
import { familyPictures } from "../topics/sight-word-pictures.js";
import { sightSheetsPack } from "../topics/sight-sheets.js";

const shuffle = (list) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};

export class SightWordsView {
  constructor(game, root) {
    this.game = game; this.root = root;
    this.life = phonicsLife(game);
    const prefs = game.progress.data.prefs;
    this.done = new Set(Array.isArray(prefs.sightDone) ? prefs.sightDone : []);
    this.box = el("div", "sight-root");
    root.append(this.box);
    if (game.state.sightWeek) this.week(game.state.sightWeek); else this.list();
  }
  save() {
    this.game.progress.data.prefs.sightDone = [...this.done].sort((a, b) => a - b);
    this.game.progress.write();
  }
  fresh() { this.pageLife?.destroy(); this.pageLife = phonicsLife(this.game); this.box.replaceChildren(); }
  // Say one word. With sound off, or no recording yet, the class reads it together.
  // The tapped card glows while its word is spoken (polish, owner list 4 Dec 2026).
  say(word, status, card) {
    if (this.game.paused) return;
    this.voice?.cancel();
    this.box.querySelectorAll(".is-speaking").forEach((c) => c.classList.remove("is-speaking"));
    if (this.game.audio.muted) { if (status) status.textContent = `Sound is off. Read "${word}" together.`; return; }
    if (status) status.textContent = "";
    card?.classList.add("is-speaking");
    const off = () => card?.classList.remove("is-speaking");
    this.voice = playVoice(sightSentence(word), { onEnded: off, onCancelled: off, onError: () => { off(); if (status) status.textContent = `Read "${word}" together.`; } });
  }
  list() {
    this.game.state.sightWeek = null;
    this.fresh();
    const next = SIGHT_WEEKS.find((w) => !this.done.has(w.week))?.week;
    this.box.append(el("p", "sight-intro", "Each week: new sight words, 1 word family and a reading book. Tick a week when the class knows it."));
    const grid = el("div", "sight-weeks");
    for (const w of SIGHT_WEEKS) {
      const b = el("button", "sight-week-tile");
      b.type = "button";
      b.dataset.sightWeek = String(w.week);
      if (this.done.has(w.week)) b.classList.add("is-done");
      if (w.week === next) b.classList.add("is-next");
      b.setAttribute("aria-label", `Week ${w.week}: ${w.words.join(", ")}; word family ${w.family}${this.done.has(w.week) ? "; done" : ""}`);
      // Look C tile (owner, 7 Dec 2026): the family's first picture framed, the family and word count on it,
      // the week's words under it and a green "Week n" band, like every other card in the app.
      const pic = familyPictures[w.familyWords[0].toLowerCase()];
      const badge = this.done.has(w.week) ? '<span class="sight-week-tick" aria-hidden="true">✓</span>' : w.week === next ? '<span class="sight-week-next">Up next</span>' : "";
      b.innerHTML = `<span class="wk-art">${pic ? `<img src="${pic}" alt="" loading="lazy">` : ""}<span class="wk-fam">-${w.family}</span><span class="wk-count" title="new words">${w.words.length}</span></span><span class="wk-words">${w.words.join(" · ")}</span><strong class="wk-band">Week ${w.week}</strong>${badge}`;
      b.onclick = () => { if (!this.game.paused) this.week(w.week); };
      grid.append(b);
    }
    this.box.append(grid);
    this.box.querySelector(".is-next, .sight-week-tile")?.scrollIntoView?.({ block: "nearest" });
  }
  week(n) {
    const w = SIGHT_WEEKS.find((x) => x.week === n);
    if (!w) return this.list();
    this.game.state.sightWeek = n;
    this.fresh();
    const top = el("div", "sight-week-top");
    const back = button("All weeks", () => { if (!this.game.paused) this.list(); }, "learn-action sight-nav secondary-button");
    back.dataset.sightBack = "";
    const title = el("h2", "sight-week-title", `Week ${n}`);
    // No greyed "‹ Week" on week 1 (or "Week ›" on the last): the button keeps its place but is hidden.
    const prev = button(`‹ Week ${n - 1}`, () => { if (!this.game.paused) this.week(n - 1); }, "learn-action sight-nav secondary-button");
    prev.disabled = n === 1; prev.classList.toggle("is-hidden", n === 1);
    const nextWeek = button(`Week ${n + 1} ›`, () => { if (!this.game.paused) this.week(n + 1); }, "learn-action sight-nav secondary-button");
    nextWeek.disabled = n === SIGHT_WEEKS.length; nextWeek.classList.toggle("is-hidden", n === SIGHT_WEEKS.length);
    top.append(back, title, prev, nextWeek);
    this.box.append(top);

    // 1. Sight words
    const words = el("section", "sight-panel sight-panel--words");
    words.append(el("h3", "", "Sight words"), el("p", "sight-hint", "Tap a word to hear it. These words are learnt by sight."));
    const status = el("p", "sight-status"); status.setAttribute("aria-live", "polite");
    const cards = el("div", "sight-words");
    for (const word of w.words) {
      const c = button(word, () => this.say(word, status, c), "sight-word");
      c.dataset.sightWord = word;
      cards.append(c);
    }
    const check = button("Find the word", () => { if (!this.game.paused) this.findGame(w, words, status); }, "learn-action sight-action primary-button");
    check.dataset.sightFind = "";
    words.append(cards, check, status);

    // 2. Word family
    const fam = el("section", "sight-panel sight-panel--family");
    fam.append(el("h3", "", `Word family: -${w.family}`), el("p", "sight-hint", "Same ending, new start. Tap a word to hear it."));
    const famStatus = el("p", "sight-status"); famStatus.setAttribute("aria-live", "polite");
    const famGrid = el("div", "sight-family");
    for (const word of w.familyWords) {
      const { start, end } = splitFamilyWord(word, w.family);
      const c = el("button", "sight-family-word"); c.type = "button";
      c.dataset.familyWord = word;
      const pic = familyPictures[word.toLowerCase()];
      c.innerHTML = `${pic ? `<img src="${pic}" alt="" draggable="false">` : ""}<span class="sight-family-text"><b>${start}</b><span>${end}</span></span>`;
      if (!pic) c.classList.add("no-picture");
      c.setAttribute("aria-label", word);
      c.onclick = () => this.say(word, famStatus, c);
      famGrid.append(c);
    }
    fam.append(famGrid, famStatus);

    // 3. This week's book
    const book = el("section", "sight-panel sight-panel--book");
    const so = wordsUpTo(n);
    book.append(el("h3", "", `Book ${n}`),
      el("p", "sight-book-soon", "This week's reading book is coming soon: our own picture-book series, one book a week."),
      el("p", "sight-hint", `It will use only words the class has met: ${so.sight.length} sight words and ${so.families.length} family words so far.`));

    // Done for the week
    const doneBox = el("label", "sight-done");
    const tick = el("input"); tick.type = "checkbox"; tick.checked = this.done.has(n); tick.dataset.sightDone = "";
    tick.onchange = () => { if (tick.checked) this.done.add(n); else this.done.delete(n); this.save(); };
    doneBox.append(tick, document.createTextNode(` The class knows week ${n}`));

    // Take-home sheet (6 Dec 2026): this week's words to read, trace and write, made by scripts/create-sight-sheets.py.
    const sheet = sightSheetsPack?.weeks.find((x) => x.week === n);
    const take = sheet ? el("section", "sight-panel sight-panel--sheet") : null;
    if (take) {
      const link = el("a", "learn-action sight-action primary-button", `Print the full sheets (${sheet.pages} pages)`);
      link.href = sheet.path; link.target = "_blank"; link.rel = "noopener"; link.dataset.sightSheet = "";
      link.setAttribute("aria-label", `Print the week ${n} take-home sheets, ${sheet.pages} pages (PDF, A4, new tab)`);
      const one = el("a", "learn-action sight-action", "Print one page");
      one.href = sheet.compactPath; one.target = "_blank"; one.rel = "noopener"; one.dataset.sightSheetCompact = "";
      one.setAttribute("aria-label", `Print the week ${n} take-home words on one page (PDF, A4, new tab)`);
      take.append(el("h3", "", "Take-home sheets"), el("p", "sight-hint", "Full sheets: big letters, a page for the word family and a sentence to write. One page: every word in smaller print. Pick one for each child."), link, one);
    }

    this.box.append(words, fam, ...(take ? [take] : []), book, doneBox);
    this.pageLife.cleanups.push(() => this.voice?.cancel());
  }
  // Find the word: 8 turns. Hear a word (or read it, with sound off) and tap it among this week's
  // words and two from earlier weeks.
  findGame(w, panel, status) {
    const earlier = SIGHT_WEEKS.filter((x) => x.week < w.week).flatMap((x) => x.words);
    const turns = shuffle([...w.words, ...w.words]);
    let turn = 0, score = 0;
    const box = el("div", "sight-find");
    const prompt = el("p", "sight-find-prompt");
    const again = button("Hear it again", () => this.say(turns[turn], status), "learn-action sight-nav secondary-button");
    const choices = el("div", "sight-words sight-find-choices");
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
      const pool = shuffle([...new Set([...w.words, ...shuffle(earlier).slice(0, 2)])]);
      choices.replaceChildren();
      let missed = false;
      for (const word of pool) {
        const c = button(word, () => {
          if (this.game.paused) return;
          if (word === target) {
            // A short green "yes" before the next word.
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
      if (!quiet) this.say(target, status);
    };
    show();
  }
  setPaused(paused) { this.life.setPaused(paused); this.pageLife?.setPaused(paused); if (paused) this.voice?.pause?.(); else this.voice?.resume?.(); }
  destroy() { this.voice?.cancel(); this.pageLife?.destroy(); this.life.destroy(); }
}
