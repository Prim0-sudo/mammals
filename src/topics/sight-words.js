// Weekly sight words and word families: the owner's classroom plan (2 December 2026), shared by
// every Ludimi theme. 25 weeks; each week teaches 4 sight words, in order, from the First 100
// High Frequency Words, plus 1 word family. Each week will also get its own short reader book (our
// own series, made with StoryLoom). A book only uses words taught up to its week.
// Keep this file the same in every app. Theme pictures for the family words live in each app's
// sight-word-pictures.js.
export const SIGHT_WEEKS = [
  { week: 1, words: ["the", "and", "to", "a"], family: "at", familyWords: ["cat", "hat", "sat", "bat"] },
  { week: 2, words: ["said", "in", "he", "I"], family: "ed", familyWords: ["red", "bed", "fed", "Ted"] },
  { week: 3, words: ["of", "it", "was", "you"], family: "ip", familyWords: ["lip", "dip", "hip", "sip"] },
  { week: 4, words: ["they", "on", "she", "is"], family: "ot", familyWords: ["cot", "dot", "pot", "hot"] },
  { week: 5, words: ["for", "at", "his", "but"], family: "ut", familyWords: ["cut", "hut", "rut", "nut"] },
  { week: 6, words: ["that", "with", "all", "we"], family: "am", familyWords: ["ham", "ram", "jam", "yam"] },
  { week: 7, words: ["can", "are", "up", "had"], family: "et", familyWords: ["set", "let", "bet", "met"] },
  { week: 8, words: ["my", "her", "what", "there"], family: "it", familyWords: ["sit", "bit", "hit", "pit"] },
  { week: 9, words: ["out", "this", "have", "went"], family: "op", familyWords: ["cop", "pop", "hop", "top"] },
  { week: 10, words: ["be", "like", "some", "so"], family: "ub", familyWords: ["cub", "rub", "hub", "tub"] },
  { week: 11, words: ["not", "then", "were", "go"], family: "an", familyWords: ["van", "man", "pan", "ran"] },
  { week: 12, words: ["little", "as", "no", "mum"], family: "eg", familyWords: ["beg", "peg", "leg", "keg"] },
  { week: 13, words: ["one", "them", "do", "me"], family: "ig", familyWords: ["dig", "big", "wig", "fig"] },
  { week: 14, words: ["down", "dad", "big", "when"], family: "ock", familyWords: ["rock", "sock", "lock", "block"] },
  { week: 15, words: ["it's", "see", "looked", "very"], family: "ug", familyWords: ["bug", "mug", "hug", "tug"] },
  { week: 16, words: ["look", "don't", "come", "will"], family: "ap", familyWords: ["lap", "map", "tap", "cap"] },
  { week: 17, words: ["into", "back", "from", "children"], family: "en", familyWords: ["ten", "men", "hen", "den"] },
  { week: 18, words: ["him", "Mr", "get", "just"], family: "ick", familyWords: ["sick", "lick", "pick", "wick"] },
  { week: 19, words: ["now", "came", "oh", "about"], family: "oll", familyWords: ["doll", "roll", "toll", "troll"] },
  { week: 20, words: ["got", "their", "people", "your"], family: "uck", familyWords: ["buck", "luck", "tuck", "duck"] },
  { week: 21, words: ["put", "could", "house", "old"], family: "ack", familyWords: ["sack", "back", "pack", "Jack"] },
  { week: 22, words: ["too", "by", "day", "made"], family: "ell", familyWords: ["bell", "fell", "sell", "tell"] },
  { week: 23, words: ["time", "I'm", "if", "help"], family: "ill", familyWords: ["bill", "fill", "pill", "mill"] },
  { week: 24, words: ["Mrs", "called", "here", "off"], family: "oss", familyWords: ["boss", "toss", "cross", "floss"] },
  { week: 25, words: ["asked", "saw", "make", "an"], family: "ull", familyWords: ["dull", "skull", "hull", "gull"] },
];

// The First 100 High Frequency Words in frequency order (the order the weeks teach them).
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
