// The picture on each lesson's card in the Lessons list (owner picked the week tabs, 9 Dec 2026): a Mammals word
// picture taken from that lesson's own key words where one has a picture. Lesson 20 (the celebration) has none,
// so it gets the lion. Keys are lesson numbers, values are word ids; the test checks every one is a real word.
export const lessonPictures = {
  1: "tiger", 2: "paw", 3: "trunk", 4: "giant-panda", 5: "mother",
  6: "joey", 7: "bamboo", 8: "predator", 9: "burrow", 10: "hutch",
  11: "rainforest", 12: "sea-ice", 13: "gallop", 14: "swim", 15: "camouflage",
  16: "bird", 17: "dolphin", 18: "binoculars", 19: "stay-back", 20: "lion",
};
// The painted group picture on each week's button (owner picked "Picture and dots", 9 Dec 2026).
export const weekPictures = { 1: "mammals", 2: "life-cycle", 3: "homes", 4: "watching" };
// Each week's title, small over "Week N" on its button (owner, 9 Dec 2026), from that week's lessons.
export const weekTitles = { 1: "Mammals and their bodies", 2: "Babies, food and homes", 3: "Habitats and moving", 4: "Mammal or not? Watching" };

// Words whose picture is the same photo saved under another name (baby.webp is mother.webp), so a lesson card
// never shows one photo twice (owner spotted it on Lesson 5, 12 Dec 2026).
// run.webp and gallop.webp are two near-identical galloping horses, so Lesson 13 shows only one.
export const samePicture = { baby: "mother", run: "gallop" };

// Lesson cards (owner, 13 Dec 2026: "shouldnt have duplicate images ... and remove the ugly white background
// images"). Pictures that look alike count as one (first file name stands for the group); pictures on a white
// box never go on a card; a lesson may keep a picture another card in its week already shows.
export const lookAlike = [
  ["northern-giraffe.webp", "southern-giraffe.webp", "masai-giraffe.webp"],
  ["rhinoceros.webp", "sumatran-rhinoceros.webp", "indian-rhinoceros.webp"],
  ["camel.webp", "hump.webp"],
];
export const cardSkip = [];
export const lessonKeep = {};
