// Every line the newer games say aloud, for the recordings (src/topics/narration-lines.js). It must match the text in
// the games exactly: a clip is found by its text. tests/pilots.test.js checks the fixed lines against the games.
import { GAPS, WIDE, ways, list } from "./dam.js";
import { ANIMALS, ORDER, ASK, YES, clues, guessLine, wrongLine } from "./prints.js";
import { ROUNDS } from "./store.js";
import { number, capital, plural } from "./kit.js";

const upTo = (n, fn) => Array.from({ length: n }, (_, i) => fn(i + 1));
const orders = (a) => (a.length < 2 ? [a] : a.flatMap((x, i) => orders([...a.slice(0, i), ...a.slice(i + 1)]).map((o) => [x, ...o])));
const dam = [
  ...GAPS.map((g) => `This gap is ${number(g.n)} steps long. Which logs fill it exactly?`),
  ...GAPS.flatMap((g) => ways(g).flatMap((w) => orders(w.map((i) => g.logs[i]))).map((nums) => `${capital(list(nums))} ${nums.length > 1 ? "make" : "makes"} ${number(g.n)}. It fits!`)),
  ...upTo(WIDE, (n) => `Too long! There ${n === 1 ? "is only one step" : `are only ${number(n)} steps`} left. Tap a log in the dam to take it out.`),
  ...upTo(WIDE, (n) => `${capital(number(n))} more ${n === 1 ? "step" : "steps"} to fill.`), "No log fits? Tap one in the dam to take it out.",
  ...upTo(WIDE, (n) => `The gap has ${number(n)} ${n === 1 ? "step" : "steps"} left to fill.`),
  "The dam holds!", "Count the steps in the gap before you pick.", "Every log fitted first time.",
];
const net = [
  "Swim in a ring round the fish. Close the ring of bubbles!", "No fish inside that ring. Swim round a shoal.", "What a net!",
  ...upTo(18, (n) => `You caught ${n} fish.`), "Well fed whale!", "Hungry whale!", "Humpback whales really do blow rings of bubbles to trap fish.",
];
const asked = [...new Set(ORDER.flatMap((id) => clues(id).map(([kind]) => kind)))];
const prints = [
  ...asked.flatMap((k) => [ASK[k].say, ...ORDER.flatMap((id) => clues(id)).filter(([kind]) => kind === k).map(([, v]) => ASK[k].no[v])]), ...Object.values(YES),
  ...ORDER.flatMap((id) => [guessLine(id), `It is a ${ANIMALS[id].name}! You followed every clue.`, ...ORDER.filter((x) => x !== id).map((x) => wrongLine(x, id))]),
  "Super tracker!", "Look for toes, claws, size and how far apart the prints are.",
];
const store = [
  ...ROUNDS.flatMap((r) => [`Watch where the squirrel hides her ${number(r.nuts)} nuts.`, `She is hungry. Where are the ${number(r.nuts)} nuts?`]),
  "Winter comes. Snow covers the ground.", "You have started digging. Keep going!", "No nut here. Think back to where she stopped.",
  ...upTo(3, (n) => `You found one! ${capital(plural(n, "nut"))} to go.`), "All the nuts are found. She has a winter feast!",
  "A full store!", "A nut they forget may grow into a tree.",
];
export const pilotLines = () => [...new Set([...dam, ...net, ...prints, ...store])].filter(Boolean);
