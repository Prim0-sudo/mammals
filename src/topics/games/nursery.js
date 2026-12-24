// Nursery Round-up (education): data, SETTINGS and the pure round builder (docs/topic-games-concepts/DESIGN.md, section 3).
// Babies wander in the meadow; the child brings each one to its mother. No DOM here.

// Per level: how many mother-and-baby pairs, whether babies show their picture (Hard: the name card only),
// and whether a baby's name is spoken when it is picked. two: most slips that still give two stars.
export const SETTINGS = {
  easy: { pairs: 3, picture: true, two: 2 },
  medium: { pairs: 5, picture: true, two: 2 },
  hard: { pairs: 6, picture: false, two: 2 },
};

// mother -> baby, with the line that plays when the baby gets home. Every line is about milk; more: two other
// facts, so a game played many times still teaches something new (owner, 6 Dec 2026). rightLine picks one.
// lion–cub and elephant–calf are left out: they would give "cub" and "calf" two mothers.
export const PAIRS = [
  { mother: "kangaroo", baby: "joey", line: "A joey drinks milk in its mother's pouch.", more: ["A new joey is as small as a jelly bean.", "A joey peeps out of the pouch before it hops out."] },
  { mother: "cow", baby: "calf", line: "A calf drinks its mother's milk.", more: ["A calf can stand up soon after it is born.", "A calf stays close to its mother in the field."] },
  { mother: "sheep", baby: "lamb", line: "A lamb wags its tail as it drinks its mother's milk.", more: ["A lamb knows its mother by her baa.", "Lambs run and jump together in spring."] },
  { mother: "horse", baby: "foal", line: "A foal stands up soon after it is born, then drinks its mother's milk.", more: ["A foal has long legs to keep up with its mother.", "A foal lies down in the grass for lots of naps."] },
  { mother: "goat", baby: "kid", line: "A kid drinks its mother's milk, then starts to climb.", more: ["A kid knows its mother by her call.", "Young goats love to jump and play."] },
  { mother: "pig", baby: "piglet", line: "Piglets line up to drink their mother's milk.", more: ["Each piglet has its own place to drink.", "Piglets snuggle up together to keep warm."] },
  { mother: "cat", baby: "kitten", line: "A kitten drinks its mother's milk and purrs.", more: ["A kitten's eyes open about a week after it is born.", "A mother cat licks her kittens to keep them clean."] },
  { mother: "dog", baby: "puppy", line: "A puppy drinks its mother's milk until its teeth grow.", more: ["A puppy is born with its eyes shut.", "Puppies play together and learn from their mother."] },
  { mother: "seal", baby: "pup", line: "A seal pup drinks rich milk and grows fast.", more: ["A grey seal pup has white, fluffy fur.", "A mother seal knows her pup by its smell."] },
  { mother: "bear", baby: "cub", line: "A bear cub drinks its mother's milk in the winter den.", more: ["A bear cub is born very small, in the middle of winter.", "A bear cub stays with its mother for more than a year."] },
  // The deer mother is drawn as a hind (games/hind.webp): the deer word picture is a stag, and a mother
  // with antlers would teach the wrong thing.
  // Four more pairs (owner, 7 Dec 2026: "do the no 4"). Their babies are game pictures in games/babies/,
  // not word pictures (see BABY_ART).
  { mother: "hedgehog", baby: "hoglet", line: "A hoglet drinks its mother's milk in a nest of leaves.", more: ["A new hoglet has soft, white spines.", "After a few weeks, a hoglet follows its mother out of the nest."] },
  { mother: "rabbit", baby: "kit", line: "A rabbit kit drinks its mother's milk in a nest of fur and grass.", more: ["A kit is born with no fur and its eyes shut.", "A mother rabbit feeds her kits just once or twice a day."] },
  { mother: "hare", baby: "leveret", line: "A leveret drinks its mother's milk once a day, at dusk.", more: ["A leveret is born with fur and its eyes open.", "A leveret hides alone in the grass and keeps very still."] },
  { mother: "llama", baby: "cria", line: "A cria stands up soon after it is born, then drinks its mother's milk.", more: ["A cria has soft, fluffy wool.", "A cria stays close to its mother in the herd."] },
  { mother: "deer", baby: "fawn", line: "A fawn hides in the long grass between drinks of milk.", more: ["A fawn has white spots that help it hide.", "A fawn keeps still and quiet while its mother finds food."] },
];

// Other mothers on the list whose young can share a baby's name, so they never meet in a round:
// a dog's puppy is also called a pup, and a red deer's young is called a calf.
export const ALSO = { pup: ["dog"], calf: ["deer"], kitten: ["rabbit"] };
// Babies with no word picture: their game picture.
export const BABY_ART = { hoglet: "hoglet", kit: "kit", leveret: "leveret", cria: "cria" };

export const nameOf = (id) => id.replaceAll("-", " ");
const an = (word) => (/^[aeiou]/i.test(word) ? "an" : "a");
export const pairOf = (baby) => PAIRS.find((p) => p.baby === baby);
export const motherOf = (baby) => pairOf(baby)?.mother;
// Every mother on the list a baby's name could fairly belong to.
export const mothersFor = (baby) => [motherOf(baby), ...(ALSO[baby] || [])];
export const matchesOnBoard = (baby, mothers) => mothers.filter((m) => mothersFor(baby).includes(m)).length;
// The fact said when the baby gets home: one of three at random, or the milk line when no rand is given.
export const factsOf = (baby) => [pairOf(baby).line, ...(pairOf(baby).more || [])];
export const rightLine = (baby, rand) => (rand ? factsOf(baby)[Math.floor(rand() * factsOf(baby).length)] : pairOf(baby).line);
// A wrong mother says who she is: "I'm a sheep. A calf's mother is a cow."
export const wrongLine = (baby, mother) => `I'm ${an(nameOf(mother))} ${nameOf(mother)}. ${an(nameOf(baby)) === "an" ? "An" : "A"} ${nameOf(baby)}'s mother is ${an(nameOf(motherOf(baby)))} ${nameOf(motherOf(baby))}.`;

function shuffled(list, rand) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// A pure, seeded round: the babies in the meadow (in order) and the mothers along the bottom (in order).
// No baby could fairly go to two mothers on the board. recent: the babies of the last round, which only
// come back once every other pair is used (owner, 25 November 2026: rounds felt the same), so with 15
// pairs every round is all new.
export function buildRound(level, rand = Math.random, recent = []) {
  const cfg = SETTINGS[level];
  const seen = new Set(recent);
  for (let attempt = 0; attempt < 500; attempt++) {
    const chosen = [];
    const order = [...shuffled(PAIRS.filter((p) => !seen.has(p.baby)), rand), ...shuffled(PAIRS.filter((p) => seen.has(p.baby)), rand)];
    for (const p of order) {
      if (chosen.length === cfg.pairs) break;
      const next = [...chosen, p];
      const mothers = next.map((x) => x.mother);
      if (next.every((x) => matchesOnBoard(x.baby, mothers) === 1)) chosen.push(p);
    }
    if (chosen.length < cfg.pairs) continue;
    const babies = shuffled(chosen.map((p) => p.baby), rand);
    let mothers = shuffled(chosen.map((p) => p.mother), rand);
    // The mothers never stand in the same order as the babies, so position gives nothing away.
    for (let k = 0; k < 20 && mothers.every((m, i) => motherOf(babies[i]) === m); k++) mothers = shuffled(mothers, rand);
    return { level, babies, mothers };
  }
  throw new Error("No fair Nursery Round-up round");
}

// Spoken lines, shared by the view and the narration bank.
export const PICK_FIRST = "Pick a baby first, then its mother.";
export const START_PICTURES = "Tap a baby, then tap its mother.";
export const START_CARDS = "Read the name card, then tap the baby's mother.";
// Everything Nursery Round-up can say: every name (tapped), each right line and each wrong mother.
export function voiceLines() {
  const lines = [PICK_FIRST, START_PICTURES, START_CARDS];
  const mothers = [...new Set(PAIRS.map((p) => p.mother))];
  for (const m of mothers) lines.push(nameOf(m));
  for (const p of PAIRS) {
    lines.push(nameOf(p.baby), ...factsOf(p.baby));
    for (const m of mothers) if (!mothersFor(p.baby).includes(m)) lines.push(wrongLine(p.baby, m));
  }
  return lines;
}
