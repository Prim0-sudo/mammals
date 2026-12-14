// Symbols on the Sort It buttons and setup cards in place of animal pictures, which children took
// for the answer (owner, 19 November 2026): a tick and a cross for Mammal or not, a hill and waves for
// Land or water, a house and a plate for Home or food, a body outline and a motion arrow for Body part or movement.

// Painted icons (owner, 30 November 2026; docs/sort-icons-2026-11-30): still objects, never animals or
// answer words, in the menu tiles' painted style: tick and cross badges, a patch of land and a wave, a
// cottage and a plate, a pointing hand and a running shoe.
const painted = (name) => `<img src="assets/painted/sort/${name}.webp" alt="" draggable="false">`;
export const SORT_ICONS = Object.fromEntries(["tick", "cross", "land", "water", "home", "food", "body", "move"].map((n) => [n, painted(n)]));

// Warm-blooded or cold-blooded? (owner, 14 Dec 2026): a sun and a snowflake, drawn here until painted icons in the
// same style join assets/painted/sort/ (then add "warm" and "cold" to the painted list above and drop these).
const drawn = (body) => `<svg viewBox="0 0 100 100" aria-hidden="true">${body}</svg>`;
const rays = Array.from({ length: 8 }, (_, i) => `<line x1="50" y1="10" x2="50" y2="24" transform="rotate(${i * 45} 50 50)"/>`).join("");
const arm = `<line x1="50" y1="50" x2="50" y2="12"/><polyline points="40,20 50,30 60,20" fill="none"/>`;
SORT_ICONS.warm = drawn(`<g stroke="#e8902a" stroke-width="7" stroke-linecap="round">${rays}</g><circle cx="50" cy="50" r="19" fill="#f6b73c" stroke="#e8902a" stroke-width="5"/>`);
SORT_ICONS.cold = drawn(`<g stroke="#3b8fd1" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">${Array.from({ length: 6 }, (_, i) => `<g transform="rotate(${i * 60} 50 50)">${arm}</g>`).join("")}</g><circle cx="50" cy="50" r="6" fill="#3b8fd1"/>`);
