// Guided lessons (9 Dec 2026): the generated data matches the lesson files, and every step opens something real.
import test from "node:test";
import assert from "node:assert/strict";
import { topic } from "../src/topics/mammals.js";
import { guidedLessons } from "../src/topics/lessons.js";
import { buildLessons, render } from "../scripts/build-lessons.mjs";
import { routeProblem, videoKey } from "../src/core/lesson-routes.js";
import { topicPresentation, introPresentation, lookalikePresentation, batBirdPresentation } from "../src/topics/presentation.js";
import { storyVideos, lessonVideos } from "../src/topics/story-videos.js";
import { wordOrder } from "../src/topics/word-order.js";
import { families } from "../src/topics/families.js";
import { knowledgeBank } from "../src/topics/knowledge-bank.js";
import { sortingRules } from "../src/topics/sorting.js";
import { TOPIC_GAMES } from "../src/topics/topic-games.js";
import { worksheets } from "../src/topics/worksheets.js";
import { drawTraceLevels } from "../src/topics/draw-trace-pictures.js";
import { pixelPictures } from "../src/topics/pixel-pictures.js";
import { crafts } from "../src/topics/crafts.js";
import { topicFlashcards } from "../src/topics/flashcards.js";
import { lessons as topicLessons, collections as topicCollections } from "../src/topics/curriculum.js";
import { SIGHT_WEEKS } from "../src/core/literacy.js";

const data = {
  decks: { intro: introPresentation.slides.length, full: topicPresentation.slides.length, lookalike: lookalikePresentation.slides.length, "bat-bird": batBirdPresentation.slides.length },
  videos: new Set([...storyVideos, ...lessonVideos].map((v) => videoKey(v.src))),
  groups: new Set(Object.keys(wordOrder)),
  families: new Set(families.map((f) => f.id)),
  knowledge: new Set(knowledgeBank.map((q) => q.group)),
  modes: new Set(["identify", "detective", "sort", "flip", "wheel", "spelling"]),
  sortRules: new Set(sortingRules.map((r) => r.id)),
  games: new Set(TOPIC_GAMES.map((g) => g.id)),
  phonics: new Set(["alphabet", "cvc", "blends", "families", "words", "reading", "sight"]),
  sightWeeks: SIGHT_WEEKS.length,
  wordPlayWeeks: SIGHT_WEEKS.length,
  worksheets: new Set(worksheets.map((w) => w.id)),
  trace: new Set(drawTraceLevels.flatMap((l) => l.pictures.map((p) => p.id))),
  traceLevels: new Set(["mine", ...drawTraceLevels.map((l) => l.id)]),
  pixels: new Set(pixelPictures.map((p) => p.id)),
  crafts: new Set(crafts.map((c) => c.id)),
  flashcardScopes: new Set(topicFlashcards.map((f) => f.scopeId)),
  words: new Set(topic.items.map((i) => i.id)),
  reading: new Set(topic.curriculum.readingPractice.map((r) => r.id)),
  lessons: new Set(topicLessons.map((l) => l.id)),
  collections: new Set(topicCollections.map((c) => c.id)),
};

test("Lessons: src/topics/lessons.js is current with docs/lessons (run node scripts/build-lessons.mjs)", () => {
  assert.equal(render(guidedLessons), render(buildLessons()));
});

test("Lessons: 20 lessons, numbered in order, 4 weeks of 5 days, every step with a button and a route", () => {
  assert.equal(guidedLessons.length, 20);
  guidedLessons.forEach((l, i) => {
    assert.equal(l.n, i + 1);
    assert.equal(l.week, Math.floor(i / 5) + 1, `Lesson ${l.n} week`);
    assert.equal(l.day, (i % 5) + 1, `Lesson ${l.n} day`);
    l.steps.forEach((s, j) => {
      assert.equal(s.n, j + 1, `Lesson ${l.n} step numbers`);
      assert.ok(s.title && s.open && s.teacher, `Lesson ${l.n} step ${s.n} is incomplete`);
    });
    assert.match(l.steps[0].title, /Hello song/, `Lesson ${l.n} starts with the Hello song`);
    assert.match(l.steps.at(-1).title, /Goodbye song/, `Lesson ${l.n} ends with the Goodbye song`);
  });
});

test("Lessons: every step, swap and extra opens something that exists", () => {
  const problems = [];
  for (const l of guidedLessons) {
    for (const s of l.steps) {
      for (const [what, r] of [["step", s.open], ["swap", s.swap]]) {
        const p = r && routeProblem(r, data);
        if (p) problems.push(`Lesson ${l.n} step ${s.n} ${what}: ${p}`);
      }
    }
    l.extras.forEach((r, i) => { const p = routeProblem(r, data); if (p) problems.push(`Lesson ${l.n} extra ${i + 1}: ${p}`); });
  }
  assert.deepEqual(problems, []);
});

test("Lessons: no times or caps in the teacher text (owner, 9 Dec)", () => {
  const bad = [];
  for (const l of guidedLessons) for (const s of l.steps) {
    const text = `${s.teacher} ${s.purpose} ${s.swapText}`;
    if (/\b\d+ (min|minutes)\b/i.test(text)) bad.push(`Lesson ${l.n} step ${s.n}: a time`);
    if (/\bstop after\b/i.test(text)) bad.push(`Lesson ${l.n} step ${s.n}: a cap`);
  }
  assert.deepEqual(bad, []);
});
