import test from "node:test";
import assert from "node:assert/strict";
import { TOPIC_GAMES } from "../src/topics/topic-games.js";
import { lessons } from "../src/topics/curriculum.js";

// Guided lessons (9 Dec 2026) choose games by these tags.
test("Mammal Games: every game names real topic lessons, and every lesson has a game", () => {
  const ids = new Set(lessons.map((l) => l.id));
  for (const g of TOPIC_GAMES) {
    assert.ok(Array.isArray(g.lessons) && g.lessons.length, `${g.id} has no lessons`);
    for (const l of g.lessons) assert.ok(ids.has(l), `${g.id}: unknown lesson ${l}`);
  }
  const missing = lessons.filter((l) => l.id !== "watching" && !TOPIC_GAMES.some((g) => g.lessons.includes(l.id)));
  assert.deepEqual(missing.map((l) => l.id), []);
});
