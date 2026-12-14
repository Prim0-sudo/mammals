import test from "node:test";
import assert from "node:assert/strict";
import { CHECKS, VISITORS, SETTINGS, STAR_SLIPS, FIRST_LINES, RIGHT_GUESS, WRONG_GUESS, ONE_ONLY, buildRound, checksNeeded, isMammal, voiceLines, why } from "../src/topics/games/checkup.js";
import { RULES } from "../src/topics/games/checkup-rules.js";
import { seeded, roundStars } from "../src/topics/topic-games.js";

const count = (list, f) => list.filter(f).length;

test("Check-up: every visitor answers all three checks, and the mammal flag matches the answers", () => {
  const ids = new Set();
  for (const v of VISITORS) {
    assert.ok(!ids.has(v.id), `duplicate visitor ${v.id}`);
    ids.add(v.id);
    for (const c of CHECKS) {
      assert.ok(Array.isArray(v[c.id]) && typeof v[c.id][0] === "boolean" && v[c.id][1].length > 4, `${v.id} ${c.id}`);
    }
    assert.equal(isMammal(v), v.mammal, `${v.id}: a mammal says yes to all three checks`);
    assert.match(why(v, v.id), v.mammal ? /is a mammal\.$/ : /is not a mammal\.$/);
  }
});

test("Check-up: each level gets the right mix, with no animal twice", () => {
  for (let seed = 1; seed <= 40; seed++) {
    for (const level of ["easy", "medium", "hard"]) {
      const cfg = SETTINGS[level];
      const round = buildRound(level, seeded(seed));
      assert.equal(round.length, cfg.visitors, `${level} seed ${seed}`);
      assert.equal(new Set(round.map((v) => v.id)).size, round.length, "no repeats");
      const mammals = cfg.mix.mammals.reduce((s, [, n]) => s + n, 0);
      assert.equal(count(round, (v) => v.mammal), mammals, `${level} mammals`);
      if (level === "easy") assert.ok(round.every((v) => v.pool === "plain"));
      if (level === "medium") assert.equal(count(round, (v) => v.pool === "sea"), 2);
      if (level === "hard") {
        for (const g of ["eggs", "flier", "sea"]) assert.equal(count(round, (v) => v.mammal && v.pair === g), 1, `hard ${g}`);
        assert.equal(count(round, (v) => !v.mammal && v.pool === "tricky"), 3);
      }
    }
  }
});

test("Check-up: a seed replays the same clinic", () => {
  const a = buildRound("hard", seeded(7)).map((v) => v.id);
  const b = buildRound("hard", seeded(7)).map((v) => v.id);
  assert.deepEqual(a, b);
});

test("Check-up: rules use the numbers from SETTINGS, and stars follow mistakes", () => {
  const text = RULES.flatMap((s) => s.items).join(" ");
  for (const level of ["easy", "medium", "hard"]) assert.ok(text.includes(`${SETTINGS[level].visitors} `), level);
  for (const level of ["easy", "medium", "hard"]) {
    const two = SETTINGS[level].slips;
    assert.ok(text.includes(`up to ${two} mistake`), level);
    assert.equal(roundStars(0, two), 3);
    assert.equal(roundStars(two, two), 2);
    assert.equal(roundStars(two + 1, two), 1);
  }
  assert.equal(SETTINGS.easy.slips, STAR_SLIPS);
});

test("Check-up: each level asks for more thinking (owner, 14 Dec 2026)", () => {
  assert.deepEqual(["easy", "medium", "hard"].map((l) => SETTINGS[l].mode), ["run", "decide", "one"]);
  assert.equal(checksNeeded("easy"), CHECKS.length);
  assert.equal(checksNeeded("medium"), CHECKS.length);
  assert.equal(checksNeeded("hard"), 1);
  // Medium counts wrong answers too, so it allows more slips for 2 stars than Easy.
  assert.ok(SETTINGS.medium.slips > SETTINGS.easy.slips);
  // Hard: every tricky non-mammal has at least one check that says no, so one well-picked check settles it.
  for (const v of VISITORS.filter((x) => !x.mammal)) assert.ok(CHECKS.some((c) => !v[c.id][0]), v.id);
  const lines = new Set(voiceLines((id) => id));
  for (const line of [...Object.values(FIRST_LINES), RIGHT_GUESS, WRONG_GUESS, ONE_ONLY]) assert.ok(lines.has(line), line);
  const text = RULES.flatMap((s) => s.items).join(" ");
  assert.match(text, /Yes or No/);
  assert.match(text, /only one check/);
});
