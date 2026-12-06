// Weekly sight words and word families: the owner's classroom plan (2 December 2026), shared by
// every Ludimi theme. 25 weeks; each week teaches 4 sight words plus 1 word family. Since 6 Dec 2026
// the sight words follow the order Peter and Jane (Ladybird Key Words) first uses them, to match the
// weekly readers; the master list is storyloom-books readers/sight-words.json (commit dd5a930). Each week will also get its own short reader book (our
// own series, made with StoryLoom). A book only uses words taught up to its week.
// Keep this file the same in every app. Theme pictures for the family words live in each app's
// sight-word-pictures.js.
export const SIGHT_WEEKS = [
  { week: 1, words: ["and", "here", "is", "the"], family: "at", familyWords: ["cat", "hat", "mat", "bat"] },
  { week: 2, words: ["like", "I", "a", "in"], family: "ed", familyWords: ["red", "bed", "fed", "Ted"] },
  { week: 3, words: ["has", "they", "are", "fun"], family: "ip", familyWords: ["lip", "dip", "tip", "sip"] },
  { week: 4, words: ["come", "it", "says", "have"], family: "ot", familyWords: ["cot", "dot", "pot", "hot"] },
  { week: 5, words: ["he", "look", "want", "no"], family: "ut", familyWords: ["cut", "hut", "rut", "nut"] },
  { week: 6, words: ["you", "some", "for", "this"], family: "am", familyWords: ["ham", "ram", "jam", "yam"] },
  { week: 7, words: ["can", "jump", "into", "we"], family: "et", familyWords: ["set", "pet", "net", "wet"] },
  { week: 8, words: ["to", "go", "yes", "home"], family: "it", familyWords: ["sit", "bit", "hit", "pit"] },
  { week: 9, words: ["play", "up", "at", "down"], family: "op", familyWords: ["cop", "pop", "hop", "top"] },
  { week: 10, words: ["on", "see", "get", "me"], family: "ub", familyWords: ["cub", "rub", "hub", "tub"] },
  { week: 11, words: ["please", "with", "one", "that"], family: "an", familyWords: ["van", "man", "pan", "fan"] },
  { week: 12, words: ["help", "good", "an", "give"], family: "eg", familyWords: ["beg", "peg", "leg", "keg"] },
  { week: 13, words: ["boys", "was", "girls", "school"], family: "ig", familyWords: ["dig", "big", "wig", "fig"] },
  { week: 14, words: ["tea", "make", "she", "let"], family: "ock", familyWords: ["rock", "sock", "lock", "block"] },
  { week: 15, words: ["will", "draw", "us", "house"], family: "ug", familyWords: ["bug", "mug", "hug", "tug"] },
  { week: 16, words: ["children", "be", "off", "there"], family: "ap", familyWords: ["lap", "map", "tap", "cap"] },
  { week: 17, words: ["then", "things", "put", "work"], family: "en", familyWords: ["ten", "men", "hen", "den"] },
  { week: 18, words: ["away", "his", "keep", "little"], family: "ick", familyWords: ["sick", "lick", "pick", "wick"] },
  { week: 19, words: ["my", "two", "her", "thank"], family: "oll", familyWords: ["doll", "roll", "toll", "troll"] },
  { week: 20, words: ["him", "what", "do", "all"], family: "uck", familyWords: ["buck", "luck", "tuck", "duck"] },
  { week: 21, words: ["game", "or", "read", "not"], family: "ack", familyWords: ["sack", "back", "pack", "Jack"] },
  { week: 22, words: ["stop", "walk", "by", "where"], family: "ell", familyWords: ["bell", "sell", "tell", "well"] },
  { week: 23, words: ["now", "them", "of", "talk"], family: "ill", familyWords: ["bill", "fill", "pill", "mill"] },
  { week: 24, words: ["about", "eat", "going", "said"], family: "oss", familyWords: ["boss", "toss", "cross", "floss"] },
  { week: 25, words: ["so", "run", "after", "pull"], family: "ull", familyWords: ["dull", "skull", "hull", "gull"] },
];

// Every sight word in the order the weeks teach them (the name is kept from the first plan).
export const FIRST_100 = SIGHT_WEEKS.flatMap((w) => w.words);

// Every sight word and family word taught up to and including a week: a book for that week may
// use these (plus names and simple decodable words the teacher agrees).
export const wordsUpTo = (week) => {
  const weeks = SIGHT_WEEKS.filter((w) => w.week <= week);
  return { sight: weeks.flatMap((w) => w.words), families: weeks.flatMap((w) => w.familyWords) };
};

// A family word split for display: the start (onset) and the family ending (rime), b + at.
export const splitFamilyWord = (word, family) => ({ start: word.slice(0, word.length - family.length), end: word.slice(-family.length) });

// Every word the section says aloud, once each (for the narration bank).
// Kokoro says a lone word badly ("in") but a sentence well, so each word is spoken as "The word is in."
// (owner, 5 Dec 2026).
export const sightSentence = (word) => `The word is ${word}.`;
export const sightWordLines = () => [...new Set(SIGHT_WEEKS.flatMap((w) => [...w.words, ...w.familyWords]))].map(sightSentence);
