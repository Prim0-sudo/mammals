// Guided lessons (9 Dec 2026): the route shapes a lesson step may open (docs/lessons/LESSON-FRAME.md, "Routes a step
// can open") and a check that each one points at something real. The lesson player opens routes; the test runs
// routeProblem over every step of all 20 lessons so a typo fails the build instead of a class.
export const ROUTE_KEYS = {
  song: ["song"],
  deck: ["deck", "slide"],
  video: ["video"],
  media: ["media", "scope"],
  words: ["words", "family"],
  knowledge: ["knowledge"],
  mode: ["mode", "group", "family", "rule", "count", "reveal", "scope"],
  game: ["game", "level"],
  phonics: ["phonics", "week", "group", "word", "item", "line"],
  wordplay: ["wordplay"],
  arts: ["arts", "item", "level"],
  craft: ["craft"],
  menu: ["menu"],
};
export const routeKind = (route) => Object.keys(ROUTE_KEYS).find((k) => route && k in route);
export const SONG_IDS = ["hello-1", "hello-2", "hello-3", "goodbye-1", "goodbye-2", "goodbye-3", "theme-1", "theme-2", "theme-3", "theme-4", "theme-5", "theme-6"];
export const videoKey = (src) => src.replace(/^assets\/media\//, "").replace(/^story-/, "").replace(/(-lesson)?-v\d+\.mp4$/, "");

// data: { decks: {id: slideCount}, videos: Set, groups: Set, families: Set, knowledge: Set, modes: Set, sortRules: Set,
//   games: Set, phonics: Set, sightWeeks, wordPlayWeeks, worksheets: Set, trace: Set, traceLevels: Set, pixels: Set,
//   crafts: Set, flashcardScopes: Set, words: Set, reading: Set, lessons: Set, collections: Set }
export function routeProblem(route, data) {
  const kind = routeKind(route);
  if (!kind) return `unknown route ${JSON.stringify(route)}`;
  const extra = Object.keys(route).filter((k) => !ROUTE_KEYS[kind].includes(k));
  if (extra.length) return `${kind} route has unknown keys: ${extra.join(", ")}`;
  const no = (what, id) => `no ${what} "${id}"`;
  const has = (set, id) => set.has(id);
  // A step may narrow to a topic lesson or a collection (Lesson 17's Lookalikes, 11 Dec 2026).
  const scopeProblem = (scope) => scope && Object.entries(scope).some(([k, v]) => !(k === "lesson" ? data.lessons : k === "collection" ? data.collections : null)?.has(v)) && `bad scope ${JSON.stringify(scope)}`;
  switch (kind) {
    case "song": return SONG_IDS.includes(route.song) ? "" : no("song", route.song);
    case "deck": {
      const n = data.decks[route.deck];
      if (n === undefined) return no("deck", route.deck);
      return Number.isInteger(route.slide) && route.slide >= 0 && route.slide < n ? "" : `deck ${route.deck} has no slide index ${route.slide} (0–${n - 1})`;
    }
    case "video": return has(data.videos, route.video) ? "" : no("video", route.video);
    case "media":
      if (route.media === "videos") return "";
      if (route.media === "flashcards") return !route.scope || has(data.flashcardScopes, route.scope) ? "" : no("flashcard scope", route.scope);
      return no("media tab", route.media);
    case "words":
      if (!has(data.groups, route.words)) return no("word group", route.words);
      return !route.family || route.family === "all" || has(data.families, route.family) ? "" : no("family", route.family);
    case "knowledge": return route.knowledge === "all" || route.knowledge === "safety" || has(data.knowledge, route.knowledge) ? "" : no("knowledge group", route.knowledge);
    case "mode": {
      if (!has(data.modes, route.mode)) return no("activity", route.mode);
      if (route.group && route.group !== "all" && !has(data.groups, route.group)) return no("word group", route.group);
      if (route.family && route.family !== "all" && !has(data.families, route.family)) return no("family", route.family);
      if (route.mode === "sort" && !has(data.sortRules, route.rule)) return no("sort", route.rule);
      if (route.count !== undefined && ![10, 20, 30, 60, "all"].includes(route.count)) return `bad count ${route.count}`;
      if (route.reveal && !["mosaic", "pixel", "silhouette"].includes(route.reveal)) return `bad reveal ${route.reveal}`;
      return scopeProblem(route.scope) || "";
    }
    case "game":
      if (!has(data.games, route.game)) return no("game", route.game);
      return ["easy", "medium", "hard"].includes(route.level) ? "" : `game ${route.game} needs level easy, medium or hard`;
    case "phonics": {
      if (!has(data.phonics, route.phonics)) return no("phonics section", route.phonics);
      if (route.week !== undefined && !(route.week >= 1 && route.week <= data.sightWeeks)) return `no sight-word week ${route.week}`;
      if (route.group && !has(data.groups, route.group)) return no("word group", route.group);
      if (route.word && !has(data.words, route.word)) return no("word", route.word);
      if (route.line && !has(data.reading, route.line)) return no("reading line", route.line);
      return "";
    }
    case "wordplay": return route.wordplay >= 1 && route.wordplay <= data.wordPlayWeeks ? "" : `no Word Play week ${route.wordplay}`;
    case "arts": {
      const sets = { worksheets: data.worksheets, trace: data.trace, colour: data.trace, pixels: data.pixels };
      if (!sets[route.arts]) return no("Arts & Sheets section", route.arts);
      if (route.level) return route.arts === "trace" && data.traceLevels.has(route.level) ? "" : `bad level ${route.level}`;
      return !route.item || has(sets[route.arts], route.item) ? "" : no(`${route.arts} item`, route.item);
    }
    case "craft": return has(data.crafts, route.craft) ? "" : no("craft", route.craft);
    case "menu": return route.menu === "games" ? "" : no("menu", route.menu);
  }
  return "";
}
