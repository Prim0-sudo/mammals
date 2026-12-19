// Colour by pixel (owner list 4 Dec 2026), the Pixels tab of Draw, Trace & Colour. A picture drawn in big
// squares; each square shows the number of its colour. The child picks a numbered colour from the key,
// then taps or drags over the squares. A square takes only its own colour (a wrong one gives a small
// wobble), so the picture always comes out right. When every square is done the numbers go, the picture
// gives a little bounce and confetti, and the word is said if it has a recording.
// Easy / Medium / Hard (owner, 19 Dec 2026): harder pictures have bigger grids and more colours. The grid
// always fits the screen without scrolling: the stage is a size container and a square is the most that fits.
// On a wide screen the key stands to the left of the picture, so tall and wide grids keep big squares.
// Helper (owner, 19 Dec 2026): on by default, the squares of the chosen colour glow; switched off they don't,
// which makes finding them harder. The choice lasts for the browser session.
// Child-view contract: setPaused(paused) and destroy() with listener and tween cleanup.
import { pixelKey, pixelLevels } from '../topics/pixel-pictures.js';
import { downloadBlob, fileSlug } from './draw-trace-store.js';

const HELPER_KEY = 'pixelHelper';
const helperOn = () => { try { return sessionStorage.getItem(HELPER_KEY) !== 'off'; } catch { return true; } };
const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');

// A small finished picture for the list.
export function pixelThumb(picture) {
  const colours = Object.fromEntries(pixelKey(picture).map(([letter, colour]) => [letter, colour]));
  const w = picture.rows[0].length, h = picture.rows.length;
  const cells = picture.rows.flatMap((row, y) => [...row].map((ch, x) => ch === '.' ? '' : `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${colours[ch]}"/>`)).join('');
  return `<svg viewBox="-1 -1 ${w + 2} ${h + 2}" aria-hidden="true" shape-rendering="crispEdges"><g stroke="#00000014" stroke-width=".04">${cells}</g></svg>`;
}

export class PixelBoard {
  constructor(game, picture, onDone) {
    this.game = game; this.root = game.els.content; this.picture = picture; this.onDone = onDone;
    this.key = pixelKey(picture);
    this.number = Object.fromEntries(this.key.map(([letter, , , n]) => [letter, n]));
    this.chosen = this.key[0][0]; this.painting = false; this.tweens = []; this.helper = helperOn();
    this.reduced = matchMedia('(prefers-reduced-motion: reduce)');
    game.els.title.hidden = false; game.els.title.textContent = picture.name; game.els.round.textContent = `Pixels · ${pixelLevels.find(level => level.id === picture.level)?.label || ''}`.replace(/ · $/, '');
    const w = picture.rows[0].length;
    this.root.innerHTML = `<div class="pixel-play${this.key.length > 6 ? ' pixel-play--many' : ''}">
      <div class="pixel-key" role="group" aria-label="Colours">${this.key.map(([letter, colour, name, n]) => `<button type="button" class="pixel-key__colour${colour === '#ffffff' ? ' is-white' : ''}" data-pixel-colour="${letter}" style="--swatch:${colour}" aria-pressed="false" aria-label="${n}: ${escape(name)}"><span class="pixel-key__num">${n}</span><span class="pixel-key__name">${escape(name)}</span></button>`).join('')}</div>
      <div class="pixel-bar"><p class="pixel-status" data-pixel-status aria-live="polite"></p><button type="button" class="learn-action pixel-helper" data-pixel-act="helper" aria-label="Helper" aria-pressed="${this.helper}">Helper <span data-pixel-helper-state>${this.helper ? 'on' : 'off'}</span></button></div>
      <div class="pixel-stage"><div class="pixel-grid${this.helper ? '' : ' is-unhelped'}" data-pixel-grid style="--cols:${w};--rows:${picture.rows.length}" role="img" aria-label="${escape(picture.name)} to colour by number">${picture.rows.map((row, y) => [...row].map((ch, x) => ch === '.' ? '<span class="pixel-cell is-blank"></span>' : `<span class="pixel-cell" data-pixel-cell="${ch}" data-x="${x}" data-y="${y}" style="--swatch:${picture.key[ch][0]}">${this.number[ch]}</span>`).join('')).join('')}</div></div>
      <div class="trace-dock pixel-dock"><button type="button" class="learn-action" data-pixel-act="again">Start again</button><button type="button" class="learn-action" data-pixel-act="save" data-ui-icon="download">Save picture</button><button type="button" class="primary-button" data-pixel-act="next">More pictures</button></div>
    </div>`;
    this.grid = this.root.querySelector('[data-pixel-grid]'); this.status = this.root.querySelector('[data-pixel-status]');
    this.cells = [...this.grid.querySelectorAll('[data-pixel-cell]')];
    this.onClick = event => {
      if (game.paused) return;
      const pick = event.target.closest('[data-pixel-colour]');
      if (pick) { this.choose(pick.dataset.pixelColour); return; }
      const act = event.target.closest('[data-pixel-act]')?.dataset.pixelAct;
      if (act === 'helper') this.setHelper(!this.helper);
      else if (act === 'again') this.reset();
      else if (act === 'save') this.save();
      else if (act === 'next') this.onDone();
    };
    // Tap or drag: every square under the finger takes the chosen colour if it is that square's colour.
    this.onDown = event => {
      if (game.paused || (event.pointerType === 'mouse' && event.button !== 0)) return;
      event.preventDefault(); this.painting = true; this.touched = new Set();
      try { this.grid.setPointerCapture(event.pointerId); } catch {}
      this.paintAt(event.clientX, event.clientY);
    };
    this.onMove = event => { if (this.painting) this.paintAt(event.clientX, event.clientY); };
    this.onUp = () => { this.painting = false; };
    this.root.addEventListener('click', this.onClick);
    this.grid.addEventListener('pointerdown', this.onDown);
    this.grid.addEventListener('pointermove', this.onMove);
    this.grid.addEventListener('pointerup', this.onUp); this.grid.addEventListener('pointercancel', this.onUp);
    this.choose(this.chosen); this.count();
  }
  setHelper(on) {
    this.helper = on;
    try { sessionStorage.setItem(HELPER_KEY, on ? 'on' : 'off'); } catch {}
    this.grid.classList.toggle('is-unhelped', !on);
    const button = this.root.querySelector('[data-pixel-act="helper"]');
    button.setAttribute('aria-pressed', String(on)); button.querySelector('[data-pixel-helper-state]').textContent = on ? 'on' : 'off';
  }
  choose(letter) {
    this.chosen = letter;
    this.root.querySelectorAll('[data-pixel-colour]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.pixelColour === letter)));
    this.grid.dataset.chosen = letter;
    this.cells.forEach(c => c.classList.toggle('is-match', c.dataset.pixelCell === letter && !c.classList.contains('is-done')));
  }
  paintAt(x, y) {
    const cell = document.elementFromPoint(x, y)?.closest?.('[data-pixel-cell]');
    if (!cell || !this.grid.contains(cell) || cell.classList.contains('is-done') || this.touched.has(cell)) return;
    this.touched.add(cell);
    if (cell.dataset.pixelCell === this.chosen) {
      cell.classList.remove('is-match'); cell.classList.add('is-done'); this.count();
    } else {
      cell.classList.remove('is-wrong'); void cell.offsetWidth; cell.classList.add('is-wrong');
    }
  }
  count() {
    const left = this.cells.filter(c => !c.classList.contains('is-done')).length;
    const leftChosen = this.cells.filter(c => c.dataset.pixelCell === this.chosen && !c.classList.contains('is-done')).length;
    if (!left) { this.finish(); return; }
    const n = this.number[this.chosen];
    this.status.textContent = leftChosen ? `Colour every square with ${n}.` : `All the ${n}s are done. Pick another colour.`;
    this.root.querySelectorAll('[data-pixel-colour]').forEach(b => b.classList.toggle('is-finished', !this.cells.some(c => c.dataset.pixelCell === b.dataset.pixelColour && !c.classList.contains('is-done'))));
  }
  finish() {
    if (this.done) return;
    this.done = true; this.grid.classList.add('is-finished');
    this.status.textContent = `You made a ${this.picture.name.toLowerCase()}!`;
    this.root.querySelectorAll('[data-pixel-colour]').forEach(b => b.classList.add('is-finished'));
    this.game.effects?.confetti?.(60);
    const gsap = window.gsap;
    if (gsap && !this.reduced.matches) this.tweens.push(gsap.fromTo(this.grid, { scale: .94 }, { scale: 1, duration: .6, ease: 'elastic.out(1, .45)', clearProps: 'scale' }));
    const say = this.picture.say;
    if (say) this.game.audio.hasRecording(say).then(ready => { if (ready && this.done && !this.gone && !this.game.paused) this.game.audio.speak(say); });
  }
  // Save picture, like Colour's: a PNG of the picture as it is now. Coloured squares in their colour,
  // squares still to do as outlined numbers, on white.
  save() {
    const rows = this.picture.rows, cols = rows[0].length, size = 40, pad = size;
    const out = document.createElement('canvas'); out.width = cols * size + pad * 2; out.height = rows.length * size + pad * 2;
    const c = out.getContext('2d'); c.fillStyle = '#fff'; c.fillRect(0, 0, out.width, out.height);
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `${size * .45}px system-ui, sans-serif`;
    for (const cell of this.cells) {
      const x = pad + +cell.dataset.x * size, y = pad + +cell.dataset.y * size, letter = cell.dataset.pixelCell;
      if (cell.classList.contains('is-done')) { c.fillStyle = this.picture.key[letter][0]; c.fillRect(x, y, size, size); }
      else { c.fillStyle = '#6f6f69'; c.fillText(String(this.number[letter]), x + size / 2, y + size / 2 + 1); }
      c.strokeStyle = '#00000024'; c.lineWidth = 1; c.strokeRect(x + .5, y + .5, size - 1, size - 1);
    }
    out.toBlob(blob => { if (blob && !this.gone) { downloadBlob(blob, `${fileSlug(this.picture.name, 'pixels')}-pixels.png`); this.status.textContent = 'Picture saved.'; } }, 'image/png');
  }
  reset() {
    this.done = false; this.grid.classList.remove('is-finished');
    this.cells.forEach(c => c.classList.remove('is-done', 'is-wrong'));
    this.choose(this.key[0][0]); this.count();
  }
  setPaused(paused) { if (paused) this.painting = false; }
  destroy() {
    this.gone = true; this.painting = false;
    this.tweens.forEach(t => t.kill()); this.tweens = [];
    this.root.removeEventListener('click', this.onClick);
    this.grid.removeEventListener('pointerdown', this.onDown); this.grid.removeEventListener('pointermove', this.onMove);
    this.grid.removeEventListener('pointerup', this.onUp); this.grid.removeEventListener('pointercancel', this.onUp);
  }
}
