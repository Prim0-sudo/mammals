// Symbols on the Sort It buttons and setup cards in place of animal pictures, which children took
// for the answer (owner, 19 November 2026): a tick and a cross for Mammal or not, a hill and waves for
// Land or water, a house and a plate for Home or food, a body outline and a motion arrow for Body part or movement.

// Painted icons (owner, 30 November 2026; docs/sort-icons-2026-11-30): still objects, never animals or
// answer words, in the menu tiles' painted style: tick and cross badges, a patch of land and a wave, a
// cottage and a plate, a pointing hand and a running shoe.
const painted = (name) => `<img src="assets/painted/sort/${name}.webp" alt="" draggable="false">`;
export const SORT_ICONS = Object.fromEntries(["tick", "cross", "land", "water", "home", "food", "body", "move"].map((n) => [n, painted(n)]));
