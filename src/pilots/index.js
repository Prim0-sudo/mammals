// New game ideas to try (docs/GAME-PITCHES.md). They sit beside the finished games until the owner picks.
import { Game as Dam } from "./dam.js";
import { Game as Store } from "./store.js";
import { Game as Net } from "./net.js";
import { Game as Prints } from "./prints.js";

export const PILOTS = [
  { id: "dam", title: "Beaver Dam", kind: "Education", line: "Pick the logs that fill each gap exactly.", image: "beaver", Game: Dam },
  { id: "store", title: "Squirrel's Secret Store", kind: "Education", line: "Watch where the nuts go, then find them in the snow.", image: "red-squirrel", Game: Store },
  { id: "net", title: "Bubble Net", kind: "Arcade", line: "Close a ring of bubbles round the fish.", image: "whale", Game: Net },
  { id: "prints", title: "Whose Footprints?", kind: "Education", line: "Follow the prints in the snow and work out who made them.", image: "footprint", Game: Prints },
];

// Joins a pilot to this app's game shell.
export class PilotView {
  constructor(game, root, meta) {
    this.pilot = new meta.Game(root, {
      reduced: () => game.reduced(),
      held: () => game.paused || document.hidden,
      tone: (f, d) => game.audio.tone(f, d),
      speak: (text) => game.audio.speak(text),
      say: (text) => game.audio.say(text),
      art: (id) => game.topic.items.find((x) => x.id === id)?.image || "",
      confetti: (stars, from) => game.confetti([0, 40, 75, 120][stars], { from }),
      leave: () => game.pilots(null, meta.id),
    }, meta);
  }
  backLabel() { return "New ideas"; }
  back() { return false; }
  setPaused(paused) { this.pilot.setPaused(paused); }
  destroy() { this.pilot.destroy(); }
}
