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
const img = (src, alt, size, fit = "contain") => `<img src="${src}" alt="${esc(alt)}" style="width:${size}px;height:${size}px;object-fit:${fit};border-radius:20px">`;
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
clue(5, "A warm body", "A mammal keeps its body warm inside, even when the weather is cold.", "The Arctic fox stays warm in the snow.", "arctic-fox");
addIntro("most-are-born", "Most mammal babies are born", "Most mammal babies grow inside their mother and are born, not hatched from an egg. Two kinds are a surprise: the platypus and the echidna lay eggs, but they still feed their babies on milk and have fur, so they are mammals.",
  page(C.paper, heading("Babies", "Most mammal babies are born") + tiles([["baby", "Most are born"], ["platypus", "A platypus lays eggs, but it is still a mammal"]].map(([id, label]) => [pic(id), label]), 640, 460)));
isIt("blue-whale", "a whale", true, "A whale breathes air, has a little hair and feeds its baby on milk.");
isIt("bat", "a bat", true, "A bat has fur and feeds its babies on milk. It is the only mammal that can really fly.");
isIt("penguin", "a penguin", false, "A penguin is a bird. It has feathers and hatches from an egg.");
isIt("shark", "a shark", false, "A shark is a fish. It breathes water with gills, and it has no fur.");
isIt("human", "a person", true, "We are mammals too! We have hair, breathe air, and babies drink milk.");
addIntro("remember", "Remember the clues", "Say the four clues together, then the bonus clue. Then open the whole topic to meet all the mammal words.",
  page(C.mint, heading("Looking back", "A mammal has…") + `<div style="display:grid;grid-template-columns:1fr 1fr;gap:24px">${[["fur", "Hair or fur"], ["backbone", "A backbone"], ["lungs", "Lungs to breathe air"], ["milk", "Babies that drink milk"], ["arctic-fox", "Bonus: a warm body"]].map(([id, label]) => `<div style="display:flex;flex-direction:row;align-items:center;gap:24px;background:${C.cream};border:2px solid ${C.line};border-radius:24px;padding:16px">${img(pic(id), w(id).imageAlt, 130)}<p style="font-size:40px;font-weight:600;color:${C.head}">${esc(label)}</p></div>`).join("")}<div style="display:flex;align-items:center;justify-content:center;background:${C.dark};border-radius:24px;padding:16px"><p style="font-size:36px;font-weight:700;color:${C.cream};text-align:center">Next: Mammals, the whole topic</p></div></div>`));

const deck = { id: "mammals-full-topic", title: "Mammals: the whole topic", width: 1920, height: 1080, slides };
const startHere = { id: "mammals-start-here", title: "Start here: What is a mammal?", width: 1920, height: 1080, slides: intro };
fs.writeFileSync(new URL("../src/topics/presentation.js", import.meta.url),
  `// Generated by scripts/create-presentation.mjs from the words, groups and question bank (${slides.length} slides, 1920x1080).\n// Each slide is one <section> with inline styles; pictures live in assets/presentation/.\nexport const topicPresentation = ${JSON.stringify(deck, null, 1)};\n` +
  `// Start here: the short "What is a mammal?" lesson to use before the whole topic (${intro.length} slides).\nexport const introPresentation = ${JSON.stringify(startHere, null, 1)};\n`);
const missing = [...new Set([...slides, ...intro].flatMap((s) => [...s.html.matchAll(/src="([^"]+)"/g)].map((m) => m[1])))].filter((p) => !fs.existsSync(new URL(`../${p}`, import.meta.url)));
console.log(`${slides.length} + ${intro.length} slides; missing pictures: ${missing.length ? missing.join(", ") : "none"}`);
