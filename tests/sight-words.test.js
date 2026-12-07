import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { SIGHT_WEEKS, FIRST_100, wordsUpTo, splitFamilyWord, sightWordLines } from "../src/topics/sight-words.js";
import { familyPictures } from "../src/topics/sight-word-pictures.js";
import { PHONICS_SECTIONS } from "../src/core/phonics-view.js";

test("Sight words: 36 weeks of 4 to 15 sight words and 1 word family of 4 words", () => {
  assert.equal(SIGHT_WEEKS.length, 36);
  SIGHT_WEEKS.forEach((w, i) => {
    assert.equal(w.week, i + 1, "weeks run 1 to 36 in order");
    assert.ok(w.words.length >= 4 && w.words.length <= 15, `week ${w.week} has ${w.words.length} sight words`);
    assert.match(w.pj, /^([1-9]|1[0-2])[abc]$/);
    for (const x of w.extra || []) assert.ok(w.words.includes(x), `week ${w.week} extra ${x} is not one of its words`);
    assert.equal(w.familyWords.length, 4, `week ${w.week} family words`);
    assert.match(w.family, /^[a-z]{2,3}$/);
  });
});

test("Sight words: 330 words (300 plus 30 exception words), each taught once, never also a family word", () => {
  assert.equal(FIRST_100.length, 330);
  assert.equal(new Set(FIRST_100.map((w) => w.toLowerCase())).size, 330, "a sight word is taught twice");
  assert.equal(SIGHT_WEEKS.flatMap((w) => w.extra || []).length, 30);
  assert.deepEqual(FIRST_100.slice(0, 5), ["a", "and", "in", "here", "is"]);
  const sight = new Set(FIRST_100.map((w) => w.toLowerCase()));
  for (const w of SIGHT_WEEKS) for (const f of w.familyWords) assert.ok(!sight.has(f.toLowerCase()), `${f} is both a sight word and a family word`);
});

test("Sight words: every family word ends with its family and splits into start and ending", () => {
  for (const w of SIGHT_WEEKS) {
    assert.equal(new Set(w.familyWords).size, 4, `week ${w.week} repeats a family word`);
    for (const word of w.familyWords) {
      assert.ok(word.toLowerCase().endsWith(w.family), `${word} is not in the -${w.family} family`);
      const { start, end } = splitFamilyWord(word, w.family);
      assert.ok(start.length > 0, `${word} has no start sound`);
      assert.equal(start + end, word);
    }
  }
});

test("Sight words: a book's allowed words grow week by week", () => {
  assert.equal(wordsUpTo(1).sight.length, 5);
  assert.equal(wordsUpTo(36).sight.length, 330);
  assert.equal(wordsUpTo(36).families.length, 144);
  assert.ok(sightWordLines().includes("The word is the.") && sightWordLines().includes("The word is gull."));
});

test("Sight words: family pictures point at real files, and the menu has the section", () => {
  const family = new Set(SIGHT_WEEKS.flatMap((w) => w.familyWords.map((x) => x.toLowerCase())));
  for (const [word, path] of Object.entries(familyPictures)) {
    assert.ok(family.has(word), `${word} is not a family word`);
    assert.ok(fs.existsSync(new URL("../" + path, import.meta.url)), `${path} is missing`);
  }
  assert.ok(PHONICS_SECTIONS.some((s) => s.id === "sight"), "the phonics menu has no sight words tile");
});
