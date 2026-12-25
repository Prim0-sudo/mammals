import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import { topic } from "../src/topics/mammals.js";
import { small } from "../src/core/small-pictures.js";

const file = (path) => new URL("../" + path, import.meta.url);
test("every word, the badge and the tab icon have a small copy", () => {
  const icon = readFileSync(file("index.html"), "utf8").match(/rel="icon" href="([^"]+)"/)[1];
  for (const path of [...topic.items.map((item) => small(item.image)), topic.launch.logoImage, icon]) {
    assert.ok(existsSync(file(path)), `missing ${path} (make it with a 448 px wide copy of the word picture)`);
    assert.ok(statSync(file(path)).size < 130 * 1024, `${path} is too big for a card`);
  }
  assert.equal(small(small("assets/a.webp")), "assets/small/a.webp");
});
