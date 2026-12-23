// Sort It rules (Insects pattern, blueprint v7.0): each sort is authored on its own, not taken
// from the word groups, so a word is only asked where its answer is clear. Words without a
// membership in a rule are left out of that sort. Members may name words still waiting for a
// picture; they join the sort once they are in the topic. A rule whose groups have no words yet
// shows on the setup screen but cannot be played until its words arrive. Draft wording,
// 22 November 2026 (vocabulary plan), for teacher review.
import { wordOrder } from "./word-order.js";
import { families } from "./families.js";

const ids = (text) => text.split(" ");
// Water and both come from the families, so a whale, dolphin or seal added later sorts right without a list to
// keep up (9 Dec 2026: fin whale, vaquita, grey seal and others had fallen into Land).
const fam = (id) => families.find((f) => f.id === id)?.members || [];
const water = [...fam("whales"), ...fam("dolphins"), ...fam("sea-cows"), "sea-otter"];
// Mammals that live on land and in water, so they are left out of Land or water? Seals, sea lions and
// walruses rest and have their pups on land, so they count as both (final check, 29 November 2026).
const both = [...fam("seals"), ...ids("hippopotamus pygmy-hippopotamus polar-bear platypus otter beaver capybara water-vole water-shrew moose malayan-tapir lowland-tapir")];

// Mammal or not? and Land or water? ask a fair mix of well-known animals and the ones children take for something else,
// about as many on each side, so the answer is not nearly always the same (24 Dec 2026, as in Birds and Fish).
const MAMMALS = ids("cat dog lion elephant giraffe monkey human horse cow pig mouse rabbit bear fox hedgehog kangaroo bat platypus echidna whale blue-whale orca dolphin porpoise narwhal seal walrus manatee sea-otter beaver nine-banded-armadillo sugar-glider");
const LAND = ids("elephant giraffe tiger zebra monkey kangaroo camel horse cow sheep deer cat fox bear rabbit squirrel hedgehog mole sloth chimpanzee rhinoceros okapi gibbon fennec-fox nine-banded-armadillo");

const EGG_NOTE = "It lays eggs, but it still feeds its babies milk, so it is a mammal.";

export const sortingRules = [
  {
    id: "mammal-or-not",
    question: "Mammal or not?",
    note: "A mammal has hair or fur at some time in its life, breathes air and feeds its babies on milk. Birds, reptiles, amphibians and fish are animals too, but they are not mammals.",
    groups: [
      { id: "mammal", icon: "tick", label: "Mammal", imageId: "lion", members: MAMMALS, explanation: "It is a mammal. It has hair at some time in its life, breathes air and feeds its babies on milk.", itemNotes: { platypus: EGG_NOTE, echidna: EGG_NOTE } },
      { id: "not-mammal", icon: "cross", label: "Not a mammal", imageId: "robin", members: wordOrder.neighbours, explanation: "It is an animal, but not a mammal. It does not feed its babies on milk." },
    ],
  },
  {
    id: "land-or-water",
    question: "Land or water?",
    note: "Sort by where the mammal spends most of its life: on land, or in the sea and rivers. Sea mammals still come up to breathe air. Mammals that live on both, such as the hippopotamus, the otter and the polar bear, are left out.",
    groups: [
      { id: "land", icon: "land", label: "Land", imageId: "zebra", members: LAND.filter((id) => !water.includes(id) && !both.includes(id)), explanation: "This mammal lives on land." },
      { id: "water", icon: "water", label: "Water", imageId: "dolphin", members: water, explanation: "This mammal lives in the water and comes up to breathe air." },
    ],
  },
  {
    id: "home-or-food",
    question: "Home or food?",
    note: "Sort by what the word names: a place where mammals rest and raise their young, or something they eat or drink.",
    groups: [
      { id: "home", icon: "home", label: "Home", imageId: "burrow", members: wordOrder.homes, explanation: "This is a place where mammals rest or raise their young." },
      { id: "food", icon: "food", label: "Food", imageId: "fruit", members: ids("grass hay bamboo leaf fruit berries seed nuts seagrass krill milk water"), explanation: "This is something mammals eat or drink." },
    ],
  },
  {
    id: "body-or-movement",
    question: "Body part or movement?",
    note: "Sort by what the word names: a part of the body you can point to, or a way of moving.",
    groups: [
      { id: "body-part", icon: "body", label: "Body part", imageId: "paw", members: wordOrder.body.filter((id) => !["lungs", "stripes", "spots", "warm-blooded"].includes(id)), explanation: "This word names a part of a mammal's body." },
      { id: "movement", icon: "move", label: "Movement", imageId: "hop", members: wordOrder.movement.filter((id) => !["carry", "hang", "stretch"].includes(id)), explanation: "This word names a way mammals move." },
    ],
  },
  {
    // Warm-blooded or cold-blooded? (owner, 14 Dec 2026). Every mammal and every bird makes its own heat; reptiles,
    // amphibians and fish do not. Birds sit on the warm side on purpose: warm-blooded does not mean mammal. It draws at
    // random, so the warm side is a short list of familiar mammals plus the birds, to keep the two sides even.
    id: "warm-or-cold",
    question: "Warm-blooded or cold-blooded?",
    note: "Warm-blooded animals, like every mammal and every bird, make their own body heat. Cold-blooded animals, like lizards, frogs and most fish, are as warm or as cold as the air or water around them.",
    groups: [
      { id: "warm", icon: "warm", label: "Warm-blooded", imageId: "fox", members: ids("fox dog cat cow horse rabbit mouse bear").concat(fam("birds")), explanation: "It is warm-blooded. Mammals and birds make their own body heat." },
      { id: "cold", icon: "cold", label: "Cold-blooded", imageId: "lizard", members: [...fam("reptiles"), ...fam("amphibians"), ...fam("fish")], explanation: "It is cold-blooded. Its body is as warm or as cold as the air or water around it." },
    ],
  },
  {
    // Which family? offers three families each turn: the right one and two others.
    id: "which-family",
    question: "Which family?",
    note: "Each mammal belongs to a family, such as the cat family, the rodents or the whales. Each turn offers three families.",
    choices: 3,
    cover: ["cats", "whales"],
    groups: families.map((f) => ({ id: f.id, label: f.label, imageId: f.imageId, members: f.members, explanation: f.explanation, side: f.groupId })),
  },
];

export const sortingRule = (id) => sortingRules.find((rule) => rule.id === id);
export const sortingGroup = (rule, item) => rule?.groups.find((group) => group.members.includes(item.id));
export const sortingPool = (rule, words) => words.filter((item) => sortingGroup(rule, item));
