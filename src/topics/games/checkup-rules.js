// How to play Mammal Check-up. Numbers come from SETTINGS.
import { SETTINGS } from "./checkup.js";

const n = (level) => SETTINGS[level].visitors;
const s = (level) => SETTINGS[level].slips;
const mistakes = (k) => `${k} mistake${k === 1 ? "" : "s"}`;

export const RULES = [
  { title: "How to play", items: [
    "Animals come to the vet one at a time.",
    "The checks are: Hair or fur? Breathes air? Milk for babies?",
    "Then stamp the card: Mammal or Not a mammal.",
    "A mammal says yes to all three checks.",
    "A wrong stamp tells you why. Stamp it again.",
  ] },
  { title: "Levels", items: [
    `Easy: ${n("easy")} visitors that are easy to tell apart. Tap each check to see the answer. The next check glows.`,
    `Medium: ${n("medium")} visitors. Some live in the sea. You answer each check yourself, Yes or No, then see if you were right.`,
    `Hard: ${n("hard")} tricky visitors, like an animal that lays eggs, one that flies, glides or has spines, and one that swims. You get only one check, so pick the one that settles it.`,
  ] },
  { title: "Stars", items: [
    "3 stars: no mistakes. A mistake is a wrong stamp, or on Medium a check answered wrong.",
    `2 stars: up to ${mistakes(s("easy"))} on Easy and Hard, up to ${mistakes(s("medium"))} on Medium.`,
    "1 star: more mistakes than that.",
  ] },
  { title: "Keys", items: [
    "Easy and Hard: 1, 2 and 3 run the checks.",
    "Medium: Y or N answers the next check.",
    "M stamps Mammal, N stamps Not a mammal. Or use Tab and Enter.",
  ] },
];
