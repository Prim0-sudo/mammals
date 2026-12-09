// Short vowels (CVC) in Phonics: the words, the short word read for an animal shown by its species name,
// and the line its voice clip says. Kept apart from the view so the voice build can read it in Node.
// CVC here means consonant, short vowel, consonant sounds: sh, th, ck, ng, tch, ll and ss are one sound each.
export const CVC_IDS = new Set(["cat", "dog", "rat", "pig", "bat", "cub", "kid", "den", "dig", "run", "hop"]);
// Since vocabulary plan v2 (30 November 2026) the animals show their species names ("house cat"), which
// cannot be sounded out. Phonics keeps the short word to read under the same picture.
export const CVC_READ = { cat: "cat", dog: "dog", rat: "rat", bat: "bat" };
export const cvcWord = (item) => (CVC_READ[item.id] ? { ...item, name: CVC_READ[item.id] } : item);
// Like Weekly sight words (pack v2, owner 8 Dec 2026): Kokoro says a lone word badly, so each word is
// recorded as "The word is... cat." and the clip keeps only the last word (tools/voice/cut-word.mjs).
export const cvcLine = (word) => `The word is... ${word}.`;
