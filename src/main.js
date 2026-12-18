import { topic } from "./topics/mammals.js";
import { validateTopic } from "./core/topic-validator.js";
import { applyTheme } from "./core/theme.js";
import { GameEngine } from "./core/game-engine.js";
validateTopic(topic);
applyTheme(topic);
const game = new GameEngine(topic);
game.init();
window.addEventListener("pagehide", () => game.clean());
// Focus rings only for keyboard users (owner, 18 Dec 2026, from Fish: stray blue rings after taps). The app moves
// focus itself on every screen, which made the browser draw rings for mouse and touch users too.
addEventListener("keydown", (e) => { if (["Tab", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Enter", " "].includes(e.key)) document.documentElement.classList.add("kbd"); }, true);
addEventListener("pointerdown", () => document.documentElement.classList.remove("kbd"), true);
