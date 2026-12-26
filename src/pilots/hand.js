// The pointing hand that shows a child the first move of a new game: it taps the things in turn, or drags along a line.
// Points are in the host's own pixels. With reduced motion it only stands at the first point for a while.
const HAND = '<svg viewBox="-34 -6 92 100" aria-hidden="true"><path d="M-9 4Q-9 -5 0 -5T9 4V38Q12 33 18 34T25 41Q29 37 34 39T40 47Q45 45 48 49T51 58V70Q50 90 28 92H12Q-2 92 -11 80L-28 57Q-31 50 -26 47T-15 49L-9 56Z" fill="#fff" stroke="#173c33" stroke-width="5" stroke-linejoin="round"/><path d="M9 38V54M25 42V56M40 48V58" fill="none" stroke="#173c33" stroke-width="4" stroke-linecap="round"/></svg>';

// track(tween) keeps a tween where the game can hold and stop it. Returns { stop }.
export function showHand(host, points, { gsap, track, reduced = false, drag = false, times = 2 }) {
  const el = document.createElement("span"), ring = document.createElement("i");
  el.className = "pl-hand";
  el.setAttribute("aria-hidden", "true");
  el.innerHTML = HAND;
  el.prepend(ring);
  host.append(el);
  const [first, ...more] = points, art = el.lastElementChild;
  gsap.set(el, { x: first.x, y: first.y });
  // Low on the screen the hand comes from above, so it never hangs over the edge and brings up a scroll bar.
  let box = host;
  while (box.parentElement && !/auto|scroll|hidden|clip/.test(getComputedStyle(box).overflowY)) box = box.parentElement;
  const room = Math.min(box.getBoundingClientRect().bottom, innerHeight) - host.getBoundingClientRect().top;
  const low = Math.max(...points.map((q) => q.y)) > room - 125;
  if (low) gsap.set(art, { rotation: 180 });
  gsap.set(ring, { xPercent: -50, yPercent: -50 });
  const stop = () => { t.kill(); el.remove(); };
  if (reduced) { const t0 = track(gsap.delayedCall(6, () => el.remove())); return { stop: () => { t0.kill(); el.remove(); } }; }
  gsap.set(ring, { scale: 0.3, autoAlpha: 0 });
  const t = gsap.timeline({ repeat: times - 1, repeatDelay: 0.5, onComplete: () => el.remove() });
  const press = () => { t.to(art, { scale: 0.86, duration: 0.18, ease: "power2.in" }).fromTo(ring, { scale: 0.3, autoAlpha: 0.9 }, { scale: 1, autoAlpha: 0, duration: 0.45 }, "<0.1"); };
  const lift = () => t.to(art, { scale: 1, duration: 0.2, ease: "power2.out" }, ">-0.15");
  t.set(el, { x: first.x, y: first.y }).fromTo(art, { autoAlpha: 0, y: low ? -26 : 26, scale: 1 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: "power2.out" });
  press();
  if (drag) {
    // A rub goes back and forth in straight lines; any other way is one smooth curve.
    const rub = more.length === 1 || more.some((p, i) => i && Math.hypot(p.x - points[i - 1].x, p.y - points[i - 1].y) < 2);
    if (rub) for (const p of more) t.to(el, { ...p, duration: more.length === 1 ? 1.1 : 0.55, ease: "sine.inOut" });
    else t.to(el, { motionPath: { path: points.map(({ x, y }) => ({ x, y })), curviness: 1 }, duration: 0.5 + 0.45 * more.length, ease: "sine.inOut" });
    lift();
  } else {
    lift();
    for (const p of more) { t.to(el, { ...p, duration: 0.6, ease: "sine.inOut" }, "+=0.15"); press(); lift(); }
  }
  t.to(art, { autoAlpha: 0, duration: 0.3 }, "+=0.4");
  track(t);
  return { stop };
}
