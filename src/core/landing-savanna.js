// Savanna waterhole landing (29 November 2026, owner's pick: idea 1, high three-quarter view).
// The animals are cut-out sprites on their own plane between the ground and the tree crowns.
// - The elephant, her calf, the giraffe and the hippo stay in place and swap painted poses.
// - The zebras and the warthog walk the dusty track along a MotionPathPlugin curve.
// - Two whole trees (trunk and crown in one picture) stand among them, sorted by depth like the animals.
// Every spot is measured in ground-layer pixels (LANDING_SAVANNA) and fitted the way
// background-size: cover fits the layer picture. Under reduced motion the animals stand still in
// their first pose. The game holds them (setHeld) while the tab is hidden or a popout is open.
import { LANDING_SAVANNA } from "../topics/painted-art.js";

export function mountLandingSavanna(scene, { gsap = window.gsap, spec = LANDING_SAVANNA, reduced = false } = {}) {
  const MP = window.MotionPathPlugin;
  if (!scene || !gsap || !MP) return null;
  gsap.registerPlugin(MP);
  const root = scene.root;
  const front = root.querySelector(`[data-layer="${spec.front}"]`);
  const plane = document.createElement("div");
  plane.className = "landing-savanna";
  root.insertBefore(plane, front);
  const letGo = scene.attach(plane, spec.depth);

  const sprite = (a) => {
    const el = document.createElement("div");
    el.className = `landing-animal landing-animal--${a.name}`;
    const imgs = a.frames.map((src, i) => {
      const img = document.createElement("img");
      img.src = src;
      img.alt = "";
      img.draggable = false;
      img.style.opacity = i === 0 ? "1" : "0";
      el.append(img);
      return img;
    });
    plane.append(el);
    return { ...a, el, imgs, shown: 0 };
  };
  const idlers = spec.idlers.map(sprite);
  const trees = (spec.trees || []).map((t) => sprite({ ...t, frames: [t.src] }));
  const walkers = spec.walkers.map(sprite);
  // A ripple ring under the hippo spreads and fades on the water.
  const ripples = spec.idlers.filter((a) => a.ripple).map((a) => {
    const el = document.createElement("div");
    el.className = "landing-ripple";
    plane.insertBefore(el, plane.firstChild);
    return { a, el };
  });

  // The track, in layer pixels. Positions along it come from MotionPathPlugin, so a resize only
  // changes the scale, never the walk.
  const track = MP.arrayToRawPath(spec.track.map(([x, y]) => ({ x, y })), { curviness: 1.2 });
  MP.cacheRawPathMeasurements(track);

  let fit = { s: 1, ox: 0, oy: 0 };
  const place = (a, x, y, flip = false) => {
    // Nearer the bottom of the map means nearer the camera, so a touch bigger.
    const depthScale = 0.88 + 0.12 * (y / spec.height);
    const w = a.width * fit.s * depthScale, h = w * a.aspect;
    // Set each property on its own: cssText would wipe the transforms GSAP keeps inline.
    Object.assign(a.el.style, { left: `${fit.ox + x * fit.s - w / 2}px`, top: `${fit.oy + y * fit.s - h}px`, width: `${w}px`, height: `${h}px`, zIndex: String(Math.round(y)) });
    // Lower on the map draws in front (zIndex above), so a passing warthog walks in front of a zebra.
    a.el.classList.toggle("is-flipped", flip);
  };
  const layout = () => {
    const pw = plane.offsetWidth, ph = plane.offsetHeight;
    if (!pw || !ph) return;
    const ref = front || root.querySelector(".layered-scene__plane");
    const pos = ref ? getComputedStyle(ref).backgroundPosition.split(" ").map((v) => (v.endsWith("%") ? parseFloat(v) / 100 : 0.5)) : [0.5, 0.5];
    const s = Math.max(pw / spec.width, ph / spec.height);
    fit = { s, ox: (pw - spec.width * s) * pos[0], oy: (ph - spec.height * s) * (pos[1] ?? 0.5) };
    for (const a of [...idlers, ...trees]) place(a, a.x, a.y);
    for (const { a, el } of ripples) {
      const w = a.width * fit.s * 1.3;
      Object.assign(el.style, { left: `${fit.ox + a.x * fit.s - w / 2}px`, top: `${fit.oy + a.y * fit.s - w * 0.14}px`, width: `${w}px`, height: `${w * 0.28}px` });
    }
    for (const w of walkers) walk(w, w.progress ?? (reduced ? w.still : 0));
  };
  const walk = (a, p) => {
    a.progress = p;
    const at = MP.getPositionOnPath(track, Math.min(Math.max(p, 0), 1), true);
    // The sprites face down-left; heading right (on the track's wiggles) mirrors them.
    const heading = ((at.angle % 360) + 360) % 360;
    place(a, at.x, at.y, heading < 80 || heading > 280);
  };
  layout();
  const resize = new ResizeObserver(layout);
  resize.observe(root);

  // Poses have no in-between frames: fade the next one in on top, then drop the last one.
  const show = (a, to, d = 0.25) => {
    const from = a.shown;
    if (from === to) return gsap.timeline();
    a.shown = to;
    return gsap.timeline()
      .set(a.imgs[to], { zIndex: 2, opacity: 0 }).set(a.imgs[from], { zIndex: 1 })
      .to(a.imgs[to], { opacity: 1, duration: d, ease: "sine.inOut" })
      .set(a.imgs[from], { opacity: 0, zIndex: 0 });
  };
  const live = [];
  let held = false;
  if (!reduced) {
    for (const a of idlers) {
      // Each idler plays its own pose loop: [pose index, seconds held].
      const tl = gsap.timeline({ repeat: -1, delay: a.delay || 0 });
      for (const [pose, hold] of a.loop) {
        tl.add(show(a, pose, a.fade ?? 0.3));
        tl.to({}, { duration: hold });
      }
      tl.add(show(a, 0, a.fade ?? 0.3));
      live.push(tl);
      // A slow breath, or a bob for the hippo.
      live.push(a.ripple
        ? gsap.to(a.el, { y: "-3%", duration: 1.8, ease: "sine.inOut", yoyo: true, repeat: -1 })
        : gsap.to(a.el, { scaleY: 1.012, transformOrigin: "50% 100%", duration: 1.6, ease: "sine.inOut", yoyo: true, repeat: -1, delay: Math.random() }));
    }
    for (const { el } of ripples) {
      live.push(gsap.fromTo(el, { scale: 0.55, opacity: 0.55 }, { scale: 1.15, opacity: 0, duration: 2.6, ease: "sine.out", repeat: -1, repeatDelay: 0.6 }));
    }
    // Walkers loop the track: cycle the walk frames while moving, rest a little off screen between laps.
    for (const a of walkers) {
      const frames = gsap.timeline({ repeat: -1 });
      a.imgs.forEach((_, i) => frames.add(show(a, (i + 1) % a.imgs.length, 0.03), i * a.step));
      // Wait off screen, then one lap, a fixed rest (the group keeps its order) and the next lap.
      const lap = (delay) => {
        a.run = gsap.timeline({ delay, onComplete: () => lap(0) })
          .fromTo(a, { progress: 0 }, { progress: 1, duration: a.duration, ease: "none", onUpdate: () => walk(a, a.progress) })
          .to({}, { duration: a.rest });
        if (held) a.run.pause();
      };
      lap(a.delay || 0);
      live.push(frames);
    }
  }
  const hold = (value) => {
    held = value;
    for (const t of [...live, ...walkers.map((a) => a.run).filter(Boolean)]) value ? t.pause() : t.resume();
  };

  return {
    idlers,
    walkers,
    setHeld: hold,
    destroy() {
      resize.disconnect();
      for (const t of [...live, ...walkers.map((a) => a.run).filter(Boolean)]) t.kill();
      for (const a of [...idlers, ...walkers]) gsap.killTweensOf([a, a.el, ...a.imgs]);
      for (const { el } of ripples) gsap.killTweensOf(el);
      letGo();
      plane.remove();
    },
  };
}
