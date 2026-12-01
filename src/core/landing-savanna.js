// Savanna safari landing (29 November 2026, owner's pick: idea 1, "safari stop").
// Small sprites on their own plane above the painted ground:
// - the elephant, her calf, two giraffes and the rhino stand in place and play their idle strips;
// - the jeep drives in first and stops twice for a photo (the open middle, then the giraffes), then drives off;
// - then three zebras walk the road right to left, and only once they have gone does the jeep drive through again;
// - the warthog trots its own path across the grass (a "rover", on its own loop).
// Smoothness rules (docs/landing-art/2026-11-29-scene-ideas/ANIMATION-PLAN.md):
// - each sprite is one strip, and frames switch with hard steps (no fades);
// - walkers and the jeep pick their frame from the distance travelled, so feet and wheels never slide;
// - everything moves with transforms only, and sizes are set only when the screen resizes.
// Every spot is in ground-layer pixels (LANDING_SAVANNA), fitted the way background-size: cover fits
// the layer picture. Under reduced motion everything stands still. The game holds it all (setHeld)
// while the tab is hidden or a popout is open.
import { LANDING_SAVANNA } from "../topics/painted-art.js";

const GROUND = 6; // the ground line sits this many cell pixels above each cell's bottom
const GLINTS = [[230, 390, 1], [450, 455, 0.8], [610, 405, 0.7], [330, 505, 0.9]];

export function mountLandingSavanna(scene, { gsap = window.gsap, spec = LANDING_SAVANNA, reduced = false } = {}) {
  const MP = window.MotionPathPlugin;
  if (!scene || !gsap || !MP) return null;
  gsap.registerPlugin(MP);
  const root = scene.root;
  const plane = document.createElement("div");
  plane.className = "landing-savanna";
  root.append(plane);
  const letGo = scene.attach(plane, spec.depth);

  // One sprite: a soft shadow, and a clipping box that shows one cell of the strip.
  const sprite = (a) => {
    const el = document.createElement("div");
    el.className = `landing-animal landing-animal--${a.name}`;
    const shadow = document.createElement("div");
    shadow.className = "landing-animal__shadow";
    const body = document.createElement("div");
    body.className = "landing-animal__body";
    // Every strip a sprite can show is loaded up front (the jeep has two), so swapping never decodes.
    const strips = (a.strips || [[a.src, a.frames]]).map(([src, frames], k) => {
      const img = document.createElement("img");
      img.src = src;
      img.alt = "";
      img.draggable = false;
      img.style.width = `${frames * 100}%`;
      if (k) img.style.visibility = "hidden";
      // Decode now, not on the first frame it is seen (that cost a visible hitch on slow tablets).
      img.decode?.().catch(() => {});
      body.append(img);
      return { img, frames };
    });
    el.append(shadow, body);
    plane.append(el);
    return { scale: 1, ...a, el, body, strips, img: strips[0].img, frames: strips[0].frames, strip: 0, frame: -1, w: 0, h: 0 };
  };
  const setFrame = (s, i) => {
    if (s.frame === i) return;
    s.frame = i;
    s.img.style.transform = `translate3d(${(-100 * i) / s.frames}%,0,0)`;
  };
  // Swap the jeep between its driving and photo strips (pixel-aligned with each other).
  const setStrip = (s, k) => {
    if (s.strip === k) return;
    s.img.style.visibility = "hidden";
    Object.assign(s, { strip: k, img: s.strips[k].img, frames: s.strips[k].frames, frame: -1 });
    s.img.style.visibility = "";
  };

  // Idle scripts become a flat list of [frame, seconds] steps.
  const idlers = spec.idlers.map((a) => {
    const s = sprite(a);
    s.steps = [];
    for (const [from, to, fps, hold] of a.script) {
      for (let f = from; f <= to; f++) s.steps.push([f, 1 / fps + (f === to ? hold : 0)]);
    }
    s.period = s.steps.reduce((t, [, d]) => t + d, 0);
    return s;
  });
  const walkers = spec.walkers.map((a) => sprite({ phase: 0, ...a }));
  const rovers = (spec.rovers || []).map((a) => {
    const s = sprite({ phase: 0, ...a });
    s.raw = MP.arrayToRawPath(a.path.map(([x, y]) => ({ x, y })), { curviness: 1 });
    MP.cacheRawPathMeasurements(s.raw);
    s.length = s.raw.totalLength;
    s.period = s.length / a.speed + (a.pause || 0);
    return s;
  });
  const jeep = sprite({ name: "jeep", ...spec.jeep, strips: [[spec.jeep.drive, spec.jeep.driveFrames], [spec.jeep.photo, spec.jeep.photoFrames]] });
  jeep.el.classList.add("landing-animal--vehicle");
  const glints = GLINTS.map(([x, y, size]) => {
    const el = document.createElement("div");
    el.className = "landing-glint";
    plane.append(el);
    return { x, y, size, el };
  });
  const flash = document.createElement("div");
  flash.className = "landing-flash";
  plane.append(flash);

  // The road, in layer pixels, right to left. Distances along it come from MotionPathPlugin, so a
  // resize only changes the scale, never the walk.
  const road = MP.arrayToRawPath(spec.road.map(([x, y]) => ({ x, y })), { curviness: 1 });
  MP.cacheRawPathMeasurements(road);
  const roadLength = road.totalLength;
  const onRoad = (d) => MP.getPositionOnPath(road, Math.min(Math.max(d / roadLength, 0), 1), false);

  let fit = { s: 1, ox: 0, oy: 0 };
  // Sizes change only on resize; every move after that is a transform.
  const size = (s) => {
    s.w = s.cell[0] * fit.s;
    s.h = s.cell[1] * fit.s;
    Object.assign(s.el.style, { width: `${s.w}px`, height: `${s.h}px` });
  };
  const put = (s, x, y, lift = 0) => {
    // Nearer the bottom of the map means nearer the camera, so a touch bigger.
    const k = (0.9 + 0.1 * (y / spec.height)) * s.scale;
    const px = fit.ox + x * fit.s - s.w / 2;
    const py = fit.oy + y * fit.s - s.h + GROUND * fit.s;
    s.el.style.transform = `translate3d(${px.toFixed(1)}px,${(py + lift).toFixed(1)}px,0) scale(${(s.flip ? -k : k).toFixed(3)},${k.toFixed(3)})${s.rotate ? ` rotate(${s.rotate}deg)` : ""}`;
  };
  const toScreen = (x, y) => [fit.ox + x * fit.s, fit.oy + y * fit.s];

  // State that GSAP animates; render() turns it into transforms and frames.
  const lastGap = Math.max(...walkers.map((w) => w.gap));
  const group = { d: reduced ? spec.still.group : 0 };
  const car = { d: reduced ? spec.still.jeep : -400, lift: 0, photo: reduced ? 0 : -1, lastD: 0 };
  // One long GSAP tween is the scene's clock, so pausing GSAP (or stepping it) moves everything together.
  const time = { t: 0 };
  let clock = 0;

  const render = () => {
    const dt = Math.min(Math.max(time.t - clock, 0), 0.1);
    clock = time.t;
    for (const s of idlers) {
      let t = reduced ? 0 : (((clock - (s.delay || 0)) % s.period) + s.period) % s.period;
      let i = 0;
      while (i < s.steps.length - 1 && t >= s.steps[i][1]) t -= s.steps[i++][1];
      setFrame(s, s.steps[i][0]);
    }
    for (const w of walkers) {
      const d = group.d - w.gap;
      const at = onRoad(d);
      put(w, at.x, at.y + (w.lane || 0));
      setFrame(w, Math.floor((d / (w.stride * w.scale)) * w.frames + w.phase + w.frames * 1000) % w.frames);
    }
    for (const r of rovers) {
      const t = reduced ? spec.still.rover / r.speed : (((clock - (r.delay || 0)) % r.period) + r.period) % r.period;
      const d = Math.min(Math.max(t * r.speed - (r.gap || 0), 0), r.length);
      const at = MP.getPositionOnPath(r.raw, d / r.length, false);
      put(r, at.x, at.y);
      const z = String(Math.round(at.y));
      if (r.el.style.zIndex !== z) r.el.style.zIndex = z;
      setFrame(r, Math.floor((d / (r.stride * r.scale)) * r.frames + r.phase + r.frames * 1000) % r.frames);
    }
    const d = car.d;
    const at = onRoad(d);
    const moving = Math.abs(d - car.lastD) > 0.05;
    const bob = moving ? Math.sin(d / 23) * 0.6 * fit.s : 0;
    put(jeep, at.x, at.y + spec.jeep.lane, car.lift * fit.s + bob);
    if (car.photo >= 0) {
      setStrip(jeep, 1);
      setFrame(jeep, Math.round(car.photo));
    } else {
      setStrip(jeep, 0);
      setFrame(jeep, Math.floor(d / spec.jeep.wheel + 4000) % jeep.frames);
    }
    if (moving && dt > 0) dust(at, (d - car.lastD) / dt, dt);
    car.lastD = d;
    car.at = at;
  };

  // A small puff of road dust behind the jeep's back wheel, made for this scene.
  let dustWait = 0;
  const puffs = new Set();
  const dust = (at, speed, dt) => {
    dustWait -= dt;
    if (speed < 60 || dustWait > 0) return;
    dustWait = 0.14;
    const el = document.createElement("div");
    el.className = "landing-dust";
    const r = 26 * fit.s;
    const [x, y] = toScreen(at.x + 92 * (spec.jeep.scale || 1), at.y + spec.jeep.lane - 4);
    Object.assign(el.style, { width: `${r * 2}px`, height: `${r}px`, transform: `translate3d(${x - r}px,${y - r / 2}px,0)` });
    plane.append(el);
    puffs.add(el);
    gsap.fromTo(el, { scale: 0.4, opacity: 0.55 }, {
      scale: 1.7, opacity: 0, x: `+=${18 * fit.s}`, y: `-=${10 * fit.s}`, duration: 1.1, ease: "sine.out",
      onComplete: () => { puffs.delete(el); el.remove(); },
    });
  };

  const layout = () => {
    const pw = plane.offsetWidth, ph = plane.offsetHeight;
    if (!pw || !ph) return;
    const ref = root.querySelector(".layered-scene__plane");
    const pos = ref ? getComputedStyle(ref).backgroundPosition.split(" ").map((v) => (v.endsWith("%") ? parseFloat(v) / 100 : 0.5)) : [0.5, 0.5];
    const s = Math.max(pw / spec.width, ph / spec.height);
    fit = { s, ox: (pw - spec.width * s) * pos[0], oy: (ph - spec.height * s) * (pos[1] ?? 0.5) };
    for (const a of [...idlers, ...walkers, ...rovers, jeep]) size(a);
    // A phone shows only a narrow strip of the painting, where some spots sit behind the Explore badge:
    // an idler's `narrow` spot ([x, y], or false to leave it out) is used there instead.
    const narrow = pw / ph < 0.6;
    for (const a of idlers) {
      const at = narrow && a.narrow !== undefined ? a.narrow : [a.x, a.y];
      a.el.style.display = at ? "" : "none";
      if (!at) continue;
      put(a, at[0], at[1]);
      a.el.style.zIndex = String(Math.round(narrow && a.narrow ? at[1] : (a.z ?? a.y)));
    }
    for (const a of [...walkers, jeep]) a.el.style.zIndex = "1600";
    for (const g of glints) {
      const w = 46 * g.size * s, [x, y] = toScreen(g.x, g.y);
      Object.assign(g.el.style, { width: `${w}px`, height: `${w * 0.22}px`, left: `${x - w / 2}px`, top: `${y}px` });
    }
    const f = 70 * s;
    Object.assign(flash.style, { width: `${f}px`, height: `${f}px` });
    render();
  };
  layout();
  const resize = new ResizeObserver(layout);
  resize.observe(root);

  const live = [];
  let held = false;
  if (!reduced) {
    const speed = spec.walkSpeed;
    // The zebras walk until the last one is off the left edge.
    const groupEnd = roadLength + lastGap + 100;
    const walkTime = groupEnd / speed;
    const tl = gsap.timeline({ repeat: -1 });
    // A photo stop: arrive at `at` with a small bounce on the springs; the child lifts the camera, the
    // flash goes off, the camera comes down. The jeep sets off again 4.2 s after it arrives.
    const photoStop = (at) => tl
      .to(car, { keyframes: [{ lift: 2.4, duration: 0.14, ease: "power1.out" }, { lift: -1, duration: 0.18, ease: "sine.inOut" }, { lift: 0, duration: 0.3, ease: "sine.out" }] }, at - 0.15)
      .set(car, { photo: 0 }, at + 0.6)
      .to(car, { photo: 3, duration: 0.42, ease: "none" }, at + 0.7)
      .call(snap, null, at + 1.4)
      .to(car, { photo: 5, duration: 0.9, ease: "none" }, at + 1.5)
      // Lowering reuses frame 1 (arm halfway, from the raise) so the arm does not drop from 5 straight to 6.
      .set(car, { photo: 1 }, at + 2.6)
      .set(car, { photo: 6 }, at + 2.75)
      .set(car, { photo: 7 }, at + 2.95)
      .set(car, { photo: -1 }, at + 3.2);
    // First pass: drive in, stop under the open middle, drive on and stop in front of the giraffes,
    // then drive off to the left.
    const [stop1, stop2] = spec.jeep.stops;
    const A1 = 0.5 + 4.6, A2 = A1 + 4.2 + 6, gone = A2 + 4.2 + 6;
    tl.set(group, { d: 0 }, 0)
      .set(car, { d: -400, photo: -1, lift: 0 }, 0)
      .to(car, { d: stop1, duration: 4.6, ease: "power2.out" }, A1 - 4.6);
    photoStop(A1);
    tl.to(car, { d: stop2, duration: 6, ease: "power2.inOut" }, A1 + 4.2);
    photoStop(A2);
    tl.to(car, { d: roadLength + 600, duration: 6, ease: "power1.in" }, A2 + 4.2);
    // The zebras set off once the jeep has left its first stop; they stay far behind it.
    const Z = A1 + 6;
    tl.to(group, { d: groupEnd, duration: walkTime, ease: "none" }, Z);
    // Second pass: only once the zebras have gone does the jeep drive straight through.
    const P = Math.max(Z + walkTime, gone + 2);
    tl.set(car, { d: -400 }, P)
      .to(car, { d: roadLength + 600, duration: 14, ease: "none" }, P)
      .to({}, { duration: 2 }, P + 14);
    live.push(tl);
    for (const g of glints) {
      live.push(gsap.timeline({ repeat: -1, delay: Math.random() * 3 })
        .fromTo(g.el, { opacity: 0, scaleX: 0.6 }, { opacity: 0.85, scaleX: 1, duration: 1.1, ease: "sine.inOut" })
        .to(g.el, { opacity: 0, scaleX: 1.2, duration: 1.4, ease: "sine.inOut" })
        .to({}, { duration: 1.5 + Math.random() * 2.5 }));
    }
    live.push(gsap.to(time, { t: 1e6, duration: 1e6, ease: "none", onUpdate: render }));
  }
  function snap() {
    if (!car.at) return;
    const [x, y] = toScreen(car.at.x + spec.jeep.camera[0], car.at.y + spec.jeep.lane + spec.jeep.camera[1]);
    const f = flash.offsetWidth;
    gsap.set(flash, { left: x - f / 2, top: y - f / 2 });
    live.push(gsap.fromTo(flash, { opacity: 0, scale: 0.3 }, { keyframes: [{ opacity: 1, scale: 1, duration: 0.08 }, { opacity: 0, scale: 1.4, duration: 0.35, ease: "sine.out" }] }));
  }
  const hold = (value) => {
    if (reduced || held === value) return;
    held = value;
    for (const t of live) value ? t.pause() : t.resume();
  };

  return {
    idlers,
    walkers,
    rovers,
    jeep,
    setHeld: hold,
    destroy() {
      resize.disconnect();
      for (const t of live) t.kill();
      gsap.killTweensOf([time, group, car, flash, ...glints.map((g) => g.el), ...puffs]);
      letGo();
      plane.remove();
    },
  };
}
