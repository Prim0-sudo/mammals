// Mammals pictures for the Consonant blends and Sound families cards, keyed by the shared sound id.
// Each entry is [word with the sound in [brackets], picture word id]. The brackets mark the letters shown
// in red. A sound with no fitting Mammals word shows text only (the card still plays its recording).
// No gaps (28 November 2026): sounds with no fitting vocabulary word use a phonics-only picture from
// assets/topics/mammals/phonics-pictures/ (brief docs/word-art-redo/phonics-gaps-brief.md).
// scripts/create-sound-cards.py makes the small cards from the word pictures; rerun it when a source changes.

export const blendSources = {
  "blend-bl": ["[bl]owhole", "blowhole"], "blend-br": ["[br]anch", "branch"], "blend-cl": ["[cl]aw", "claw"],
  "blend-cr": ["[cr]ab", "crab"],
  "blend-dr": ["[dr]ink", "drink"], "blend-fl": ["[fl]ipper", "flipper"], "blend-fr": ["[fr]uit", "fruit"], "blend-ft": ["li[ft]", "lift"],
  "blend-gl": ["[gl]ide", "glide"],
  "blend-gr": ["[gr]ass", "grass"], "blend-lf": ["wo[lf]", "wolf"], "blend-lk": ["mi[lk]", "milk"], "blend-lp": ["ke[lp]", "kelp"], "blend-lt": ["co[lt]", "colt"],
  "blend-mp": ["ju[mp]", "jump"], "blend-nch": ["bra[nch]", "branch"], "blend-nd": ["po[nd]", "pond"],
  "blend-nk": ["dri[nk]", "drink"], "blend-nt": ["elepha[nt]", "elephant"],
  "blend-pl": ["[pl]atypus", "platypus"], "blend-pr": ["[pr]ey", "prey"], "blend-pt": ["cre[pt]", "crept"],
  "blend-sc": ["[sc]amper", "scamper"], "blend-scr": ["[scr]atch", "scratch"], "blend-shl": ["bu[shl]and", "bushland"],
  "blend-sm": ["[sm]ell", "smell"], "blend-sr": ["[Sr]i Lanka", "sri-lanka"], "blend-sk": ["[sk]in", "skin"], "blend-sl": ["[sl]oth", "sloth"],
  "blend-sn": ["[sn]iff", "sniff"], "blend-sp": ["[sp]ider", "spider"], "blend-st": ["fore[st]", "forest"], "blend-str": ["[str]etch", "stretch"],
  "blend-thr": ["[thr]ee", "three"], "blend-tr": ["[tr]unk", "trunk"], "blend-tw": ["[tw]ins", "twins"],
  "blend-xt": ["e[xt]inct", "extinct"],
};
export const familySources = {
  "short-a": ["c[a]t", "cat"], "short-e": ["[e]lephant", "elephant"], "short-i": ["p[i]g", "pig"],
  "short-o": ["d[o]g", "dog"], "short-u": ["c[u]b", "cub"], ay: ["wh[a]l[e]", "whale"], ee: ["sh[ee]p", "sheep"],
  eye: ["t[i]ger", "tiger"], oh: ["g[oa]t", "goat"], oo: ["m[oo]se", "moose"], "short-oo": ["w[o]lf", "wolf"],
  ar: ["b[ar]n", "barn"], or: ["h[or]se", "horse"], er: ["f[ur]", "fur"], ow: ["c[ow]", "cow"], oy: ["t[oy]", "toy"],
  ear: ["d[eer]", "deer"], air: ["b[ear]", "bear"], ure: ["man[ure]", "manure"], yoo: ["h[u]man", "human"],
  b: ["[b]at", "bat"], k: ["[c]at", "cat"], ch: ["[ch]ew", "chew"], d: ["[d]og", "dog"],
  f: ["[f]ur", "fur"], g: ["[g]oat", "goat"], h: ["[h]op", "hop"], j: ["[j]ump", "jump"], l: ["[l]ion", "lion"],
  m: ["[m]onkey", "monkey"], n: ["[n]ose", "nose"], ng: ["lu[ng]s", "lungs"], p: ["[p]aw", "paw"],
  qu: ["s[qu]irrel", "squirrel"], r: ["[r]at", "rat"], s: ["[s]eal", "seal"], sh: ["[sh]eep", "sheep"],
  t: ["[t]ail", "tail"], th: ["too[th]", "tooth"], "voiced-th": ["brea[th]e", "breathe"], v: ["di[v]e", "dive"],
  w: ["[wh]ale", "whale"], ks: ["fo[x]", "fox"], y: ["[y]ak", "yak"], z: ["[z]ebra", "zebra"], zh: ["camoufla[g]e", "camouflage"],
  tion: ["migra[tion]", "migration"], ture: ["pas[ture]", "pasture"], schwa: ["zebr[a]", "zebra"],
};
const toPictures = (sources) => Object.fromEntries(
  Object.entries(sources).map(([id, [word]]) => [id, { word, src: `assets/topics/mammals/sound-cards/${id}.webp` }]),
);
export const blendPictures = toPictures(blendSources);
export const familyPictures = toPictures(familySources);
