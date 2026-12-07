// Weekly sight words and word families: the owner's classroom plan, shared by every Ludimi theme.
// 36 weeks, a school year (owner, 7 Dec 2026). Each week teaches 4 to 15 sight words and 1 word family.
// The 300 high-frequency words come at the published per-level counts, three weeks per level, in the
// order the classic reading scheme first uses them; "extra" marks the Year 1 and 2 common exception
// words added on top (330 words in all). pj names the scheme book a week follows. The master list is
// storyloom-books readers/sight-words.json (commit 5918391). Each week gets its own short reader book
// (our own series, made with StoryLoom). A book only uses words taught up to its week.
// Keep this file the same in every app. Theme pictures for the family words live in each app's
// sight-word-pictures.js.
export const SIGHT_WEEKS = [
  { week: 1, pj: "1a", words: ["a", "and", "in", "here", "is"], family: "at", familyWords: ["cat", "hat", "mat", "bat"] },
  { week: 2, pj: "1b", words: ["has", "the", "like", "dog", "ball"], family: "ed", familyWords: ["red", "bed", "fed", "Ted"] },
  { week: 3, pj: "1c", words: ["yes", "no", "to", "I"], family: "ip", familyWords: ["lip", "dip", "tip", "sip"] },
  { week: 4, pj: "2a", words: ["some", "they", "are", "for", "this", "can"], family: "ot", familyWords: ["cot", "dot", "pot", "hot"] },
  { week: 5, pj: "2b", words: ["come", "it", "into", "we", "have"], family: "ut", familyWords: ["cut", "hut", "rut", "nut"] },
  { week: 6, pj: "2c", words: ["he", "go", "look", "want", "you"], family: "am", familyWords: ["ham", "ram", "jam", "yam"] },
  { week: 7, pj: "3a", words: ["up", "at", "down", "on", "see", "get", "me"], family: "et", familyWords: ["pet", "net", "wet", "let"] },
  { week: 8, pj: "3b", words: ["please", "with", "one", "that", "help", "good", "an"], family: "it", familyWords: ["sit", "bit", "hit", "pit"] },
  { week: 9, pj: "3c", words: ["give", "was", "school", "man", "water", "says", "full"], extra: ["full"], family: "op", familyWords: ["cop", "pop", "hop", "top"] },
  { week: 10, pj: "4a", words: ["make", "she", "will", "us", "house", "children", "be", "off"], family: "ub", familyWords: ["cub", "rub", "hub", "tub"] },
  { week: 11, pj: "4b", words: ["there", "then", "put", "his", "big", "little", "my", "two"], family: "an", familyWords: ["van", "tan", "pan", "fan"] },
  { week: 12, pj: "4c", words: ["her", "him", "what", "do", "all", "or", "not"], family: "eg", familyWords: ["beg", "peg", "leg", "keg"] },
  { week: 13, pj: "5a", words: ["by", "where", "now", "them", "of", "about", "said", "so", "after"], family: "ig", familyWords: ["dig", "pig", "wig", "fig"] },
  { week: 14, pj: "5b", words: ["pull", "out", "must", "but", "had", "our", "from", "as"], family: "ock", familyWords: ["rock", "sock", "lock", "block"] },
  { week: 15, pj: "5c", words: ["more", "who", "other", "which", "again", "know", "how", "ask"], family: "ug", familyWords: ["bug", "mug", "hug", "tug"] },
  { week: 16, pj: "6a", words: ["if", "best", "your", "very", "much", "three", "their", "own", "time"], family: "ap", familyWords: ["lap", "map", "tap", "cap"] },
  { week: 17, pj: "6b", words: ["live", "love", "friend", "today", "when", "next", "old", "does", "because"], family: "en", familyWords: ["ten", "men", "hen", "den"] },
  { week: 18, pj: "6c", words: ["every", "day", "been", "before", "find", "father", "door", "Mr", "Mrs"], family: "ick", familyWords: ["sick", "lick", "pick", "wick"] },
  { week: 19, pj: "7a", words: ["fast", "along", "too", "nice", "bring", "always", "call", "another", "wish", "could", "would", "morning"], family: "oll", familyWords: ["doll", "roll", "toll", "troll"] },
  { week: 20, pj: "7b", words: ["were", "think", "hope", "send", "many", "buy", "blue", "never", "did", "just", "right"], family: "uck", familyWords: ["buck", "luck", "tuck", "duck"] },
  { week: 21, pj: "7c", words: ["place", "present", "holiday", "road", "cream", "rain", "woods", "back", "first", "new", "over"], extra: ["back", "first", "new", "over"], family: "ack", familyWords: ["sack", "rack", "pack", "Jack"] },
  { week: 22, pj: "8a", words: ["long", "came", "last", "week", "head", "night", "made", "went", "once", "open", "black"], family: "ell", familyWords: ["bell", "sell", "tell", "well"] },
  { week: 23, pj: "8b", words: ["got", "only", "name", "use", "white", "mean", "nothing", "better", "than", "under", "people"], family: "ill", familyWords: ["bill", "fill", "pill", "mill"] },
  { week: 24, pj: "8c", words: ["left", "year", "bad", "beautiful", "these", "those", "both", "until", "push", "clothes", "Christmas"], family: "oss", familyWords: ["boss", "toss", "cross", "floss"] },
  { week: 25, pj: "9a", words: ["show", "turn", "try", "climb", "sometimes", "hold", "its", "pretty", "without", "anyone", "also", "together", "course"], family: "ull", familyWords: ["dull", "skull", "hull", "gull"] },
  { week: 26, pj: "9b", words: ["having", "through", "someone", "six", "small", "doing", "same", "far", "while", "it's", "ready", "real", "each"], family: "ink", familyWords: ["pink", "sink", "wink", "link"] },
  { week: 27, pj: "9c", words: ["making", "set", "against", "win", "part", "grass", "floor", "building", "face", "mind", "child", "wild"], extra: ["mind", "child", "wild"], family: "in", familyWords: ["pin", "tin", "bin", "fin"] },
  { week: 28, pj: "10a", words: ["near", "large", "behind", "move", "start", "past", "around", "close", "else", "might", "young", "during", "side", "become"], family: "ab", familyWords: ["cab", "crab", "tab", "dab"] },
  { week: 29, pj: "10b", words: ["quite", "further", "feel", "anything", "few", "we'll", "able", "wrong", "hard", "though", "most", "however", "although"], family: "id", familyWords: ["lid", "kid", "skid", "grid"] },
  { week: 30, pj: "10c", words: ["leave", "getting", "stay", "light", "seen", "minutes", "sure", "busy", "coming", "food", "cold", "gold", "told"], extra: ["cold", "gold", "told"], family: "ob", familyWords: ["job", "sob", "rob", "blob"] },
  { week: 31, pj: "11a", words: ["knew", "news", "thought", "sign", "done", "whose", "enough", "perhaps", "oh", "pay", "led", "ground", "heard", "cover", "whole"], family: "ud", familyWords: ["mud", "bud", "thud", "spud"] },
  { week: 32, pj: "11b", words: ["even", "poor", "need", "report", "early", "different", "still", "front", "plan", "ago", "air", "low", "land", "questions", "met"], family: "ish", familyWords: ["fish", "dish", "swish", "squish"] },
  { week: 33, pj: "11c", words: ["later", "son", "between", "story", "several", "business", "kind", "sorry", "hair", "post", "class", "pass", "plant", "path", "bath"], extra: ["class", "pass", "plant", "path", "bath"], family: "ash", familyWords: ["dash", "crash", "splash", "flash"] },
  { week: 34, pj: "12a", words: ["everybody", "great", "break", "steak", "hour"], extra: ["everybody", "great", "break", "steak", "hour"], family: "ing", familyWords: ["king", "ring", "wing", "swing"] },
  { week: 35, pj: "12b", words: ["prove", "improve", "sugar", "eye", "should"], extra: ["prove", "improve", "sugar", "eye", "should"], family: "amp", familyWords: ["lamp", "ramp", "damp", "stamp"] },
  { week: 36, pj: "12c", words: ["any", "half", "money", "parents"], extra: ["any", "half", "money", "parents"], family: "ump", familyWords: ["bump", "pump", "lump", "dump"] },
];

// Every sight word in the order the weeks teach them (the name is kept from the first plan; it now holds 330).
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
