import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { SIGHT_WEEKS, FIRST_100, wordsUpTo, splitFamilyWord, sightWordLines } from "../src/topics/sight-words.js";
import { familyPictures } from "../src/topics/sight-word-pictures.js";
import { PHONICS_SECTIONS } from "../src/core/phonics-view.js";

test("Sight words: 25 weeks of 4 sight words and 1 word family of 4 words", () => {
  assert.equal(SIGHT_WEEKS.length, 25);
  SIGHT_WEEKS.forEach((w, i) => {
    assert.equal(w.week, i + 1, "weeks run 1 to 25 in order");
    assert.equal(w.words.length, 4, `week ${w.week} sight words`);
    assert.equal(w.familyWords.length, 4, `week ${w.week} family words`);
    assert.match(w.family, /^[a-z]{2,3}$/);
  });
});

test("Sight words: the First 100 high frequency words, each taught once, in order", () => {
  assert.equal(FIRST_100.length, 100);
  assert.equal(new Set(FIRST_100.map((w) => w.toLowerCase())).size, 100, "a sight word is taught twice");
  assert.deepEqual(FIRST_100.slice(0, 8), ["the", "and", "to", "a", "said", "in", "he", "I"]);
  assert.deepEqual(FIRST_100.slice(-4), ["asked", "saw", "make", "an"]);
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
  assert.equal(wordsUpTo(1).sight.length, 4);
  assert.equal(wordsUpTo(25).sight.length, 100);
  assert.equal(wordsUpTo(25).families.length, 100);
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
