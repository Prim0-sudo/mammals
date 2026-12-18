// Writes the words and groups the printable scripts read. usage: node scripts/export-printable-source.mjs <out.json>
import fs from "node:fs";
import { topic } from "../src/topics/mammals.js";
import { letterSources } from "../src/topics/letter-pictures.js";
import { blendSources, familySources } from "../src/topics/sound-pictures.js";

// The app shows WebP twins; the printables are made from the PNG originals beside them.
const original = (image) => image?.replace(/\.webp$/, ".png");
const words = topic.items
  .filter((i) => i.kind === "word")
  .map(({ id, name, definition, image, categoryId }) => ({ id, name, definition, image: original(image), categoryId }));
const categories = topic.categories
  .map(({ id, label, image }) => ({ id, label, image: original(image) }))
  .filter((c) => words.some((w) => w.categoryId === c.id));
// Phonics-only pictures (sounds with no fitting vocabulary word) live beside the word pictures.
const phonicsImages = Object.fromEntries(
  fs.readdirSync("assets/topics/mammals/phonics-pictures").filter((f) => f.endsWith(".png")).map((f) => [f.slice(0, -4), `assets/topics/mammals/phonics-pictures/${f}`]),
);
fs.writeFileSync(process.argv[2], JSON.stringify({ words, categories, partPointers: topic.partPointers || {}, letterSources, blendSources, familySources, phonicsImages }, null, 1));
console.log(`${words.length} words, ${categories.length} groups`);
