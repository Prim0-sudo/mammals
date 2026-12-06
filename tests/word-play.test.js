import test from "node:test";
import assert from "node:assert/strict";
import { OPPOSITES, SIMILAR, TWO_MEANINGS, VERBS, WORD_PLAY_WEEKS, WORD_PLAY_LISTS, weekWords, wordPlayLines } from "../src/topics/word-play.js";
import { homeTileOrder } from "../src/core/topic-validator.js";
import { topic } from "../src/topics/mammals.js";

const key = (pair) => [...pair].map((w) => w.toLowerCase()).sort().join("|");
const american = /\b(color|favor|honor|neighbor|center|theater|gray|mom|realize|organize|apologize|recognize|traveled|canceled|labeled)/i;

test("Word Play: the four lists are full and every entry is a real pair", () => {
  assert.ok(OPPOSITES.length >= 450, `opposites: ${OPPOSITES.length}`);
  assert.ok(SIMILAR.length >= 450, `similar: ${SIMILAR.length}`);
  assert.ok(TWO_MEANINGS.length >= 350, `two meanings: ${TWO_MEANINGS.length}`);
  assert.ok(VERBS.length >= 350, `verbs: ${VERBS.length}`);
  for (const list of [OPPOSITES, SIMILAR, VERBS]) {
    for (const pair of list) {
      assert.equal(pair.length, 2);
      pair.forEach((w) => assert.match(w, /^[a-z][a-z' -]*$/, `"${w}" should be a lower-case word`));
    }
  }
  for (const [a, b] of [...OPPOSITES, ...SIMILAR]) assert.notEqual(a, b, `${a} is paired with itself`);
  for (const x of TWO_MEANINGS) {
    assert.match(x.word, /^[a-z][a-z'-]*$/);
    assert.equal(x.meanings.length, 2, `${x.word} needs two meanings`);
    x.meanings.forEach((m) => assert.ok(m.length > 3 && m.length <= 90, `${x.word}: meaning too long or empty`));
  }
});

test("Word Play: no pair or word is listed twice", () => {
  for (const [name, list] of [["opposites", OPPOSITES], ["similar", SIMILAR]]) {
    const seen = new Set();
    for (const p of list) { assert.ok(!seen.has(key(p)), `${name}: ${p.join("/")} twice`); seen.add(key(p)); }
  }
  assert.equal(new Set(VERBS.map((v) => v[0])).size, VERBS.length, "a verb is listed twice");
  assert.equal(new Set(TWO_MEANINGS.map((x) => x.word)).size, TWO_MEANINGS.length, "a two-meaning word is listed twice");
});

test("Word Play: British spelling", () => {
  const text = JSON.stringify([OPPOSITES, SIMILAR, TWO_MEANINGS, VERBS]);
  assert.doesNotMatch(text, american);
});

test("Word Play: 25 weeks taken from the front of each list", () => {
  assert.equal(WORD_PLAY_WEEKS.length, 25);
  WORD_PLAY_WEEKS.forEach((w, i) => {
    assert.equal(w.week, i + 1);
    assert.deepEqual(w.opposites, [OPPOSITES[2 * i], OPPOSITES[2 * i + 1]]);
    assert.deepEqual(w.similar, SIMILAR[i]);
    assert.deepEqual(w.twoMeaning, TWO_MEANINGS[i]);
    assert.deepEqual(w.verb, VERBS[i]);
    assert.ok(weekWords(w).length >= 6, `week ${w.week} needs at least 6 words for Find the word`);
  });
});

test("Word Play: every card has a spoken line, and Home has its own tile", () => {
  const lines = wordPlayLines();
  for (const l of WORD_PLAY_LISTS) for (const item of l.items) assert.ok(lines.includes(l.text(item)));
  assert.ok(homeTileOrder.includes("wordplay"));
  assert.ok(topic.menu.tiles.some((t) => t.id === "wordplay" && t.label === "Word Play"));
});
