// Mammals pictures for the weekly word families (sight-words.js), keyed by the family word.
// The no-blanks rule (owner, 2 December 2026) fills each word in this order: a Mammals vocabulary
// picture, then a Mammals-themed phonics-only picture, then a plain generic picture. Words that
// still have no picture show as a big word card until their painting arrives.
const vocab = (id) => `assets/topics/mammals/vocabulary/${id}.webp`;

export const familyPictures = {
  cat: vocab("cat"),
  bat: vocab("bat"),
  hop: vocab("hop"),
  cub: vocab("cub"),
  dig: vocab("dig"),
  den: vocab("den"),
  duck: vocab("duck"),
  pack: vocab("pack"),
  bill: vocab("bill"),
};
