// The shared literacy pack (ludimi-literacy, linked into vendor/literacy by npm test): the lock names a
// real release, Mammals' own voice bank and the pack's never say the same line, every family word keeps
// its picture, and the Home and Phonics menus still open Word Play and Weekly sight words.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import crypto from "node:crypto";
import { execFileSync } from "node:child_process";
import { LITERACY_RELEASE } from "../src/core/literacy-base.js";
import { SIGHT_WEEKS, NEUTRAL_PICTURES, familyPicture, wordPlaySheetsPack } from "../src/core/literacy.js";
import { familyPictures } from "../src/topics/sight-word-pictures.js";
import { narrationLines } from "../src/topics/narration-lines.js";
import { PHONICS_SECTIONS } from "../src/core/phonics-view.js";
import { homeTileOrder } from "../src/core/topic-validator.js";
import { topic } from "../src/topics/mammals.js";

const lock = JSON.parse(fs.readFileSync(new URL("../literacy.lock.json", import.meta.url), "utf8"));
const vendor = new URL(`../vendor/literacy/${lock.release}/`, import.meta.url);
const packManifest = JSON.parse(fs.readFileSync(new URL("manifest.json", vendor), "utf8"));
const appManifest = JSON.parse(fs.readFileSync(new URL("../src/audio/heart-manifest.json", import.meta.url), "utf8"));

test("Literacy pack: the lock names the linked release, and the locked commit has that manifest", () => {
  assert.equal(LITERACY_RELEASE, lock.release, "src/core/literacy-base.js and literacy.lock.json name different releases");
  assert.equal(packManifest.major, lock.major, "the linked pack is another major");
  assert.match(lock.commit, /^[a-f0-9]{40}$/);
  const pack = fs.realpathSync(new URL("..", vendor));
  const locked = execFileSync("git", ["show", `${lock.commit}:release/manifest.json`], { cwd: fs.realpathSync(vendor) });
  assert.equal(crypto.createHash("sha256").update(locked).digest("hex"), lock.manifestSha256, `manifest at ${lock.commit} differs from the lock (${pack})`);
  assert.equal(JSON.parse(locked).release, lock.release);
});

test("Literacy pack: Mammals' own lines and the pack's shared lines never overlap, and both are recorded", () => {
  const own = new Set(narrationLines().map((l) => l.text));
  const both = Object.keys(packManifest.voice.clips).filter((text) => own.has(text));
  assert.deepEqual(both.slice(0, 5), [], `${both.length} lines are in both banks`);
  assert.equal(packManifest.voice.status, "complete");
  assert.equal(appManifest.voice, packManifest.voice.voice, "one voice in both banks");
});

test("Literacy pack: every family picture is a real file, Mammals' own first, then the pack's plain one", () => {
  const family = new Set(SIGHT_WEEKS.flatMap((w) => w.familyWords.map((x) => x.toLowerCase())));
  for (const [word, path] of Object.entries(familyPictures)) {
    assert.ok(family.has(word), `${word} is not a family word`);
    assert.ok(fs.existsSync(new URL("../" + path, import.meta.url)), `${path} is missing`);
    assert.equal(familyPicture(word), path, `${word} should show the Mammals picture`);
  }
  for (const [word, path] of Object.entries(NEUTRAL_PICTURES)) {
    if (!familyPictures[word]) assert.ok(familyPicture(word).endsWith("/" + path), `${word} should show the pack picture`);
    assert.ok(fs.existsSync(new URL("../vendor/literacy/" + path, import.meta.url)), `${path} is missing`);
  }
  // 129 pictures before the pack (7 Dec 2026): none lost.
  const pictured = [...family].filter((w) => familyPicture(w));
  assert.ok(pictured.length >= 129, `only ${pictured.length} family words have a picture`);
});

test("Literacy pack: the menus still have Weekly sight words and Word Play, and the sheets come from the pack", () => {
  assert.ok(PHONICS_SECTIONS.some((s) => s.id === "sight"), "the phonics menu has no sight words tile");
  assert.ok(homeTileOrder.includes("wordplay"));
  assert.ok(topic.menu.tiles.some((t) => t.id === "wordplay" && t.label === "Word Play"));
  assert.equal(wordPlaySheetsPack.weeks.length, 36);
  for (const sheet of [wordPlaySheetsPack, ...wordPlaySheetsPack.weeks]) {
    // A browser keeps the vendor/literacy/v1/ address; Node follows the link to the pack's release/ folder.
    assert.match(sheet.path, new RegExp(`/(?:vendor/literacy/${lock.release}|ludimi-literacy/release)/sheets/word-play/word-play-[a-z0-9-]+\\.pdf$`), sheet.path);
    assert.ok(fs.existsSync(new URL(sheet.path)), sheet.path);
  }
});
