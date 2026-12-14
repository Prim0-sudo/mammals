// Builds the Mammal Discovery Club whole-topic presentation (fitted 28 November 2026) (1920x1080 slides of inline-styled HTML)
// from the words, groups and Knowledge & Safety bank. Pictures come from
// scripts/create-presentation-images.py. usage: node scripts/create-presentation.mjs
import fs from "node:fs";
import { topic } from "../src/topics/mammals.js";
import { groupRows } from "../src/topics/word-order.js";
import { kindOf } from "../src/topics/kind-of.js";

const C = { dark: "#1F4F39", cream: "#FFFBED", paper: "#FBF7EC", mint: "#EEF4E4", sun: "#FFD85C", ink: "#3F4D40", head: "#1F4F39", soft: "#C9DDB8", line: "#E2E8D2", label: "#6B7A5E", answer: "#2B7A4B", letter: "#9C3B2E" };
const FONT = "'Trebuchet MS', 'Arial Rounded MT Bold', Arial, sans-serif";
const esc = (s) => String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
const pic = (id) => `assets/presentation/${id}.jpg`;
// Slide pictures have no pointer arrows, so the word card's "; an arrow points at …" is left off the alt (9 Dec 2026).
const img = (src, alt, size, fit = "contain") => `<img src="${src}" alt="${esc(String(alt).replace(/; an arrow points at [^.]*/, ""))}" style="width:${size}px;height:${size}px;object-fit:${fit};border-radius:20px">`;
const page = (bg, body, pad = "96px 128px 112px") => `<section style="background:${bg};color:${C.ink};font-family:${FONT};padding:${pad};display:flex;flex-direction:column;gap:32px">${body}</section>`;
const heading = (kicker, title) => `<div style="display:flex;flex-direction:column;gap:4px"><p style="font-size:24px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:${C.label}">${esc(kicker)}</p><h2 style="font-size:64px;font-weight:600;line-height:1.15;color:${C.head}">${esc(title)}</h2></div>`;
const darkSlide = (kicker, title, text, footer, picture, alt) =>
  `<section style="background:${C.dark};color:${C.cream};font-family:${FONT};padding:128px;display:flex;flex-direction:row;align-items:center;gap:96px"><div style="flex:1;display:flex;flex-direction:column;gap:28px">${kicker}<h2 style="font-size:112px;font-weight:600;line-height:1.05;color:${C.cream}">${esc(title)}</h2><p style="font-size:40px;line-height:1.3;color:${C.soft}">${esc(text)}</p>${footer ? `<p style="font-size:28px;font-weight:700;color:${C.cream}">${esc(footer)}</p>` : ""}</div><div style="display:flex;align-items:center;justify-content:center;background:${C.cream};border-radius:48px;padding:32px">${img(picture, alt, 680)}</div></section>`;

const words = topic.items.filter((i) => i.kind === "word");
const byId = new Map(words.map((w) => [w.id, w]));
const groups = groupRows.map(([id, label, description]) => ({ id, label, description, words: words.filter((w) => w.categoryId === id) })).filter((g) => g.words.length);
const questions = topic.knowledgeQuestions;
const slides = [];
const add = (id, title, notes, html) => slides.push({ id, title, notes, html });
let letterTurn = 0;

function quickCheck(id, q) {
  // Rotate the choices so the right answer is not always A.
  const turn = letterTurn++ % 3;
  const choices = q.choices.map((c, i) => ({ ...c, right: c.id === q.correctChoiceId, i }));
  const order = [...choices.slice(turn), ...choices.slice(0, turn)];
  const at = order.findIndex((c) => c.right);
  const letter = "ABC"[at];
  const visual = q.visualItemId && byId.get(q.visualItemId);
  const scene = !visual && q.sceneImage; // the Knowledge & Safety teaching scene (landscape)
  const left = visual || scene ? 872 : 128, width = visual || scene ? 920 : 1664;
  const rows = order.map((c, i) => `<div style="position:absolute;left:${left}px;top:${392 + i * 112}px;width:${width}px;height:92px;display:flex;flex-direction:row;align-items:center;gap:20px;background:${C.cream};border:2px solid #D5DEC5;border-radius:24px;padding:0 24px"><p style="font-size:32px;font-weight:600;color:${C.cream};background:${C.letter};width:56px;height:56px;line-height:56px;text-align:center;border-radius:999px">${"ABC"[i]}</p><p style="font-size:32px;line-height:1.2;color:${C.ink}">${esc(c.label)}</p></div>`).join("");
  const picture = visual ? `<div style="position:absolute;left:128px;top:128px;width:680px;height:680px;display:flex;align-items:center;justify-content:center;background:${C.cream};border:2px solid ${C.line};border-radius:32px;padding:30px">${img(pic(visual.id), visual.imageAlt, 620)}</div>` : scene ? `<div style="position:absolute;left:128px;top:248px;width:680px;height:454px;border-radius:32px;overflow:hidden;border:2px solid ${C.line}"><img src="${scene}" alt="" style="width:680px;height:454px;object-fit:cover"></div>` : "";
  const answer = `${letter}: ${order[at].label}`;
  add(id, q.prompt,
    `Read the question aloud and let the class vote before you click. Click once to reveal the answer.\nAnswer ${answer}. ${q.explanation}`,
    `<section style="background:${C.mint};color:${C.ink};font-family:${FONT};padding:128px">${picture}<p style="position:absolute;left:${left}px;top:128px;width:280px;font-size:26px;font-weight:700;color:${C.dark};background:${C.sun};padding:8px 20px;border-radius:999px;text-align:center">${q.safe ? "Staying safe" : "Quick check"}</p><h2 style="position:absolute;left:${left}px;top:200px;width:${width}px;font-size:50px;font-weight:600;line-height:1.15;color:${C.head}">${esc(q.prompt)}</h2>${rows}<div data-build-in="pop" style="position:absolute;left:${left}px;top:744px;width:${width}px;display:flex;flex-direction:column;gap:6px;background:${C.answer};border-radius:24px;padding:22px 28px"><p style="font-size:30px;font-weight:700;line-height:1.3;color:${C.cream}">Answer ${esc(answer)}</p><p style="font-size:26px;line-height:1.35;color:#E4F2DF">${esc(q.explanation)}</p></div></section>`);
}

const tiles = (items, width, size) => `<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:24px">${items.map(([src, label]) => `<div style="width:${width}px;display:flex;flex-direction:column;align-items:center;gap:10px;background:${C.cream};border:2px solid ${C.line};border-radius:28px;padding:18px">${img(src, label, size)}<p style="font-size:28px;font-weight:600;line-height:1.2;color:${C.head};text-align:center">${esc(label)}</p></div>`).join("")}</div>`;

add("cover", "Mammal Discovery Club", "Welcome! Today we explore the whole world of mammals: what makes an animal a mammal, their bodies, babies, food, homes and how they move and survive, the animals that are not mammals, and how to watch wildlife safely and kindly.",
  `<section style="background:${C.dark};color:${C.cream};font-family:${FONT};padding:128px;display:flex;flex-direction:row;align-items:center;gap:96px"><div style="flex:1;display:flex;flex-direction:column;gap:32px"><p style="font-size:28px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:${C.sun}">The whole topic</p><h1 style="font-size:150px;font-weight:600;line-height:1;color:${C.cream}">Mammals</h1><p style="font-size:44px;line-height:1.3;color:${C.soft}">From tiny mice to giant whales: every word, how mammals live, and how to watch them safely.</p><p style="font-size:28px;font-weight:700;color:${C.cream}">${words.length} words · ${groups.length} topics · quick checks and safety</p></div><div style="display:flex;align-items:center;justify-content:center;background:${C.cream};border-radius:48px;padding:32px">${img(pic("fox"), byId.get("fox").imageAlt, 680)}</div></section>`);

add("agenda", `${groups.length} stops on the way`, `Here is our route: ${groups.map((g) => g.label).join(", ")}. We finish with how to stay safe.`,
  page(C.paper, heading("Our journey", `${["Ten", "Eleven"][groups.length - 10] || groups.length} stops on the way`) + tiles(groups.map((g, i) => [pic(`group-${g.id}`), `${i + 1}. ${g.label}`]), 300, 200)));

const mother = byId.get("mother");
add("what-is-a-mammal", "What is a mammal?", "Ask: what do all mammals have in common? Look at the orangutan and her baby together. Every mammal has hair or fur, breathes air with lungs, has a backbone, and feeds its babies on milk. Birds, fish, reptiles and minibeasts are animals too, but they are not mammals.",
  page(C.mint, `<div style="display:flex;flex-direction:row;align-items:center;gap:72px;flex:1"><div style="flex:1;display:flex;flex-direction:column;gap:28px"><p style="font-size:24px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:${C.label}">Big question</p><h2 style="font-size:88px;font-weight:600;line-height:1.1;color:${C.head}">What is a mammal?</h2><p style="font-size:40px;line-height:1.35">A mammal is a warm-blooded animal whose babies drink their mother's milk.</p><div style="display:flex;flex-direction:column;gap:16px">${["Hair or fur on its body, even a little.", "Lungs to breathe air, even in the sea.", "A backbone, and babies that drink milk."].map((t) => `<p style="font-size:32px;line-height:1.3;background:${C.cream};border:2px solid ${C.line};border-radius:20px;padding:16px 24px">${esc(t)}</p>`).join("")}</div></div>${img(pic(mother.id), mother.imageAlt, 620)}</div>`));

// Up to four words a slide, but a kind and its examples stay together (content check, 19 November):
// a run is a word and the words after it that are kinds of it (at any depth). A run that does not fit
// the slide in hand starts a new one; a run longer than four is shared evenly over slides, starting with its kind.
const isKindOf = (id, wide) => { for (let at = kindOf[id]; at; at = kindOf[at]) if (at === wide) return true; return false; };
// Words that teach as one set stay on one slide (the four seasons).
const TOGETHER = [["spring", "summer", "autumn", "winter"]];
const together = (a, b) => TOGETHER.some((t) => t.includes(a) && t.includes(b));
function slideSets(list) {
  const runs = [];
  for (const w of list) {
    const run = runs.at(-1);
    if (run && run.some((x) => isKindOf(w.id, x.id) || together(w.id, x.id))) run.push(w);
    else runs.push([w]);
  }
  const sets = [];
  for (const run of runs) {
    const last = sets.at(-1);
    if (last && last.length + run.length <= 4) { last.push(...run); continue; }
    const size = Math.ceil(run.length / Math.ceil(run.length / 4)); // 5 -> 3 + 2, 9 -> 3 + 3 + 3
    for (let i = 0; i < run.length; i += size) sets.push(run.slice(i, i + size));
  }
  return sets;
}

// Six missing ideas (owner, 14 Dec 2026): concept slides placed after a group's word slides, before its quick checks.
const chain = (items, after) => `<div style="display:flex;flex-direction:row;align-items:center;justify-content:center;gap:20px;flex:1">${items.map(([id, label]) => `<div style="display:flex;flex-direction:column;align-items:center;gap:12px;width:300px"><div style="background:${C.cream};border:2px solid ${C.line};border-radius:28px;padding:16px">${img(pic(id), byId.get(id)?.imageAlt || label, 230)}</div><p style="font-size:32px;font-weight:700;text-align:center">${esc(label)}</p></div>`).join(`<p style="font-size:72px;font-weight:700;color:${C.head}">→</p>`)}</div>${after ? `<p style="font-size:32px;font-weight:600;text-align:center;color:${C.head}">${esc(after)}</p>` : ""}`;
const note = (text) => `<p style="font-size:32px;font-weight:600;text-align:center;color:${C.head}">${esc(text)}</p>`;
const EXTRA = {
  "life-cycle": [["life-cycle-circle", "A mammal's life cycle", "Point along the arrows: a lamb is born, grows into an adult sheep, then has lambs of its own. Ask: what happens to the new lambs? (they grow up, and it all starts again) Act it out: curl up small like a baby, grow up tall, then rock a pretend baby.",
    page(C.mint, heading("Mothers & Young", "A mammal's life cycle") + chain([["lamb", "Baby lamb"], ["sheep", "Adult sheep"], ["lamb", "Her new lamb"]], "The babies grow up, and the cycle starts again ↻"))]],
  food: [["eats-both", "Plant-eater, meat-eater or both?", "Some mammals eat plants, some eat other animals, and some eat both: they are omnivores. Ask: what do you eat? Most people eat both, so we are omnivores too.",
    page(C.paper, heading("Food & Feeding", "Plant-eater, meat-eater or both?") + tiles([["cow", "Plant-eater: a cow eats grass"], ["lion", "Meat-eater: a lion eats meat"], ["bear", "Omnivore: a bear eats both"]].map(([id, label]) => [pic(id), label]), 440, 300))],
    ["food-chain-row", "A food chain", "Read the chain from left to right: grass is eaten by a rabbit, and the rabbit is eaten by a fox. Make a human chain: three children hold hands, and each says what they eat.",
    page(C.mint, heading("Food & Feeding", "A food chain") + chain([["grass", "Grass"], ["rabbit", "Rabbit"], ["fox", "Fox"]], "Each one is eaten by the next. Food chains start with a plant."))]],
  survival: [["winter-ways", "Three ways through winter", "Winter is cold and food is hard to find. Some mammals hibernate, some migrate to warmer places, and some grow a thick winter coat. Act each one out: curl up asleep, walk a long way on the spot, hug yourself in a warm coat.",
    page(C.paper, heading("Senses & Survival", "Three ways through winter") + tiles([["hibernate", "Hibernate: sleep all winter"], ["migrate", "Migrate: travel somewhere warmer"], ["arctic-fox", "Grow a thick winter coat"]].map(([id, label]) => [pic(id), label]), 440, 300))]],
  watching: [["endangered-mammals", "Mammals in danger", "Endangered means so few are left that the animal could die out for ever. These mammals are endangered. Ask: how can we help? (protect their forests and seas, keep wild places clean) Extinct means none are left at all, like the woolly mammoth.",
    page(C.paper, heading("Animal Watching", "Mammals in danger") + tiles([["tiger", "Tiger"], ["orangutan", "Orangutan"], ["blue-whale", "Blue whale"], ["elephant", "African elephant"]].map(([id, label]) => [pic(id), label]), 340, 240) + note("We help when we protect their wild homes and keep wild places clean."))]],
};

groups.forEach((g, gi) => {
  const short = g.id;
  add(`${short}-intro`, g.label, `${g.description} As we meet each word, ask the class what they already know about it.`,
    darkSlide(`<p style="font-size:28px;font-weight:700;color:${C.dark};background:${C.sun};padding:10px 24px;border-radius:999px;align-self:start">Part ${gi + 1} of ${groups.length}</p>`, g.label, g.description, `${g.words.length} words`, pic(`group-${g.id}`), g.label));
  slideSets(g.words).forEach((set, si) => {
    const i = si * 4;
    const title = set.map((w) => w.name).join(", ").replace(/, ([^,]*)$/, " and $1");
    const cards = set.map((w) => `<div style="display:flex;flex-direction:row;align-items:center;gap:28px;background:${C.cream};border:2px solid ${C.line};border-radius:28px;padding:24px">${img(pic(w.id), w.imageAlt, 290)}<div style="flex:1;display:flex;flex-direction:column;gap:10px"><h3 style="font-size:48px;font-weight:600;line-height:1.1;color:${C.head}">${esc(w.name[0].toUpperCase() + w.name.slice(1))}</h3><p style="font-size:28px;line-height:1.35">${esc(w.definition)}</p></div></div>`).join("");
    add(`${short}-${i / 4 + 1}`, title[0].toUpperCase() + title.slice(1), set.map((w) => `${w.name[0].toUpperCase() + w.name.slice(1)}: ${w.definition}`).join("\n"),
      page(C.paper, heading(g.label, title[0].toUpperCase() + title.slice(1)) + `<div style="display:grid;grid-template-columns:1fr 1fr;gap:24px">${cards}</div>`));
  });
  (EXTRA[g.id] || []).forEach(([id, title, notes, html]) => add(id, title, notes, html));
  questions.filter((q) => q.groupId === g.id && !q.safe).slice(0, 2).forEach((q, qi) => quickCheck(`${short}-q${qi + 1}`, q));
});

const safe = questions.filter((q) => q.safe);
add("safety-intro", "Staying safe", "Most mammals you meet are gentle, but wild animals are not pets, and farm animals are big and strong. Being a good wildlife watcher means keeping yourself and the animals safe.",
  darkSlide(`<p style="font-size:28px;font-weight:700;color:${C.dark};background:${C.sun};padding:10px 24px;border-radius:999px;align-self:start">Last stop</p>`, "Staying safe", "How to watch mammals kindly, from a safe distance.", `${safe.length} safety checks`, pic("binoculars"), byId.get("binoculars").imageAlt));
add("safety-rules", "Wildlife watcher rules", "Go through each rule. Ask: why should we leave a baby animal alone, even if it looks lost?",
  page(C.mint, heading("Staying safe", "Wildlife watcher rules") + `<div style="display:grid;grid-template-columns:1fr 1fr;gap:28px;flex:1">${["Watch from a distance. Use binoculars to look closer.", "Never touch or feed wild animals.", "Leave baby animals alone. Their mother is usually close by.", "Walk calmly round cows and horses, and stay with a grown-up.", "Be quiet and still, and the animals may stay.", "Wash your hands after touching any animal."].map((t) => `<p style="font-size:44px;line-height:1.3;background:${C.cream};border:2px solid ${C.line};border-radius:28px;padding:40px 40px;display:flex;align-items:center">${esc(t)}</p>`).join("")}</div>`));
safe.forEach((q, i) => quickCheck(`safety-q${i + 1}`, q));

add("recap", "What we learned", "Look back at each topic. Ask the class to name one new word from each.",
  page(C.paper, heading("Looking back", "What we learned") + `<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:20px">${groups.map((g) => `<div style="width:520px;display:flex;flex-direction:row;align-items:center;gap:16px;background:${C.cream};border:2px solid ${C.line};border-radius:24px;padding:14px">${img(pic(`group-${g.id}`), g.label, 120)}<div style="flex:1;display:flex;flex-direction:column;gap:4px"><h3 style="font-size:28px;font-weight:600;line-height:1.15;color:${C.head}">${esc(g.label)}</h3><p style="font-size:21px;line-height:1.3">${esc(g.description)}</p></div></div>`).join("")}</div>`, "72px 96px 80px"));
add("keep-exploring", "Keep exploring", "Finish by planning a wildlife walk: where will you look, what signs will you look for, and how will you keep the animals safe?",
  darkSlide(`<p style="font-size:28px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:${C.sun}">Well done, wildlife watchers</p>`, "Keep exploring", "Look for footprints in the mud, nibbled nuts and burrows. Be quiet, watch from far away, and leave every animal in peace.", "", pic("footprint"), byId.get("footprint").imageAlt));


// Start here (owner, 1 Dec 2026): a short deck that says what a mammal IS before any words are taught.
// The clues, then "Is it a mammal?" checks (the answer pops on the second click), then a recap that
// points on to the whole topic. General facts may name a kind ("a bat"); word cards still name species.
const intro = [];
const addIntro = (id, title, notes, html) => intro.push({ id, title, notes, html });
const w = (id) => byId.get(id);
// Same four clues, in the same order, as the narrated "What is a mammal?" lesson (owner, 4 Dec 2026:
// the deck and the lesson differed, and clue 3 showed a blowhole, not lungs). A warm body is a bonus clue.
const clue = (n, title, text, example, id) => addIntro(`clue-${n}`, title,
  `${n === 5 ? "Bonus clue" : `Clue ${n}`}. ${text} ${example}`,
  page(C.mint, `<div style="display:flex;flex-direction:row;align-items:center;gap:72px;flex:1"><div style="flex:1;display:flex;flex-direction:column;gap:28px"><p style="font-size:28px;font-weight:700;color:${C.dark};background:${C.sun};padding:10px 24px;border-radius:999px;align-self:start">${n === 5 ? "Bonus clue" : `Clue ${n} of 4`}</p><h2 style="font-size:96px;font-weight:600;line-height:1.05;color:${C.head}">${esc(title)}</h2><p style="font-size:44px;line-height:1.3">${esc(text)}</p><p style="font-size:34px;line-height:1.3;color:${C.label}">${esc(example)}</p></div><div style="display:flex;align-items:center;justify-content:center;background:${C.cream};border:2px solid ${C.line};border-radius:40px;padding:30px">${img(pic(id), w(id).imageAlt, 620)}</div></div>`));
const isIt = (id, label, yes, why) => addIntro(`is-it-${id}`, `Is ${label} a mammal?`,
  `Ask the class to vote: thumbs up for yes, thumbs down for no. Click once to reveal. ${yes ? "Yes" : "No"}: ${why}`,
  `<section style="background:${C.mint};color:${C.ink};font-family:${FONT};padding:128px;display:flex;flex-direction:row;align-items:center;gap:80px"><div style="display:flex;align-items:center;justify-content:center;background:${C.cream};border:2px solid ${C.line};border-radius:40px;padding:30px">${img(pic(id), w(id).imageAlt, 640)}</div><div style="flex:1;display:flex;flex-direction:column;gap:32px"><p style="font-size:28px;font-weight:700;color:${C.dark};background:${C.sun};padding:10px 24px;border-radius:999px;align-self:start">Is it a mammal?</p><h2 style="font-size:84px;font-weight:600;line-height:1.1;color:${C.head}">Is ${esc(label)} a mammal?</h2><div data-build-in="pop" style="display:flex;flex-direction:column;gap:8px;background:${yes ? C.answer : C.letter};border-radius:28px;padding:28px 36px"><p style="font-size:56px;font-weight:700;color:${C.cream}">${yes ? "Yes!" : "No!"}</p><p style="font-size:34px;line-height:1.3;color:${C.cream}">${esc(why)}</p></div></div></section>`);

addIntro("start-here", "Start here: What is a mammal?", "Use this short lesson first, before the words. Ask: who knows what a mammal is? Take a few ideas. By the end, everyone will know the four clues that tell us an animal is a mammal, and one bonus clue.",
  darkSlide(`<p style="font-size:28px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:${C.sun}">Start here</p>`, "What is a mammal?", "Four clues help us tell if an animal is a mammal.", "Use this lesson before the whole topic", pic("mother"), w("mother").imageAlt));
addIntro("animal-groups", "Animals come in groups", "Scientists sort animals into groups by what their bodies are like. Point to each one. Mammals are one group. Birds have feathers, fish have scales and gills, reptiles have dry scaly skin, and insects have six legs.",
  page(C.paper, heading("Sorting animals", "Animals come in groups") + tiles([["fox", "Mammals"], ["bird", "Birds"], ["fish", "Fish"], ["lizard", "Reptiles"], ["frog", "Amphibians"], ["ladybird", "Insects"]].map(([id, label]) => [pic(id), label]), 440, 260)));
clue(1, "Hair or fur", "Every mammal has hair or fur on its body, even if it is only a little.", "A fox has thick fur. A whale has a few hairs when it is born.", "fur");
clue(2, "A backbone", "Mammals have a backbone and a skeleton inside their bodies.", "Feel your own back: you have a backbone too.", "backbone");
clue(3, "Lungs to breathe air", "Mammals breathe air with lungs, even the ones that live in the sea.", "A whale swims up to the top of the sea to breathe air.", "lungs");
clue(4, "Babies drink milk", "Mammal mothers feed their babies on milk from their own bodies.", "This is the clue that gives mammals their name.", "milk");
clue(5, "Warm-blooded", "A mammal is warm-blooded: its body makes its own heat, so it stays warm even when the weather is cold.", "The Arctic fox stays warm in the snow. Lizards and frogs are cold-blooded.", "arctic-fox");
addIntro("most-are-born", "Most mammal babies are born", "Most mammal babies grow inside their mother and are born, not hatched from an egg. Two kinds are a surprise: the platypus and the echidna lay eggs, but they still feed their babies on milk and have fur, so they are mammals.",
  page(C.paper, heading("Babies", "Most mammal babies are born") + tiles([["baby", "Most are born"], ["platypus", "A platypus lays eggs, but it is still a mammal"]].map(([id, label]) => [pic(id), label]), 640, 460)));
isIt("blue-whale", "a whale", true, "A whale breathes air, has a little hair and feeds its baby on milk.");
isIt("bat", "a bat", true, "A bat has fur and feeds its babies on milk. It is the only mammal that can really fly.");
isIt("penguin", "a penguin", false, "A penguin is a bird. It has feathers and hatches from an egg.");
isIt("shark", "a shark", false, "A shark is a fish. It breathes water with gills, and it has no fur.");
isIt("human", "a person", true, "We are mammals too! We have hair, breathe air, and babies drink milk.");
// Owner, 14 Dec 2026: teach what MOST mammals share apart from what EVERY mammal has.
const column = (title, rows, bg, ink) => `<div style="flex:1;display:flex;flex-direction:column;gap:10px;background:${bg};border-radius:32px;padding:24px 36px"><p style="font-size:40px;font-weight:700;color:${ink}">${esc(title)}</p>${rows.map(([id, label]) => `<div style="display:flex;flex-direction:row;align-items:center;gap:20px">${img(pic(id), w(id).imageAlt, 76)}<p style="font-size:34px;font-weight:600;color:${ink}">${esc(label)}</p></div>`).join("")}</div>`;
addIntro("every-most", "Every mammal, most mammals", "Every mammal has hair or fur, a backbone and lungs, feeds its babies milk and is warm-blooded: those are the clues that make it a mammal. Most mammals are also born, not hatched, have four legs and live on land, but not every one: a platypus lays eggs, a whale has flippers and no legs, and a bat flies. Ask: is every mammal born? (no, most are; the platypus hatches from an egg) Is a bird warm-blooded? (yes, but it is not a mammal: it has feathers)",
  page(C.mint, heading("Every and most", "Every mammal, most mammals") + `<div style="display:flex;flex-direction:row;gap:40px;flex:1">${column("Every mammal has…", [["fur", "Hair or fur"], ["backbone", "A backbone"], ["lungs", "Lungs to breathe air"], ["milk", "Milk for its babies"], ["warm-blooded", "A warm-blooded body"]], C.dark, C.cream)}${column("Most mammals…", [["baby", "are born, not hatched"], ["lion", "have four legs"], ["land", "live on land"]], C.cream, C.head)}</div>`, "72px 128px 72px"));
// What every animal needs (owner, 14 Dec 2026).
addIntro("needs", "What every mammal needs", "Every living thing needs things to stay alive. Point to each: food, water, air and a safe home. Ask: what do YOU need? The same things, because we are mammals too!",
  page(C.paper, heading("Staying alive", "What every mammal needs") + tiles([["berries", "Food"], ["water", "Water to drink"], ["lungs", "Air to breathe"], ["burrow", "A safe home"]].map(([id, label]) => [pic(id), label]), 320, 220)));
addIntro("remember", "Remember the clues", "Say the four clues together, then the bonus clue. Then open the whole topic to meet all the mammal words.",
  page(C.mint, heading("Looking back", "A mammal has…") + `<div style="display:grid;grid-template-columns:1fr 1fr;gap:24px">${[["fur", "Hair or fur"], ["backbone", "A backbone"], ["lungs", "Lungs to breathe air"], ["milk", "Babies that drink milk"], ["arctic-fox", "Bonus: warm-blooded"]].map(([id, label]) => `<div style="display:flex;flex-direction:row;align-items:center;gap:24px;background:${C.cream};border:2px solid ${C.line};border-radius:24px;padding:16px">${img(pic(id), w(id).imageAlt, 130)}<p style="font-size:40px;font-weight:600;color:${C.head}">${esc(label)}</p></div>`).join("")}<div style="display:flex;align-items:center;justify-content:center;background:${C.dark};border-radius:24px;padding:16px"><p style="font-size:36px;font-weight:700;color:${C.cream};text-align:center">Next: Mammals, the whole topic</p></div></div>`));

// Mammal or lookalike? (owner, 5 Dec 2026): Dolphin or shark?, the same clues in the same order as the
// narrated lesson (docs/lookalikes/lesson-1-dolphin-shark/script.json). Each clue slide asks a question
// first; the facts pop on the next click, so the class votes before the reveal.
const look = [];
const addLook = (id, title, notes, html) => look.push({ id, title, notes, html });
const lookTag = (text) => `<p style="font-size:26px;font-weight:700;color:${C.dark};background:${C.sun};padding:8px 22px;border-radius:999px;align-self:start">${esc(text)}</p>`;
// side: [picture id, tag, label, fact, alt]
const lookCards = (sides, size) => `<div style="display:flex;flex-direction:row;justify-content:center;gap:40px">${sides.map(([id, tag, label, fact, alt]) => `<div style="flex:1;max-width:${size + 80}px;display:flex;flex-direction:column;align-items:center;gap:14px;background:${C.cream};border:2px solid ${C.line};border-radius:32px;padding:24px">${lookTag(tag)}<div style="width:${size}px;height:${size}px;display:flex;align-items:center;justify-content:center;background:#FFFFFF;border-radius:20px">${img(pic(id), alt, size - 20)}</div><div data-build-in="pop" style="display:flex;flex-direction:column;align-items:center;gap:6px"><h3 style="font-size:44px;font-weight:600;color:${C.head}">${esc(label)}</h3><p style="font-size:28px;line-height:1.3;text-align:center">${esc(fact)}</p></div></div>`).join("")}</div>`;
const lookClue = (n, id, kicker, question, sides, notes, size = 440) => addLook(`clue-${n}`, question, notes,
  page(C.mint, `<div style="display:flex;flex-direction:column;gap:6px">${lookTag(kicker)}<h2 style="font-size:60px;font-weight:600;line-height:1.15;color:${C.head}">${esc(question)}</h2></div>` + lookCards(sides, size), "72px 112px 80px"));
const lookIsIt = (id, label, alt, mammal, why, other = "fish", into = look) => into.push({ id: `is-it-${id}`, title: `${label}: mammal or ${other}?`,
  notes: `Ask the class to vote: thumbs up for mammal, thumbs down for ${other}. Click once to reveal. ${mammal ? "Mammal" : cap(other)}: ${why}`, html:
  `<section style="background:${C.mint};color:${C.ink};font-family:${FONT};padding:128px;display:flex;flex-direction:row;align-items:center;gap:80px"><div style="display:flex;align-items:center;justify-content:center;background:#FFFFFF;border:2px solid ${C.line};border-radius:40px;padding:30px">${img(pic(id), alt, 640)}</div><div style="flex:1;display:flex;flex-direction:column;gap:32px">${lookTag("Now you try")}<h2 style="font-size:84px;font-weight:600;line-height:1.1;color:${C.head}">${esc(label)}: mammal or ${other}?</h2><div data-build-in="pop" style="display:flex;flex-direction:column;gap:8px;background:${mammal ? C.answer : C.letter};border-radius:28px;padding:28px 36px"><p style="font-size:56px;font-weight:700;color:${C.cream}">${mammal ? "Mammal!" : cap(other) + "!"}</p><p style="font-size:34px;line-height:1.3;color:${C.cream}">${esc(why)}</p></div></div></section>` });
const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);

addLook("cover", "Mammal or lookalike? Dolphin or shark?", "They look alike, but only one is a mammal. Ask the class: which one do you think it is? Take a vote now, and check it again at the end. Use this after Start here, or after the narrated lesson of the same name in Media > Videos.",
  darkSlide(`<p style="font-size:28px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:${C.sun}">Mammal or lookalike?</p>`, "Dolphin or shark?", "They look alike, but only one is a mammal. Let's find the clues!", "Six clues, then you decide", pic("dolphin"), w("dolphin").imageAlt));
addLook("look-alike", "Which one is the mammal?", "Both are grey, with fins and a pointed nose, and both live in the sea. Ask for a vote: hands up for the dolphin, hands up for the shark. Don't give the answer yet; the clues will show it.",
  page(C.paper, heading("Have a think", "Which one is the mammal?") + lookCards([["dolphin", "Dolphin", "Dolphin", "Grey, with fins, lives in the sea.", w("dolphin").imageAlt], ["shark", "Shark", "Shark", "Grey, with fins, lives in the sea too!", w("shark").imageAlt]], 560)));
lookClue(1, "clue-tail", "Clue 1 of 6: the tail", "Which tail beats up and down?", [["dolphin-tail-back", "Dolphin", "Flat", "It beats up and down.", "A dolphin's flat tail flukes seen from behind."], ["shark-tail-back", "Shark", "Standing up", "It sweeps from side to side.", "A shark's upright tail fin seen from behind."]],
  "Clue 1: the tail. Ask: which tail beats up and down? Click to reveal. A dolphin's tail flukes lie flat and beat up and down. A shark's tail fin stands up and sweeps side to side. Try it: hands flat, wave up and down like a dolphin; hands standing up, wave side to side like a shark.");
lookClue(2, "clue-breathing", "Clue 2 of 6: breathing", "Which one comes up to breathe air?", [["dolphin-blowhole", "Dolphin", "Blowhole", "It swims up to breathe air, like you.", "A dolphin's blowhole puffing spray at the surface."], ["shark-gills", "Shark", "Gills", "It breathes under the water.", "A shark's five gill slits behind its head."]],
  "Clue 2: breathing. Ask: which one has to come up for air? Click to reveal. A dolphin breathes air through the blowhole on top of its head, so it must swim up to the surface. A shark takes oxygen from the water with its gill slits and never comes up for air.");
lookClue(3, "clue-skin", "Clue 3 of 6: skin", "Whose skin is smooth?", [["dolphin-skin", "Dolphin", "Smooth", "Smooth and rubbery.", "Smooth, glossy grey dolphin skin, close up."], ["shark-skin", "Shark", "Rough", "Tiny scales like little teeth. It feels like sandpaper.", "Shark skin close up, covered in tiny tooth-like scales."]],
  "Clue 3: skin. Ask: whose skin is smooth? Click to reveal. Dolphin skin is smooth and rubbery. Shark skin is covered in tiny scales shaped like little teeth, so it feels rough, like sandpaper.");
lookClue(4, "clue-bones", "Clue 4 of 6: inside the flipper", "Which fin has bones like your hand?", [["dolphin-flipper-xray", "Dolphin", "Finger bones", "Bones like your arm and fingers.", "An X-ray of a dolphin flipper showing arm and finger bones."], ["child-hand-xray", "You", "Your hand", "Count the finger bones!", "An X-ray of a child's hand."], ["shark-fin-inside", "Shark", "No bones", "Gristle, like the tip of your nose.", "Inside a shark's fin: soft gristle and fine fin rays, no bones."]],
  "Clue 4: inside the flipper. Ask: which fin has bones like your hand? Click to reveal. An X-ray shows a dolphin's flipper has an arm bone, wrist bones and finger bones, like your hand. A shark's fin has no bones at all: its skeleton is gristle, called cartilage, like the soft tip of your nose. Wiggle your nose to feel it.", 380);
lookClue(5, "clue-babies", "Clue 5 of 6: babies", "Which baby drinks milk?", [["dolphin-calf-mum", "Dolphin", "Drinks milk", "The calf swims beside its mum and drinks her milk.", "A dolphin calf swimming close beside its mother."], ["shark-egg-case", "Shark", "Egg case", "Some baby sharks hatch from an egg case.", "A shark egg case, called a mermaid's purse, with curly tendrils."], ["shark-pup", "Shark", "Swims off alone", "No milk: the pup swims off on its own.", "A young shark pup swimming alone."]],
  "Clue 5: babies. Ask: which baby drinks milk? Click to reveal. A dolphin mum has one calf, which swims close beside her and drinks her milk for many months. Some baby sharks hatch from an egg case like this mermaid's purse; others are born. But a shark mum never feeds milk, and the pup swims off alone. Only mammal babies drink milk.", 380);
lookClue(6, "clue-warm", "Clue 6 of 6: warm or cool", "Which one is warm inside?", [["dolphin-blubber", "Dolphin", "Warm", "Thick blubber keeps it warm, like a cosy coat.", "A block of dolphin skin, thick creamy blubber and red muscle."], ["shark", "Shark", "Cool", "Most sharks are as cool as the water.", w("shark").imageAlt]],
  "Clue 6: warm or cool. Ask: which one is warm inside? Click to reveal. A dolphin keeps its body warm, and a thick layer of fat called blubber keeps the heat in. Most sharks are as cool as the water around them (a few big sharks keep parts of their body warm).");
addLook("answer", "The dolphin is the mammal", "Go back to the class vote from the start. Who was right? The dolphin breathes air, is warm, has finger bones and its baby drinks milk, so it is a mammal. The shark is a fish.",
  page(C.paper, heading("The answer", "The dolphin is the mammal!") + lookCards([["dolphin", "Dolphin", "Mammal", "Breathes air, warm, finger bones, milk.", w("dolphin").imageAlt], ["shark", "Shark", "Fish", "Gills, cool, no bones, no milk.", w("shark").imageAlt]], 520)));
lookIsIt("orca", "An orca", w("orca").imageAlt, true, "An orca is a very big dolphin. It breathes air through a blowhole.");
lookIsIt("tuna", "A tuna", "An Atlantic bluefin tuna, side view.", false, "A tuna has gills, and its tail fin stands up tall.");
addLook("remember", "How to spot a dolphin", "Say the clues together: tail up and down, a blowhole, smooth skin, finger bones, babies drink milk, and warm.",
  page(C.mint, heading("Let's remember", "How to spot a dolphin") + tiles([["dolphin-tail-back", "Tail up and down"], ["dolphin-blowhole", "Blowhole"], ["dolphin-skin", "Smooth skin"], ["dolphin-flipper-xray", "Finger bones"], ["dolphin-calf-mum", "Drinks milk"], ["dolphin-blubber", "Warm"]].map(([id, label]) => [pic(id), label]), 440, 240)));

// Bat or bird? (owner okayed the script, 5 Dec 2026): the deck for the second lookalike lesson,
// same clues and order as docs/lookalikes/lesson-2-bat-bird/script.json.
const batLook = [];
{
  const add = (id, title, notes, html) => batLook.push({ id, title, notes, html });
  const clueB = (n, question, kicker, sides, notes, size = 440) => add(`clue-${n}`, question, notes,
    page(C.mint, `<div style="display:flex;flex-direction:column;gap:6px">${lookTag(kicker)}<h2 style="font-size:60px;font-weight:600;line-height:1.15;color:${C.head}">${esc(question)}</h2></div>` + lookCards(sides, size), "72px 112px 80px"));
  add("cover", "Mammal or lookalike? Bat or bird?", "Both have wings and both can fly, but only one is a mammal. Ask the class: which one do you think it is? Take a vote now, and check it again at the end. Use this after Dolphin or shark?, or after the narrated lesson of the same name in Media > Videos.",
    darkSlide(`<p style="font-size:28px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:${C.sun}">Mammal or lookalike?</p>`, "Bat or bird?", "Both can fly, but only one is a mammal. Let's find the clues!", "Six clues, then you decide", pic("bat"), w("bat").imageAlt));
  add("look-alike", "Which one is the mammal?", "Both have wings and both can fly. Ask for a vote: hands up for the bat, hands up for the bird. Don't give the answer yet; the clues will show it.",
    page(C.paper, heading("Have a think", "Which one is the mammal?") + lookCards([["bat", "Bat", "Bat", "It has wings and it can fly.", w("bat").imageAlt], ["robin", "Bird", "Robin", "It has wings and it can fly too!", w("robin").imageAlt]], 560)));
  clueB(1, "Fur or feathers?", "Clue 1 of 6: the body", [["bat-fur", "Bat", "Fur", "Soft fur, like a mouse.", "Close-up of a bat's soft brown fur."], ["robin-feathers", "Bird", "Feathers", "Only birds have feathers.", "Close-up of a robin's orange and brown feathers."]],
    "Clue 1: the body. Ask: which one has fur? Click to reveal. A bat has soft fur, like a mouse. A bird has feathers, and no other animal has feathers.");
  clueB(2, "Whose wing is a hand?", "Clue 2 of 6: inside the wing", [["bat-wing-xray", "Bat", "Long fingers", "Thin skin stretched between long finger bones.", "An X-ray of a bat's wing showing long finger bones."], ["child-hand-xray", "You", "Your hand", "Count the finger bones!", "An X-ray of a child's hand."], ["bird-wing-xray", "Bird", "Feathers on an arm", "Its finger bones are tiny.", "An X-ray of a bird's wing: arm bones with tiny finger bones."]],
    "Clue 2: inside the wing. Ask: whose wing is like a hand? Click to reveal. A bat's wing is a hand: long finger bones with thin skin stretched between them. A bird's wing is an arm covered in feathers, and its finger bones are tiny. Try it: spread your fingers wide and imagine thin skin between them. That's a bat's wing!", 380);
  clueB(3, "Teeth or a beak?", "Clue 3 of 6: the mouth", [["bat-teeth", "Bat", "Teeth", "Tiny sharp teeth.", "A bat's open mouth with tiny sharp teeth."], ["robin-beak", "Bird", "Beak", "A beak, and no teeth at all.", "A robin's thin pointed beak, close up."]],
    "Clue 3: the mouth. Ask: which one has teeth? Click to reveal. A bat has a mouth with tiny sharp teeth. A bird has a beak and no teeth at all.");
  clueB(4, "Which baby drinks milk?", "Clue 4 of 6: babies", [["bat-pup-mum", "Bat", "Drinks milk", "The pup holds on to its mum and drinks her milk.", "A bat pup clinging to its mother."], ["robin-eggs-nest", "Bird", "Hatches from an egg", "Eggs in a nest; the chicks hatch out.", "Speckled robin eggs in a mossy cup-shaped nest."]],
    "Clue 4: babies. Ask: which baby drinks milk? Click to reveal. A bat mum has one baby, called a pup. It holds on to her and drinks her milk. A bird lays eggs in a nest, and the chicks hatch out. Only mammal babies drink milk.");
  clueB(5, "Whose ears can you see?", "Clue 5 of 6: ears", [["bat-ears", "Bat", "Big ears", "It squeaks and listens for the echo.", "A long-eared bat with very big ears."], ["robin-ears-hidden", "Bird", "Hidden ears", "Its ears are under its feathers.", "A robin's head; its ears are hidden under feathers."]],
    "Clue 5: ears. Ask: whose ears can you see? Click to reveal. Many bats have big ears. They make tiny squeaks and listen for the echo to find their way in the dark. A bird's ears are hidden under its feathers.");
  clueB(6, "Who sleeps upside down?", "Clue 6 of 6: resting", [["bat-hanging", "Bat", "Upside down", "It hangs by its feet.", "A bat sleeping upside down, wings folded."], ["robin-perching", "Bird", "On a branch", "It perches the right way up.", "A robin perched on a branch."]],
    "Clue 6: resting. Ask: who sleeps upside down? Click to reveal. A bat sleeps hanging upside down by its feet. A bird perches the right way up on a branch.");
  add("answer", "The bat is the mammal", "Go back to the class vote from the start. Who was right? The bat has fur, its wing is a hand, it has teeth and its baby drinks milk, so it is a mammal. The robin is a bird.",
    page(C.paper, heading("The answer", "The bat is the mammal!") + lookCards([["bat", "Bat", "Mammal", "Fur, a hand for a wing, teeth, milk.", w("bat").imageAlt], ["robin", "Robin", "Bird", "Feathers, a beak, eggs.", w("robin").imageAlt]], 520)));
  lookIsIt("owl", "An owl", w("owl").imageAlt, false, "An owl flies at night, like a bat, but it has feathers and a beak, and it lays eggs.", "bird", batLook);
  lookIsIt("flying-squirrel", "A flying squirrel", "A flying squirrel gliding, its furry gliding skin spread between its legs.", true, "It glides from tree to tree. It has fur, and its babies drink milk.", "bird", batLook);
  add("remember", "How to spot a bat", "Say the clues together: fur, a hand for a wing, teeth, babies drink milk, big ears, and sleeps upside down. A bat is the only mammal that can really fly.",
    page(C.mint, heading("Let's remember", "How to spot a bat") + tiles([["bat-fur", "Fur"], ["bat-wing-xray", "A hand for a wing"], ["bat-teeth", "Teeth"], ["bat-pup-mum", "Drinks milk"], ["bat-ears", "Big ears"], ["bat-hanging", "Upside down"]].map(([id, label]) => [pic(id), label]), 440, 240)));
}

const deck = { id: "mammals-full-topic", title: "Mammals: the whole topic", width: 1920, height: 1080, slides };
const startHere = { id: "mammals-start-here", title: "Start here: What is a mammal?", width: 1920, height: 1080, slides: intro };
const lookalike = { id: "mammals-dolphin-or-shark", title: "Mammal or lookalike? Dolphin or shark?", width: 1920, height: 1080, slides: look };
const batBird = { id: "mammals-bat-or-bird", title: "Mammal or lookalike? Bat or bird?", width: 1920, height: 1080, slides: batLook };
fs.writeFileSync(new URL("../src/topics/presentation.js", import.meta.url),
  `// Generated by scripts/create-presentation.mjs from the words, groups and question bank (${slides.length} slides, 1920x1080).\n// Each slide is one <section> with inline styles; pictures live in assets/presentation/.\nexport const topicPresentation = ${JSON.stringify(deck, null, 1)};\n` +
  `// Start here: the short "What is a mammal?" lesson to use before the whole topic (${intro.length} slides).\nexport const introPresentation = ${JSON.stringify(startHere, null, 1)};\n` +
  `// Mammal or lookalike?: Dolphin or shark?, the deck for the narrated lesson of the same name (${look.length} slides).\nexport const lookalikePresentation = ${JSON.stringify(lookalike, null, 1)};\n` +
  `// Mammal or lookalike?: Bat or bird?, the deck for the narrated lesson of the same name (${batLook.length} slides).\nexport const batBirdPresentation = ${JSON.stringify(batBird, null, 1)};\n`);
const missing = [...new Set([...slides, ...intro, ...look, ...batLook].flatMap((s) => [...s.html.matchAll(/src="([^"]+)"/g)].map((m) => m[1])))].filter((p) => !fs.existsSync(new URL(`../${p}`, import.meta.url)));
console.log(`${slides.length} + ${intro.length} + ${look.length} + ${batLook.length} slides; missing pictures: ${missing.length ? missing.join(", ") : "none"}`);
