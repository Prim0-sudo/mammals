// The rules behind the new-idea pilots (src/pilots). The drawing is checked in the browser.
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { topic } from "../src/topics/mammals.js";
import { TOPIC_GAMES } from "../src/topics/topic-games.js";
import { PILOTS } from "../src/pilots/index.js";
import { GAPS, WIDE, ways } from "../src/pilots/dam.js";
import { ROUNDS, hide } from "../src/pilots/store.js";
import { area, closed, inside, starsFor } from "../src/pilots/net.js";
import { ANIMALS, ASK, ORDER, YES, clues, steps, suspects } from "../src/pilots/prints.js";
import { pilotLines } from "../src/pilots/voice-lines.js";
import * as files from "node:fs";

test("every pilot has a picture the app already has and an id of its own", () => {
  assert.equal(new Set([...PILOTS, ...TOPIC_GAMES].map((g) => g.id)).size, PILOTS.length + TOPIC_GAMES.length);
  for (const id of PILOTS.map((p) => p.image)) assert.ok(existsSync(new URL(`../${topic.items.find((x) => x.id === id)?.image}`, import.meta.url)), id);
});
test("Beaver Dam: every gap can be filled, and never by one log", () => {
  for (const gap of GAPS) {
    assert.ok(gap.n <= WIDE);
    assert.ok(gap.logs.every((n) => n < gap.n));
    assert.ok(ways(gap).length >= 1);
    assert.ok(ways(gap).every((w) => w.length >= 2));
  }
});
test("Squirrel's Secret Store: a different spot for every nut", () => {
  for (const r of ROUNDS) for (let i = 0; i < 50; i++) {
    const spots = hide(r);
    assert.equal(new Set(spots).size, r.nuts);
    assert.ok(spots.every((n) => n >= 0 && n < r.spots));
  }
});
test("Bubble Net: only a real ring closes, and it holds what is inside", () => {
  const ring = Array.from({ length: 40 }, (_, i) => ({ x: 300 + Math.cos((i / 39) * 2 * Math.PI) * 100, y: 300 + Math.sin((i / 39) * 2 * Math.PI) * 100 }));
  assert.ok(closed(ring));
  assert.equal(closed(ring.slice(0, 28)), null);
  assert.equal(closed(Array.from({ length: 30 }, (_, i) => ({ x: 300 + (i < 15 ? i : 30 - i) * 20, y: 300 }))), null);
  assert.ok(Math.abs(area(ring) - Math.PI * 10000) < 400);
  assert.ok(inside({ x: 300, y: 300 }, ring));
  assert.ok(!inside({ x: 420, y: 300 }, ring));
  assert.deepEqual([starsFor(0), starsFor(18), starsFor(36)], [1, 2, 3]);
});
test("Whose Footprints?: the three clues together point to one animal only", () => {
  const key = (id) => clues(id).map((c) => c[1]).join();
  assert.equal(new Set(ORDER.map(key)).size, ORDER.length);
  for (const id of ORDER) {
    assert.ok(topic.items.find((x) => x.id === id)?.image, id);
    for (const [kind, answer] of clues(id)) { assert.ok(ASK[kind].picks.includes(answer)); assert.ok(ASK[kind].no[answer] && YES[answer]); }
    for (let i = 0; i < 50; i++) { const three = suspects(id); assert.equal(new Set(three).size, 3); assert.ok(three.includes(id)); }
    assert.ok(steps(id, 900).list.length > 6);
    assert.ok(ANIMALS[id].name);
  }
});
test("every line that a new game says is in the list for the recordings", () => {
  const bank = new Set(pilotLines()), folder = new URL("../src/pilots/", import.meta.url);
  assert.ok([...bank].every((l) => l && !/undefined|NaN/.test(l)));
  for (const file of files.readdirSync(folder).filter((f) => f.endsWith(".js") && f !== "voice-lines.js")) {
    const code = files.readFileSync(new URL(file, folder), "utf8");
    for (const m of code.matchAll(/\b(?:say|tell)\(/g)) {
      // The words between the brackets of this call, up to the bracket that closes it.
      let i = m.index + m[0].length, deep = 1, quote = "";
      const from = i;
      for (; i < code.length && deep; i++) {
        const c = code[i];
        if (quote) quote = c === quote ? "" : quote;
        else if (c === '"' || c === "`") quote = c;
        else deep += c === "(" ? 1 : c === ")" ? -1 : 0;
      }
      for (const [, line] of code.slice(from, i).matchAll(/"([A-Z][^"]*[.!?])"/g)) assert.ok(bank.has(line), `${file}: ${line}`);
    }
  }
});
