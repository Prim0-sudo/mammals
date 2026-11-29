export function shuffle(items, random = Math.random) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
export const normalise = (text, topic) =>
  text.normalize(topic.text.normalisation).toLocaleLowerCase(topic.locale);
export const letters = (text, topic) =>
  [...normalise(text, topic)].filter((c) => topic.text.alphabet.includes(c));
export const eligible = (topic, mode) =>
  topic.items.filter(
    (x) =>
      x.kind === "word" ||
      topic.categoryIntroductions.includeInModes.includes(mode),
  );
export const makeChoices = (item, pool) =>
  shuffle([item, ...shuffle(pool.filter((x) => x.id !== item.id)).slice(0, 2)]);
export const stars = (score, total) =>
  total && score / total >= 0.85 ? 3 : total && score / total >= 0.55 ? 2 : 1;
export const removeWheelItem = (items, id) => items.filter((x) => x.id !== id);
export function supportedCounts(topic) {
  const n = eligible(topic, "flip").length;
  return topic.sessions.supportedFlipWordCounts.filter((x) => x <= n).length
    ? topic.sessions.supportedFlipWordCounts.filter((x) => x <= n)
    : [n];
}
export function makeFlipDeck(items, count) {
  if (!Number.isInteger(count) || count < 1 || count > items.length)
    throw Error("Unsupported board size");
  return shuffle(
    shuffle(items)
      .slice(0, count)
      .flatMap((item) => [
        { id: item.id + "-a", item },
        { id: item.id + "-b", item },
      ]),
  );
}
export function takeSession(pool, count, queue) {
  const retained = queue?.filter((x) => pool.some((p) => p.id === x.id));
  const current = retained?.length ? retained : shuffle(pool);
  return { items: current.slice(0, count), remaining: current.slice(count) };
}
// A two-sided sort (Mammal or not?, 82 against 32) plays its whole pool, so a plain shuffle can bunch
// the smaller side at the end. Each block of ten cards gets its fair share of both sides, shuffled
// within the block, so a child who stops early still meets both (29 November 2026). Sorts with more
// than two sides are left as dealt.
export function spreadTwoSides(items, sideOf, block = 10, random = Math.random) {
  const sides = new Map();
  for (const x of items) sides.set(sideOf(x), [...(sides.get(sideOf(x)) || []), x]);
  if (sides.size !== 2) return items;
  const [small, big] = [...sides.values()].sort((a, b) => a.length - b.length).map((list) => shuffle(list, random));
  const total = small.length, out = [];
  let used = 0;
  for (let start = 0; start < items.length; start += block) {
    const end = Math.min(items.length, start + block);
    const target = Math.round((end * total) / items.length);
    out.push(...shuffle([...small.splice(0, target - used), ...big.splice(0, end - start - (target - used))], random));
    used = target;
  }
  return out;
}
export function restoreSession(unplayed, remaining) {
  return [
    ...new Map(
      [...unplayed, ...remaining].map((item) => [item.id, item]),
    ).values(),
  ];
}
export function mistakeStage(misses, limit) {
  return misses === 0
    ? 0
    : misses >= limit
      ? 10
      : Math.max(1, Math.min(9, Math.round((misses * 9) / (limit - 1))));
}
