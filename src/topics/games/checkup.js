// Mammal Check-up (education): animals visit the vet. Three checks, hair or fur, breathes air and milk
// for babies, then a stamp: a mammal says yes to all three. Pure data and rules; the screen is
// src/core/games/checkup-view.js. Design: docs/topic-games-concepts/DESIGN.md, section 1.

export const CHECKS = [
  { id: "hair", label: "Hair or fur?", short: "Hair", art: "fur", key: "1" },
  { id: "air", label: "Breathes air?", short: "Air", art: "lungs", key: "2" },
  { id: "milk", label: "Milk for babies?", short: "Milk", art: "milk", key: "3" },
];

const lungs = [true, "Yes, it breathes air with lungs."];
const gills = [false, "No, it breathes in water with gills."];
const feathers = [false, "No, it has feathers."];
const scales = [false, "No, it has scales."];
const eggsNoMilk = [false, "No. Its babies hatch from eggs and never drink milk."];
const fishNoMilk = [false, "No. Its babies look after themselves. No milk."];

// pool: plain (easy to see), sea (lives in water), tricky (looks like the other side). pair: the
// Hard slot a mammal can fill (lays eggs, flies or has spines, lives in the sea).
export const VISITORS = [
  { id: "dog", mammal: true, pool: "plain", hair: [true, "Yes, a furry coat."], air: lungs, milk: [true, "Yes, it feeds its puppies milk."] },
  { id: "cow", mammal: true, pool: "plain", hair: [true, "Yes, short hair all over."], air: lungs, milk: [true, "Yes, its calf drinks milk."] },
  { id: "rabbit", mammal: true, pool: "plain", hair: [true, "Yes, soft fur."], air: lungs, milk: [true, "Yes, its babies drink milk."] },
  { id: "horse", mammal: true, pool: "plain", hair: [true, "Yes, a hairy coat and a mane."], air: lungs, milk: [true, "Yes, its foal drinks milk."] },
  { id: "elephant", mammal: true, pool: "plain", hair: [true, "Yes, a few rough hairs."], air: lungs, milk: [true, "Yes, its calf drinks milk."] },
  { id: "kangaroo", mammal: true, pool: "plain", hair: [true, "Yes, thick fur."], air: lungs, milk: [true, "Yes, its joey drinks milk in the pouch."] },
  { id: "whale", mammal: true, pool: "sea", pair: "sea", hair: [true, "Yes, a few hairs on its head."], air: [true, "Yes, through its blowhole."], milk: [true, "Yes, it feeds its calf milk."] },
  { id: "dolphin", mammal: true, pool: "sea", pair: "sea", hair: [true, "Yes, a few hairs when it is born."], air: [true, "Yes, through its blowhole."], milk: [true, "Yes, it feeds its calf milk."] },
  { id: "seal", mammal: true, pool: "sea", hair: [true, "Yes, short fur."], air: [true, "Yes, it comes up to breathe."], milk: [true, "Yes, its pup drinks milk."] },
  { id: "bat", mammal: true, pool: "tricky", pair: "flier", hair: [true, "Yes, soft fur."], air: lungs, milk: [true, "Yes. It flies, but it feeds its baby milk."] },
  { id: "hedgehog", mammal: true, pool: "tricky", pair: "flier", hair: [true, "Yes. Its spines are stiff hairs."], air: lungs, milk: [true, "Yes, its babies drink milk."] },
  { id: "platypus", mammal: true, pool: "tricky", pair: "eggs", hair: [true, "Yes, thick fur."], air: lungs, milk: [true, "Yes. It lays eggs, but it feeds its babies milk."] },
  { id: "echidna", mammal: true, pool: "tricky", pair: "eggs", hair: [true, "Yes. Its spines are stiff hairs."], air: lungs, milk: [true, "Yes. It lays eggs, but it feeds its babies milk."] },
  // More visitors (owner, 6 Dec 2026: too few once a child has played five times), all with pictures in the app.
  { id: "cat", mammal: true, pool: "plain", hair: [true, "Yes, soft fur."], air: lungs, milk: [true, "Yes, it feeds its kittens milk."] },
  { id: "pig", mammal: true, pool: "plain", hair: [true, "Yes, stiff, bristly hairs."], air: lungs, milk: [true, "Yes, its piglets drink milk."] },
  { id: "sheep", mammal: true, pool: "plain", hair: [true, "Yes, a thick woolly coat."], air: lungs, milk: [true, "Yes, its lamb drinks milk."] },
  { id: "goat", mammal: true, pool: "plain", hair: [true, "Yes, a hairy coat."], air: lungs, milk: [true, "Yes, its kid drinks milk."] },
  { id: "lion", mammal: true, pool: "plain", hair: [true, "Yes, fur, and a mane on the male."], air: lungs, milk: [true, "Yes, its cubs drink milk."] },
  { id: "giraffe", mammal: true, pool: "plain", hair: [true, "Yes, a coat of short, patchy hair."], air: lungs, milk: [true, "Yes, its calf drinks milk."] },
  { id: "zebra", mammal: true, pool: "plain", hair: [true, "Yes, a stripy coat."], air: lungs, milk: [true, "Yes, its foal drinks milk."] },
  { id: "mouse", mammal: true, pool: "plain", hair: [true, "Yes, soft fur."], air: lungs, milk: [true, "Yes, its babies drink milk."] },
  { id: "gorilla", mammal: true, pool: "plain", hair: [true, "Yes, thick, dark hair."], air: lungs, milk: [true, "Yes, its baby drinks milk."] },
  { id: "camel", mammal: true, pool: "plain", hair: [true, "Yes, a shaggy coat."], air: lungs, milk: [true, "Yes, its calf drinks milk."] },
  { id: "walrus", mammal: true, pool: "sea", pair: "sea", hair: [true, "Yes, stiff whiskers and short hair."], air: [true, "Yes, it comes up to breathe."], milk: [true, "Yes, its calf drinks milk."] },
  { id: "sea-lion", mammal: true, pool: "sea", pair: "sea", hair: [true, "Yes, short fur."], air: [true, "Yes, it comes up to breathe."], milk: [true, "Yes, its pup drinks milk."] },
  { id: "manatee", mammal: true, pool: "sea", pair: "sea", hair: [true, "Yes, fine hairs and whiskers."], air: [true, "Yes, it comes up to breathe."], milk: [true, "Yes, its calf drinks milk."] },
  { id: "crested-porcupine", mammal: true, pool: "tricky", pair: "flier", hair: [true, "Yes. Its quills are stiff hairs."], air: lungs, milk: [true, "Yes, its babies drink milk."] },
  { id: "sugar-glider", mammal: true, pool: "tricky", pair: "flier", hair: [true, "Yes, soft fur."], air: lungs, milk: [true, "Yes. It glides, but it feeds its baby milk."] },
  { id: "frog", mammal: false, pool: "plain", hair: [false, "No, it has smooth, wet skin."], air: [true, "Yes, with lungs and through its skin."], milk: [false, "No. Its tadpoles hatch from eggs. No milk."] },
  { id: "duck", mammal: false, pool: "plain", hair: feathers, air: lungs, milk: eggsNoMilk },
  { id: "chicken", mammal: false, pool: "plain", hair: feathers, air: lungs, milk: eggsNoMilk },
  { id: "snake", mammal: false, pool: "plain", hair: scales, air: lungs, milk: eggsNoMilk },
  { id: "lizard", mammal: false, pool: "plain", hair: scales, air: lungs, milk: eggsNoMilk },
  { id: "tortoise", mammal: false, pool: "plain", hair: [false, "No, it has a shell and scales."], air: lungs, milk: eggsNoMilk },
  { id: "goldfish", mammal: false, pool: "plain", hair: scales, air: gills, milk: fishNoMilk },
  { id: "fish", mammal: false, pool: "sea", hair: scales, air: gills, milk: fishNoMilk },
  { id: "salmon", mammal: false, pool: "sea", hair: scales, air: gills, milk: fishNoMilk },
  { id: "robin", mammal: false, pool: "plain", hair: feathers, air: lungs, milk: eggsNoMilk },
  { id: "eagle", mammal: false, pool: "plain", hair: feathers, air: lungs, milk: eggsNoMilk },
  { id: "toad", mammal: false, pool: "plain", hair: [false, "No, it has dry, bumpy skin."], air: [true, "Yes, with lungs and through its skin."], milk: [false, "No. Its tadpoles hatch from eggs. No milk."] },
  { id: "octopus", mammal: false, pool: "sea", hair: [false, "No, it has soft skin."], air: gills, milk: [false, "No. Its babies hatch from eggs. No milk."] },
  { id: "crab", mammal: false, pool: "sea", hair: [false, "No, it has a hard shell."], air: gills, milk: [false, "No. Its babies hatch from eggs. No milk."] },
  { id: "seahorse", mammal: false, pool: "sea", hair: [false, "No, it has bony plates."], air: gills, milk: [false, "No. The father carries the eggs, then the babies swim off. No milk."] },
  { id: "shark", mammal: false, pool: "tricky", hair: [false, "No, it has rough skin."], air: gills, milk: fishNoMilk },
  { id: "penguin", mammal: false, pool: "tricky", hair: feathers, air: lungs, milk: eggsNoMilk },
  { id: "crocodile", mammal: false, pool: "tricky", hair: scales, air: lungs, milk: eggsNoMilk },
  { id: "turtle", mammal: false, pool: "tricky", hair: [false, "No, it has a shell and scales."], air: lungs, milk: eggsNoMilk },
  { id: "owl", mammal: false, pool: "tricky", hair: feathers, air: lungs, milk: eggsNoMilk },
];

// Per level: how many visitors of each kind, whether the next check glows, how the checks work and how
// many slips still earn 2 stars (owner, 14 Dec 2026: the levels must ask for more thinking).
//   run:    tap a check and it shows the answer (Easy).
//   decide: answer Yes or No for each check yourself, then the check shows if you were right (Medium).
//   one:    only one check per visitor, so pick the one that settles it, then stamp (Hard).
export const SETTINGS = {
  easy: { visitors: 4, mix: { mammals: [["plain", 2]], others: [["plain", 2]] }, glow: true, mode: "run", slips: 1 },
  medium: { visitors: 6, mix: { mammals: [["plain", 2], ["sea", 1]], others: [["plain", 2], ["sea", 1]] }, glow: false, mode: "decide", slips: 2 },
  hard: { visitors: 6, mix: { mammals: [["eggs", 1], ["flier", 1], ["sea", 1]], others: [["tricky", 3]] }, glow: false, mode: "one", slips: 1 },
};
export const STAR_SLIPS = 1;
// How many checks must be done before the card can be stamped.
export const checksNeeded = (level) => (SETTINGS[level].mode === "one" ? 1 : CHECKS.length);

const pick = (list, n, rand) => {
  const a = [...list];
  const out = [];
  while (out.length < n && a.length) out.push(a.splice(Math.floor(rand() * a.length), 1)[0]);
  return out;
};
export function shuffleWith(list, rand) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// One clinic session: visitor records in play order, each animal once.
export function buildRound(level, rand = Math.random) {
  const cfg = SETTINGS[level];
  const used = new Set();
  const out = [];
  const take = (mammal, group, n) => {
    const pool = VISITORS.filter((v) => v.mammal === mammal && !used.has(v.id) && (level === "hard" && mammal ? v.pair === group : v.pool === group));
    for (const v of pick(pool, n, rand)) {
      used.add(v.id);
      out.push(v);
    }
  };
  for (const [g, n] of cfg.mix.mammals) take(true, g, n);
  for (const [g, n] of cfg.mix.others) take(false, g, n);
  return shuffleWith(out, rand);
}

export const answer = (visitor, check) => visitor[check];
// "a dog", "an owl".
// "a European", "a unicorn": those start with a "you" sound, so they take "a".
export const withA = (name) => `${/^[aeiou]/i.test(name) && !/^(eu|uni|use|one\b)/i.test(name) ? "an" : "a"} ${name}`;
const cap = (t) => t[0].toUpperCase() + t.slice(1);
// A mammal answers yes to every check.
export const isMammal = (visitor) => CHECKS.every((c) => visitor[c.id][0]);
// The line shown after a wrong stamp: what the checks found, and the right stamp.
const MISSING = { hair: "has no hair or fur", air: "breathes with gills", milk: "does not feed its babies milk" };
export function why(visitor, name) {
  if (isMammal(visitor)) return `${cap(withA(name))} has hair, breathes air and feeds its babies milk. It is a mammal.`;
  const no = CHECKS.filter((c) => !visitor[c.id][0]).map((c) => MISSING[c.id]);
  const list = no.length > 1 ? `${no.slice(0, -1).join(", ")} and ${no.at(-1)}` : no[0];
  return `${cap(withA(name))} ${list}. It is not a mammal.`;
}

// Spoken lines. The view and the narration bank both build them here, so a clip always matches.
export const arriveLine = (name) => `Here comes ${withA(name)}.`;
export const stampLine = (visitor, name) => (isMammal(visitor) ? `Yes! ${cap(withA(name))} is a mammal.` : `Right! ${cap(withA(name))} is not a mammal.`);
export const FIRST_LINE = "Run all three checks first.";
// Said when the card is stamped too soon, per mode.
export const FIRST_LINES = { run: FIRST_LINE, decide: "Answer all three checks first.", one: "Run one check first." };
// Medium: said before the check's own answer.
export const RIGHT_GUESS = "Good thinking!";
export const WRONG_GUESS = "Not quite.";
// Hard: said when a second check is tapped.
// Once a child knows the game, a right check gets one quick word, a different one each time (owner, 15 Dec 2026).
export const CHEERS = ["Yes!", "Yep!", "Yeah!", "Correct!", "That's right!", "You got it!"];
export const ONE_ONLY = "Only one check this time. Now stamp the card.";
// Everything Check-up can say, given how the app names each animal.
export function voiceLines(name) {
  const lines = [...Object.values(FIRST_LINES), RIGHT_GUESS, WRONG_GUESS, ONE_ONLY, ...CHEERS];
  for (const v of VISITORS) {
    const n = name(v.id);
    lines.push(n, arriveLine(n), why(v, n), stampLine(v, n), ...CHECKS.map((c) => v[c.id][1]));
  }
  return lines;
}
