// One colour button that opens a centred popout of swatches (owner, 13 November 2026), so a long
// palette does not take room from the board. Used by Colouring and by Draw & Trace's "Draw my own".
// The button shows the chosen colour and its name; a tap on a swatch picks it and closes the popout.
// Colour wheel (owner list 4 Dec 2026): the bright colours sit round a ring in rainbow order, with the
// chosen colour big in the middle; browns, greys, black and the rubber sit in a row under it.
// The swatches fan out from the middle with GSAP when it opens (none with reduced motion).
const RUBBER = '#ffffff';

function hsl(hex) {
  const n = parseInt(hex.slice(1), 16), r = (n >> 16) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
  if (!d) return { h: 0, s: 0, l };
  const s = d / (1 - Math.abs(2 * l - 1));
  const h = max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return { h: h * 60, s, l };
}
// Browns, peach, greys, black and white are not on the rainbow, so they go in the row below.
const offWheel = c => { const { h, s, l } = hsl(c); return c === RUBBER || s < 0.35 || (h >= 12 && h <= 45 && (s < 0.7 || l > 0.75)); };
export function splitWheel(colours) {
  const ring = colours.filter(([c]) => !offWheel(c)).sort((a, b) => ((hsl(a[0]).h + 8) % 360) - ((hsl(b[0]).h + 8) % 360));
  return { ring, row: colours.filter(([c]) => offWheel(c)) };
}

const swatch = ([c, n], style = '') => `<button type="button" class="colour-swatch${c === RUBBER ? ' colour-swatch--rubber' : ''}" data-colour-pick="${c}" style="--swatch:${c};${style}" aria-label="${n}" aria-pressed="false"></button>`;

export function colourPickerHtml(colours) {
  const { ring, row } = splitWheel(colours);
  return `<button type="button" class="colour-pick" data-colour-open aria-haspopup="dialog"><span class="colour-pick__dot" data-colour-dot></span><span class="colour-pick__name" data-colour-name></span></button>
    <dialog class="colour-pop" aria-labelledby="colourPopTitle">
      <h2 id="colourPopTitle" class="colour-pop__title">Pick a colour</h2>
      <div class="colour-wheel" role="group" aria-label="Colour wheel" style="--count:${ring.length}">
        <span class="colour-wheel__hub" aria-hidden="true"><span class="colour-wheel__now" data-colour-now></span><span class="colour-wheel__name" data-colour-now-name></span></span>
        ${ring.map((entry, i) => swatch(entry, `--i:${i}`)).join('')}
      </div>
      ${row.length ? `<div class="colour-pop__grid colour-wheel__row" role="group" aria-label="Browns, greys and rubber">${row.map(entry => swatch(entry)).join('')}</div>` : ''}
    </dialog>`;
}

export class ColourPicker {
  // root holds the markup above; onPick(colour) runs after a swatch is tapped; blocked() stops it while paused.
  constructor(root, colours, onPick, blocked = () => false) {
    this.names = new Map(colours);
    this.open = root.querySelector('[data-colour-open]'); this.dot = root.querySelector('[data-colour-dot]');
    this.name = root.querySelector('[data-colour-name]'); this.dialog = root.querySelector('.colour-pop');
    this.now = this.dialog.querySelector('[data-colour-now]'); this.nowName = this.dialog.querySelector('[data-colour-now-name]');
    this.swatches = [...this.dialog.querySelectorAll('[data-colour-pick]')];
    this.reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    this.onOpen = () => {
      if (blocked()) return;
      this.dialog.showModal();
      (this.swatches.find(s => s.getAttribute('aria-pressed') === 'true') || this.swatches[0])?.focus();
      this.fan();
    };
    this.onDialog = event => {
      if (event.target === this.dialog) { this.close(); return; }   // a tap on the dimmed backdrop
      const swatch = event.target.closest('[data-colour-pick]');
      if (!swatch || blocked()) return;
      event.stopPropagation(); this.close(); onPick(swatch.dataset.colourPick);
    };
    // Escape closes the popout only; it must not also act as the game's Back key.
    this.onKey = event => { if (event.key === 'Escape') event.stopPropagation(); };
    this.open.addEventListener('click', this.onOpen);
    this.dialog.addEventListener('click', this.onDialog); this.dialog.addEventListener('keydown', this.onKey);
  }
  // The ring's swatches fly out from the hub to their places round the wheel.
  fan() {
    const gsap = window.gsap;
    this.tween?.kill(); this.tween = null;
    const ring = this.swatches.filter(s => s.style.getPropertyValue('--i') !== '');
    if (!gsap || this.reduced?.matches || !ring.length) return;
    this.tween = gsap.from(ring, { '--reach': 0, opacity: 0, duration: .42, ease: 'back.out(1.6)', stagger: .025, clearProps: '--reach,opacity' });
  }
  show(colour) {
    for (const swatch of this.swatches) swatch.setAttribute('aria-pressed', String(swatch.dataset.colourPick === colour));
    const name = this.names.get(colour) || '';
    this.dot.style.setProperty('--swatch', colour); this.dot.classList.toggle('colour-pick__dot--rubber', colour === RUBBER);
    this.now?.style.setProperty('--swatch', colour); this.now?.classList.toggle('colour-pick__dot--rubber', colour === RUBBER);
    if (this.nowName) this.nowName.textContent = name;
    this.name.textContent = name; this.open.setAttribute('aria-label', `Colour: ${name}. Change colour`);
  }
  close() { this.tween?.progress(1).kill(); this.tween = null; if (this.dialog.open) { this.dialog.close(); this.open.focus({ preventScroll: true }); } }
  destroy() {
    this.tween?.kill(); this.tween = null;
    if (this.dialog.open) this.dialog.close();
    this.open.removeEventListener('click', this.onOpen);
    this.dialog.removeEventListener('click', this.onDialog); this.dialog.removeEventListener('keydown', this.onKey);
  }
}
