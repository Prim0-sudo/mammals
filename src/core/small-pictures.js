// Small copies (assets/small/, 448 px words) for cards and game pieces: a full-size picture on a small card
// held up everything behind it on a first visit (25 Dec 2026). Big views keep the full picture.
export const small = (path) => (path || "").replace(/^assets\/(?!small\/)/, "assets/small/");
