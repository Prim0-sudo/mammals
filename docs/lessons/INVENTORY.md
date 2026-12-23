# Mammal Discovery Club: content inventory for lesson writers

Read from the code on 9 December 2026 (branch main, commit b647c66; shared literacy pack v3, commit 8158c3a).
Lesson writers may use only what is listed here. Every id is the one the code uses. "Minutes" are rough
class estimates (slides about 1 min a slide; videos use the real file length; games 8 to 15 min).
Where the code does not say something, this file says "not tagged" or "not checked" rather than guessing.

Sources: `src/topics/*.js`, `src/core/game-engine.js` (menus), `src/core/media-view.js`, `src/core/phonics-view.js`,
`src/core/arts-crafts-view.js`, `src/core/colouring-view.js`, `src/core/draw-trace-view.js`,
`src/core/word-practice-view.js`, and the pack at `ludimi-literacy/release/src/` (sight words, Word Play).
Video lengths come from ffprobe on `assets/media/*.mp4`.

---

## 1. Menu map

Landing screen: **Explore** button (meerkat emblem) opens Home.

### Home ("Choose a game")

| Order | Tile label (exact) | Tile id | Opens |
| --- | --- | --- | --- |
| Banner | **Otter Dive** ("Dive for fish, and come up for air in time.") | `otter` | Mammal Games > Otter Dive |
| Banner, right | **Start here** · What is a mammal? · "A short first lesson" | `data-start-here` | Media > Presentation, deck `intro`, slide 1 |
| 1 | Meet the Words | `learn` | Group picker ("Which words shall we meet?") |
| 2 | Activities | `activities` | Activities folder (6 tiles) |
| 3 | Knowledge & Safety | `knowledge` | Question group picker |
| 4 | Media | `media` | Media tabs |
| 5 | Mammal Games | `games` | Mammal Games chooser (6 cards) |
| 6 | Phonics & Sight Words | `phonics` | Phonics menu (7 tiles) |
| 7 | Word Play | `wordplay` | Word Play week list and word lists |
| 8 | Arts & Sheets | `arts` | Arts & Sheets chooser (3 cards) |
| 9 | More Topics | `more` | External link to the Ludimi games list (leaves the app) |

Also on every screen: **Settings** (gear) > **Teacher** (Level / Lesson / Collection filter, drawing tools) and **Full screen**.
The Teacher selection filters the words in every activity (not the Mammal Games, not Phonics alphabet/blends/families).

### Full tree

```
Home
├─ [Banner] Otter Dive                         → Mammal Games > Otter Dive
├─ [Banner] Start here: What is a mammal?      → Media > Presentation > Start here
├─ Meet the Words                              → All Words | 10 groups → (Meet the Mammals, Other Animals: family picker) → word cards
├─ Activities
│   ├─ Sort It                                 → "What shall we sort?" (5 sorts)
│   ├─ Detective                               → "Choose your picture clues" (Reveal, Time) → Start
│   ├─ Which One Is It?                        → "How many words?" (10/20/30/60/All)
│   ├─ Homeward Trail                          → group picker → family picker → word count (10/20/30/All)
│   ├─ Flip the Tiles                          → All Words or a family pick → board size (up to 10/20/30 words)
│   └─ Picture Pick                            → group picker → family picker → Picture Reel | Field Basket
├─ Knowledge & Safety                          → All Questions | Staying Safe | 10 groups
├─ Media
│   ├─ Flashcards (tab)                        → Picture flashcards (4 layouts) + Sound mats
│   ├─ Books (tab)                             → "Mammal books are coming soon."
│   ├─ Videos (tab)                            → Storybook videos (13) + Narrated lessons (13)
│   ├─ Songs (tab)                             → "Mammal songs are coming soon."
│   └─ Presentation (tab)                      → Lesson: Start here | Whole topic | Dolphin or shark? | Bat or bird?
├─ Mammal Games
│   ├─ Mammal Check-up  (Education)
│   ├─ Home Before Dark (Education)
│   ├─ Nursery Round-up (Education)
│   ├─ Otter Dive       (Arcade)
│   ├─ Burrow Dash      (Arcade)
│   └─ Bat Night Hunt   (Arcade)               (each: Easy / Medium / Hard, How to play)
├─ Phonics & Sight Words
│   ├─ Alphabet names & sounds
│   ├─ Short vowels (CVC)
│   ├─ Consonant blends
│   ├─ Sound families
│   ├─ Sound & Blend
│   ├─ Listen & Read
│   └─ Weekly sight words                      → Week 1–36 → week page
├─ Word Play                                   → Week 1–36 → week page | All the words: Opposites, Similar words, Two meanings, Doing words
├─ Arts & Sheets
│   ├─ Worksheets                              → A4/A5 → Whole packs | One sheet at a time
│   ├─ Draw, Trace & Colour                    → tabs Draw & Trace | Colour | Pixels
│   └─ Crafts                                  → 6 crafts, step by step
└─ More Topics (external)
```

Note: the Activities folder's Back button is labelled "Games" in the code (it returns to Home).

---

## 2. Topic lessons, word groups and collections

Total words in the app: **382** (counts refreshed 19 Dec 2026) (all `kind: "word"`, each with picture, definition and sentence). Source: `mammals-words.js`, `word-order.js`, `curriculum.js`.

### 2a. The six topic lessons (Teacher selection > Lesson)

Lessons are made from word groups plus extra words; they overlap. Ids are what a route's `scope.lesson` takes.

| Lesson id | Title (exact) | Groups it uses | Words | 5 sample words |
| --- | --- | --- | --- | --- |
| `mammals` | 1. What is a mammal? | mammals, body (+ milk) | 222 | house cat, lion, tiger, cheetah, leopard |
| `young` | 2. Mothers and young | life-cycle, food (+14 animals) | 56 | house cat, lion, pet dog, horse, pig |
| `homes` | 3. Homes and habitats | homes, habitats (+12 animals) | 50 | red fox, brown bear, polar bear, Eurasian badger, Eurasian otter |
| `moving` | 4. Moving and staying safe | movement, survival (+10) | 46 | grey wolf, meerkat, European hedgehog, ear, nose |
| `neighbours` | 5. Mammal or not? | neighbours (+11 e.g. fur, milk, whale, bat, platypus) | 43 | large flying fox, platypus, humpback whale, bottlenose dolphin, fur |
| `watching` | 6. Be an animal watcher | watching (+34 UK wildlife and concepts) | 47 | house cat, Scottish wildcat, pet dog, red fox, Eurasian badger |

Levels (Teacher selection > Level): `1` Level 1 = 111 words (familiar); `2` Level 2 = 179; `3` Level 3 = 92 (harder).

### 2b. Collections (Teacher selection > Collection)

| Collection id | Title | Words | 5 sample words |
| --- | --- | --- | --- |
| `pets` | Pets | 25 | house cat, pet dog, ferret, wood mouse, brown rat |
| `farm` | On the farm | 27 | horse, pony, donkey, pig, wild boar |
| `sea` | Sea mammals | 45 | sea otter, blue whale, fin whale, humpback whale, minke whale |
| `wild-world` | Wild mammals of the world | 108 | lion, tiger, cheetah, leopard, snow leopard |
| `lookalikes` | Lookalikes | 10 | large flying fox, platypus, humpback whale, bottlenose dolphin, harbour seal |
| `staying-safe` | Staying safe | 27 | house cat, pet dog, red fox, grey wolf, brown bear |

### 2c. Meet the Words groups (Home > Meet the Words)

Picker shows **All Words** (382) first, then these ten in this order. Minutes: about 30–40 s a card with talk, so pick a family or ~12–15 words for a 10-minute step.

| Group id | Card title (exact) | Words | In lesson | 5 sample words |
| --- | --- | --- | --- | --- |
| `mammals` | Meet the Mammals | 188 | 1 | house cat, lion, tiger, cheetah, leopard |
| `body` | Bodies Up Close | 33 | 1 | fur, wool, spines, stripes, spots |
| `life-cycle` | Mothers & Young | 21 | 2 | mother, baby, born, egg, milk |
| `food` | Food & Feeding | 21 | 2 | grass, hay, bamboo, leaf, fruit |
| `homes` | Homes & Shelters | 15 | 3 | burrow, warren, sett, den, holt |
| `movement` | On the Move | 20 | 4 | walk, wade, run, gallop, scamper |
| `survival` | Senses & Survival | 16 | 4 | sniff, listen, breathe, groom, hide |
| `habitats` | Habitats & Seasons | 23 | 3 | habitat, land, forest, rainforest, branch |
| `neighbours` | Other Animals | 32 | 5 | house sparrow, robin, barn owl, golden eagle, mallard |
| `watching` | Animal Watching | 13 | 6 | grown-up, quiet, stay back, gentle, binoculars |

### 2d. Families (second picker inside Meet the Mammals and Other Animals)

Used by Meet the Words, Homeward Trail, Flip the Tiles, Picture Pick and the Sort It "Which family?" sort. Meet the Mammals families sit under five headings.

| Family id | Title (exact) | Heading | Words | 5 sample words |
| --- | --- | --- | --- | --- |
| `cats` | Cat family | Cats, dogs & cousins | 10 | house cat, lion, tiger, cheetah, leopard |
| `dogs` | Dog family | Cats, dogs & cousins | 8 | pet dog, red fox, arctic fox, fennec fox, grey wolf |
| `bears` | Bear family | Cats, dogs & cousins | 6 | brown bear, polar bear, giant panda, American black bear, sun bear |
| `weasels` | Weasel family | Cats, dogs & cousins | 10 | Eurasian badger, honey badger, Eurasian otter, sea otter, stoat |
| `raccoons` | Raccoons, skunks & red pandas | Cats, dogs & cousins | 5 | common raccoon, ring-tailed coati, kinkajou, striped skunk, red panda |
| `mongooses` | Meerkats, mongooses & hyenas | Cats, dogs & cousins | 6 | meerkat, banded mongoose, dwarf mongoose, spotted hyena, striped hyena |
| `rodents` | Rodents | Small mammals | 18 | wood mouse, house mouse, harvest mouse, brown rat, black rat |
| `rabbits` | Rabbits, hares & pikas | Small mammals | 5 | European rabbit, brown hare, mountain hare, snowshoe hare, American pika |
| `insect-eaters` | Hedgehogs, moles & shrews | Small mammals | 5 | European hedgehog, African pygmy hedgehog, European mole, common shrew, water shrew |
| `bats` | Bats | Small mammals | 6 | large flying fox, common pipistrelle, brown long-eared bat, Daubenton's bat, greater horseshoe bat |
| `horses` | Horse family | Hooves & trunks | 5 | horse, pony, donkey, plains zebra, Grevy's zebra |
| `rhinos` | Rhinos & tapirs | Hooves & trunks | 6 | white rhinoceros, black rhinoceros, Indian rhinoceros, Sumatran rhinoceros, Malayan tapir |
| `elephants` | Elephants & cousins | Hooves & trunks | 5 | African bush elephant, African forest elephant, Asian elephant, rock hyrax, aardvark |
| `giraffes` | Giraffes & okapi | Hooves & trunks | 5 | reticulated giraffe, Masai giraffe, northern giraffe, southern giraffe, okapi |
| `pigs` | Pigs & hippos | Hooves & trunks | 7 | pig, wild boar, common warthog, red river hog, babirusa |
| `deer` | Deer family | Hooves & trunks | 6 | red deer, roe deer, fallow deer, muntjac deer, reindeer |
| `camels` | Camels & llamas | Hooves & trunks | 6 | dromedary camel, Bactrian camel, llama, alpaca, guanaco |
| `cattle` | Cattle, sheep, goats & antelopes | Hooves & trunks | 9 | cow, sheep, goat, American bison, African buffalo |
| `primates` | Monkeys, apes & lemurs | Monkeys, pouches & more | 13 | vervet monkey, capuchin monkey, spider monkey, Japanese macaque, olive baboon |
| `pouched` | Pouched & egg-laying mammals | Monkeys, pouches & more | 10 | red kangaroo, eastern grey kangaroo, red-necked wallaby, koala, common wombat |
| `sloths` | Sloths, anteaters & armadillos | Monkeys, pouches & more | 5 | three-toed sloth, two-toed sloth, giant anteater, southern tamandua, nine-banded armadillo |
| `whales` | Whales | Water mammals | 10 | blue whale, fin whale, humpback whale, minke whale, grey whale |
| `dolphins` | Dolphins & porpoises | Water mammals | 8 | bottlenose dolphin, common dolphin, orca, Risso's dolphin, long-finned pilot whale |
| `seals` | Seals, sea lions & walrus | Water mammals | 10 | harbour seal, grey seal, harp seal, leopard seal, southern elephant seal |
| `sea-cows` | Sea cows | Water mammals | 4 | West Indian manatee, Amazonian manatee, West African manatee, dugong |
| `birds` | Birds | (Other Animals) | 7 | house sparrow, robin, barn owl, golden eagle, mallard |
| `reptiles` | Reptiles | (Other Animals) | 5 | grass snake, common lizard, Hermann's tortoise, green sea turtle, Nile crocodile |
| `amphibians` | Amphibians | (Other Animals) | 5 | common frog, common toad, tadpole, smooth newt, fire salamander |
| `fish` | Fish | (Other Animals) | 5 | roach, goldfish, Atlantic salmon, blacktip reef shark, spiny seahorse |
| `minibeasts` | Minibeasts | (Other Animals) | 7 | red wood ant, honey bee, red admiral, seven-spot ladybird, garden spider |
| `sea-animals` | Other sea animals | (Other Animals) | 3 | shore crab, common octopus, moon jellyfish |

Meet the Mammals has 25 families and Other Animals has 6, so 31 in all.

### 2e. Reading sentences (curriculum.readingPractice, 19 lines)

Ids `read-1` … `read-19`, shown in Phonics & Sight Words > Listen & Read (the three "Talk together" questions are kept; lines with "…" are skipped). Types: Read together (`read-1`–`read-9`), Read, draw & talk (`read-10`–`read-14`), Say together (`read-15` A mammal has a backbone; `read-16` A hedgehog sleeps all winter), Talk together (`read-17` Does it have fur or hair?; `read-18` Who is the baby's mother?; `read-19` Where does it live?). Each carries a teacher note and a curriculum objective (`traits`, `young`, `homes`, `sentences`, `care`).

---

## 3. Media (Home > Media)

### 3a. Presentation decks (Media > Presentation, "Lesson" dropdown)

All 1920 x 1080, Previous / Next / Full screen, Teacher notes under each slide, "Jump to" menu. Some slides hide the answer until Next ("Show answer").

| Deck id | Dropdown label | Title on screen | Slides | Minutes |
| --- | --- | --- | --- | --- |
| `intro` | Start here | Start here: What is a mammal? | 16 | ~12–14 |
| `full` | Whole topic | Mammals: the whole topic | 156 | too long for one step: use a section (below) |
| `lookalike` | Dolphin or shark? | Mammal or lookalike? Dolphin or shark? | 12 | ~10–12 |
| `bat-bird` | Bat or bird? | Mammal or lookalike? Bat or bird? | 12 | ~10–12 |

`intro` slides: 1 Start here: What is a mammal? · 2 Animals come in groups · 3 Hair or fur · 4 A backbone · 5 Lungs to breathe air · 6 Babies drink milk · 7 A warm body · 8 Most mammal babies are born · 9 Is a whale a mammal? · 10 Is a bat a mammal? · 11 Is a penguin a mammal? · 12 Is a shark a mammal? · 13 Is a person a mammal? · 14 Every mammal, most mammals · 15 What every mammal needs · 16 Remember the clues.

`lookalike` slides: 1 cover · 2 Which one is the mammal? · 3–8 six clues (tail, breathing air, skin, fin bones, milk, warm inside) · 9 The dolphin is the mammal · 10 An orca: mammal or fish? · 11 A tuna: mammal or fish? · 12 How to spot a dolphin.

`bat-bird` slides: 1 cover · 2 Which one is the mammal? · 3–8 six clues (fur or feathers, hand wing, teeth or beak, milk, ears, sleeps upside down) · 9 The bat is the mammal · 10 An owl: mammal or bird? · 11 A flying squirrel: mammal or bird? · 12 How to spot a bat.

`full` deck sections (slide numbers are 1-based; slide index in a route = number − 1). Each word-group section is an intro slide, word slides and two quick checks (`-q1`, `-q2`).

| Slides | Section (slide ids) | Count | Minutes | Matching lesson |
| --- | --- | --- | --- | --- |
| 1–3 | Cover, "10 stops on the way", What is a mammal? (`cover`, `agenda`, `what-is-a-mammal`) | 3 | 3 | 1 |
| 4–54 | Meet the Mammals (`mammals-intro`, `mammals-1`…`48`, `mammals-q1/q2`) | 51 | cap ~15 (pick a run) | 1 |
| 55–66 | Bodies Up Close (`body-…`, ends with `body-9` Warm-blooded) | 12 | ~10 | 1 |
| 67–76 | Mothers & Young (`life-cycle-…`, `life-cycle-circle`) | 10 | ~8 | 2 |
| 77–87 | Food & Feeding (`food-…`, `eats-both`, `food-chain-row`) | 11 | ~8 | 2 |
| 88–94 | Homes & Shelters (`homes-…`) | 7 | ~7 | 3 |
| 95–103 | On the Move (`movement-…`) | 9 | ~9 | 4 |
| 104–111 | Senses & Survival (`survival-…`, `winter-ways`) | 8 | ~7 | 4 |
| 112–120 | Habitats & Seasons (`habitats-…`) | 9 | ~9 | 3 |
| 121–131 | Other Animals (`neighbours-…`) | 11 | ~10 | 5 |
| 132–139 | Animal Watching (`watching-…`, `endangered-mammals`) | 8 | ~6 | 6 |
| 140–154 | Staying safe (`safety-intro`, `safety-rules`, `safety-q1`…`q13`) | 15 | ~12 | 6 |
| 155–156 | What we learned (`recap`), Keep exploring (`keep-exploring`) | 2 | 2 | any |

(The lesson column is inferred from the matching word group; the deck itself does not tag lessons.)

### 3b. Videos (Media > Videos)

The data has no `id` field; the stable key below is the file key used in `assets/media/` (and the list position). All have English captions (.vtt), a poster, Download, and "Play all". Lengths are the real file durations.

**Storybook videos** (one animal's story; listed first on the tab)

| # | Key | Title (exact) | Length | Fits lesson (by content; not tagged) |
| --- | --- | --- | --- | --- |
| 1 | `whiskers` | Whiskers, Paws and Tails | 0:34 | 1 (body) |
| 2 | `joey` | A Joey Grows Up | 0:34 | 2 |
| 3 | `hedgehog-sleep` | The Hedgehog's Long Sleep | 0:34 | 4 / 3 (seasons) |
| 4 | `whale` | The Whale and Her Calf | 0:34 | 2 / 5 |
| 5 | `watcher` | The Badger Watcher | 0:34 | 6 |
| 6 | `badger-year` | A Year with the Badgers | 1:04 | 3 |
| 7 | `night` | Who's Awake at Night? | 0:34 | 4 (nocturnal) |
| 8 | `lamb` | The Lamb Who Lost Her Mum | 1:04 | 2 |
| 9 | `squirrel` | The Squirrel's Secret Nuts | 1:04 | 2 / 3 |
| 10 | `otter` | The Otter's River Day | 1:04 | 4 |
| 11 | `arctic-fox` | The Fox Who Changed Her Coat | 1:04 | 3 / 4 (camouflage) |
| 12 | `polar-bear` | The Polar Bear Cub's First Spring | 1:04 | 2 / 3 |
| 13 | `cheetah` | The Cheetah Cubs Learn to Run | 1:04 | 4 |

**Narrated lessons** (one idea across many animals; "one narrated lesson per group" per the code comment)

| # | Key | Title (exact) | Length | Word group / lesson |
| --- | --- | --- | --- | --- |
| 1 | `what-is-a-mammal` | What is a mammal? | 1:23 | mammals / 1 |
| 2 | `mammal-bodies` | Mammal bodies | 1:28 | body / 1 |
| 3 | `mammal-babies` | Mammal babies | 1:23 | life-cycle / 2 |
| 4 | `what-mammals-eat` | What mammals eat | 1:25 | food / 2 |
| 5 | `mammal-homes` | Mammal homes | 1:24 | homes / 3 |
| 6 | `how-mammals-move` | How mammals move | 1:21 | movement / 4 |
| 7 | `staying-safe` | Staying safe | 1:22 | survival / 4 (about how mammals stay safe, not child safety) |
| 8 | `where-mammals-live` | Where mammals live | 1:25 | habitats / 3 |
| 9 | `mammal-neighbours` | Mammal neighbours | 1:27 | neighbours / 5 |
| 10 | `dolphin-or-shark` | Dolphin or shark? | 3:38 | twin of deck `lookalike` / 5 |
| 11 | `bat-or-bird` | Bat or bird? | 3:07 | twin of deck `bat-bird` / 5 |
| 12 | `mammals-through-the-year` | Mammals through the year | 1:38 | habitats (seasons) / 3 |
| 13 | `be-a-mammal-watcher` | Be a mammal watcher | 1:20 | watching / 6 |

"Other videos": none exist. Total video time: storybooks ~10:42, narrated lessons ~22:41.

### 3c. Books (Media > Books)

Empty placeholder: "Mammal books are coming soon. Until then, try the words in Meet the Words." No book data exists in the app.

### 3d. Songs (Media > Songs)

Empty placeholder: "Mammal songs are coming soon. Until then, try the words in Meet the Words." No song data or audio exists.

### 3e. Flashcards (Media > Flashcards)

**Picture flashcards**: one PDF per word group, in four print layouts (Print layout dropdown). 11 scopes x 4 layouts = 44 PDFs, `assets/printables/mammals-flashcards-<scope>-a4-<n>-v1.pdf`. Print time only; use in class ~5 min as a warm-up.

| Scope id | Title | Words | Pages at 1 / 2 / 4 / 8 per sheet |
| --- | --- | --- | --- |
| `all` | All Mammals words | 374 | 374 / 187 / 94 / 47 |
| `mammals` | Meet the Mammals | 188 | 188 / 94 / 47 / 24 |
| `body` | Bodies Up Close | 32 | 32 / 16 / 8 / 4 |
| `life-cycle` | Mothers & Young | 18 | 18 / 9 / 5 / 3 |
| `food` | Food & Feeding | 19 | 19 / 10 / 5 / 3 |
| `homes` | Homes & Shelters | 15 | 15 / 8 / 4 / 2 |
| `movement` | On the Move | 20 | 20 / 10 / 5 / 3 |
| `survival` | Senses & Survival | 15 | 15 / 8 / 4 / 2 |
| `habitats` | Habitats & Seasons | 23 | 23 / 12 / 6 / 3 |
| `neighbours` | Other Animals | 32 | 32 / 16 / 8 / 4 |
| `watching` | Animal Watching | 12 | 12 / 6 / 3 / 2 |

The word counts in this flashcard table are from 9 Dec. The groups now hold 382 words (section 2c); the eight "picture coming" words in docs/word-art-status.json join the printable flashcards when their art lands.

Layout values: `1` A4 · 1 large card, `2` A4 · 2 cards, `4` A4 · 4 cards, `8` A4 landscape · 8 cards. There are no flashcard packs per lesson or per family.

**Sound mats** (same tab, A4 or "A4 landscape · 2 A5 mats"):

| Id | Title | Detail |
| --- | --- | --- |
| `alphabet-mat` | Alphabet sound mat | 26 letters · 1 page (A4 and A5) |
| `blends-mat` | Consonant blends mat | 37 blends · 1 page (A4 and A5) |
| `families-mat` | Sound families mat | 49 sounds · 1 page (A4 and A5) |
| `letter-cards` | Letter cards | 26 cards · 5 pages (A4 only) |

---

## 4. Activities and games

### 4a. Standard activities (mode ids from `topic.modes`)

| Mode id | Title (exact) | Where | What it is / skill | Minutes |
| --- | --- | --- | --- | --- |
| `learn` | Meet the Words | Home > Meet the Words | Picture card per word: name, definition, sentence, Listen; kind-of tags ("A kind of bear") and arrows on body-part pictures. Vocabulary. | 5–15 (by group size) |
| `sort` | Sort It | Home > Activities > Sort It | Put each word in one of two groups (or pick its family). Classification. Plays the whole sort pool in one go, so narrow it with Teacher > Lesson, or stop early. | 8–12 |
| `detective` | Detective | Home > Activities > Detective | A picture is revealed bit by bit; tap Guess and choose from 3 written words. Reveal: Mosaic / Pixel / Silhouette; Time: 30 / 45 / 60 s. Observation, vocabulary. Plays all words in scope. | 8–12 |
| `identify` | Which One Is It? | Home > Activities > Which One Is It? | Read/hear a word, pick its picture. Count 10 / 20 / 30 / 60 / All. Word recognition. | 8–12 (10–20 words) |
| `spelling` | Homeward Trail | Home > Activities > Homeward Trail | Hangman-style letter guessing; each right word helps the rabbit hop home; 9 wrong guesses per word. Count 10 / 20 / 30 / All. Spelling, letter names. | 10–15 |
| `flip` | Flip the Tiles | Home > Activities > Flip the Tiles | Memory pairs; at least 10 different words; board up to 10 / 20 / 30 words (20 / 40 / 60 tiles). Memory, vocabulary. | 8–12 (10 words) |
| `wheel` | Picture Pick | Home > Activities > Picture Pick | Random picker (Picture Reel or Field Basket) shows a word to read and sound out. Reading, speaking. | 5–10 |
| `knowledge` | Knowledge & Safety | Home > Knowledge & Safety | Multiple-choice questions with an explanation after each. See section 5. | 8–12 |

Pickers: Meet the Words, Homeward Trail, Flip the Tiles and Picture Pick start with the group picker (2c), then families (2d) for Meet the Mammals and Other Animals. Which One Is It? goes straight to the word count. All respect the Teacher selection.

### 4b. Sort It sorts (Activities > Sort It, "What shall we sort?")

| Rule id | Card title | Groups | Words (all in scope) |
| --- | --- | --- | --- |
| `mammal-or-not` | Mammal or not? | Mammal / Not a mammal | 64 (32 each side; evened out 24 Dec) |
| `land-or-water` | Land or water? | Land / Water (both-ways animals left out) | 48 (25 land, 23 water; evened out 24 Dec) |
| `home-or-food` | Home or food? | Home / Food | 27 |
| `body-or-movement` | Body part or movement? | Body part / Movement | 46 |
| `which-family` | Which family? | 31 families, 3 offered per turn | 220 |

Each card has an "i" button with a teacher note. Natural lesson fits (not tagged in data): mammal-or-not = 5, home-or-food = 2/3, body-or-movement = 1/4, which-family = 1.

### 4c. Data rules that are not screens

- **Kind-of** (`kind-of.js`): 16 word-to-word links (e.g. pony is a kind of horse) and 230 labels shown on Meet the Words cards ("A kind of …"). Not a separate activity.
- **Look-alikes** (`look-alikes.js`): 309 look-alike pairs and 109 "picture shows" links that stop Which One Is It?, Detective and Which family? offering confusable answers together. Not a separate activity. The teachable "lookalike" content is the two decks and two videos in section 3.
- **Word practice** (`word-practice-view.js`): the screen behind Short vowels, Sound & Blend and Listen & Read (section 6).

### 4d. Mammal Games (Home > Mammal Games)

All six are built (none is a placeholder). Each has Easy / Medium / Hard, a How to play panel and stars; best scores are saved on the device. Not tagged to lessons in data; the "fits" column is by content.

| Game id | Title (exact) | Kind | What it practises | Level sizes | Minutes | Fits lesson |
| --- | --- | --- | --- | --- | --- | --- |
| `checkup` | Mammal Check-up | Education | Three checks (hair or fur? breathes air? milk for babies?) then stamp Mammal / Not a mammal | 4 / 6 / 6 visitors | 8–10 | 1, 5 |
| `homes` | Home Before Dark | Education | Flip path switches so each animal reaches its own home (warren, sett …); Hard adds farm homes | 3 homes 5 animals 90 s / 5–7, 130 s / 7–9, 110 s | 8–12 | 3 |
| `nursery` | Nursery Round-up | Education | Match each baby to its mother; Hard shows names only (reading) | 3 / 5 / 6 pairs | 8–10 | 2 |
| `otter` | Otter Dive | Arcade | Catch fish, surface for air (mammals breathe air); also the Home banner | rounds of 60 / 75 / 90 s | 8–12 | 4, 5 |
| `dash` | Burrow Dash | Arcade | Rabbit hops, eats leaves, hides in burrows from eagle/fox (prey, predator, plant-eater) | rounds of 60 / 75 / 90 s | 8–12 | 3, 4 |
| `bat` | Bat Night Hunt | Arcade | Echo in the dark to find moths (nocturnal, echolocation) | nights of 60 / 75 / 90 s | 8–12 | 4, 5 |

---

## 5. Knowledge & Safety (Home > Knowledge & Safety)

Source: `knowledge-bank.js` via `topic.knowledgeQuestions`. **153 questions**, each with choices, one right answer and an explanation; 14 have a painted teaching scene. A group card plays all its questions (with Continue if left part-way). Roughly 30–45 s a question.

| Card (exact) | Group id | Questions | Lesson (via group) |
| --- | --- | --- | --- |
| All Questions | `all` | 153 | all |
| Staying Safe | `safety` | 13 (questions marked safe) | 6 |
| Meet the Mammals | `mammals` | 20 | 1 |
| Bodies Up Close | `body` | 19 | 1 |
| Mothers & Young | `life-cycle` | 14 | 2 |
| Food & Feeding | `food` | 18 | 2 |
| Homes & Shelters | `homes` | 11 | 3 |
| On the Move | `movement` | 11 | 4 |
| Senses & Survival | `survival` | 18 | 4 |
| Habitats & Seasons | `habitats` | 12 | 3 |
| Other Animals | `neighbours` | 18 | 5 |
| Animal Watching | `watching` | 12 | 6 |

The 13 safety question ids: `wild-big`, `mother-near`, `hedgehog-touch`, `seal-pup-alone`, `cows-field`, `wildlife`, `pet`, `hands`, `baby-alone`, `quiet`, `feed-wild`, `jellyfish-beach`, `bee-near` (each also counts in its own group). Example question ids: `milk` ("What do mammal mothers make to feed their babies?"), `hair`, `eggs`.

There is no separate "quiz" screen: the quiz-like activities are Knowledge & Safety, Which One Is It? and the deck quick checks (`*-q1/q2`, `is-it-*`).

---

## 6. Phonics & Sight Words (Home > Phonics & Sight Words)

| Section id | Tile label (exact) | What it is | Content | Minutes |
| --- | --- | --- | --- | --- |
| `alphabet` | Alphabet names & sounds | Shared letter cards with recorded letter names and sounds, Mammals pictures; search box | 26 letters | 5–10 |
| `cvc` | Short vowels (CVC) | One word card at a time: picture, Spell the word, Sound it out, meaning | 11 words: cat, dog, rat, pig, bat, cub, kid, den, dig, run, hop | 5–10 |
| `blends` | Consonant blends | Shared blend cards with recordings and pictures | 37 blends (bl, br, cl, cr, dr, fl, fr, ft, gl, gr, lf, lk, lp, lt, mp, nch, nd, nk, nt, pl, pr, pt, sc, scr, shl, sm, sr, sk, sl, sn, sp, st, str, thr, tr, tw, xt) | 5–10 |
| `families` | Sound families | Shared phoneme cards (vowel and consonant sounds) with pictures | 49 sounds (short a–u, ay, ee, eye, oh, oo, short oo, ar, or, er, ow, oy, ear, air, ure, yoo, consonants, ng, qu, sh, th, voiced th, ks, zh, tion, ture, schwa) | 5–10 |
| `words` | Sound & Blend | Same word card for any Mammals word (Group filter, search), sounded out from hand-written sound plans | all words in scope (374) | 5–10 |
| `reading` | Listen & Read | One sentence at a time, lit word by word as it plays | 19 reading lines + each word's sentence (~389 sentences) | 5–10 |
| `sight` | Weekly sight words | 36-week class plan (shared pack) | see below | 10–12 a week page |

Note: "Sound families" (phonemes, 49) is different from the weekly **word family** (rime such as -at) on each sight-word week page.

### Weekly sight words (Phonics & Sight Words > Weekly sight words > Week N)

36 weeks, **330 sight words** in all, 4 to 15 a week, plus one word family (4 words) a week. Week page: (1) Sight words, tap to hear, Find the word check; (2) Word family: -xx with 4 words and pictures; (3) Book N panel ("coming soon"); a "class knows this week" tick; Print the full sheets (2 or 3 pages) for that week.

| Week | Words | Sight words | Family: words |
| --- | --- | --- | --- |
| 1 | 5 | a, and, in, here, is | -at: cat, hat, mat, bat |
| 2 | 5 | has, the, like, dog, ball | -ed: red, bed, fed, Ted |
| 3 | 4 | yes, no, to, I | -ip: lip, dip, tip, sip |
| 4 | 6 | some, they, are, for, this, can | -ot: cot, dot, pot, hot |
| 5 | 5 | come, it, into, we, have | -ut: cut, hut, rut, nut |
| 6 | 5 | he, go, look, want, you | -am: ham, ram, jam, yam |
| 7 | 7 | up, at, down, on, see, get, me | -et: pet, net, wet, let |
| 8 | 7 | please, with, one, that, help, good, an | -it: sit, bit, hit, pit |
| 9 | 7 | give, was, school, man, water, says, full | -op: cop, pop, hop, top |
| 10 | 8 | make, she, will, us, house, children, be, off | -ub: cub, rub, hub, tub |
| 11 | 8 | there, then, put, his, big, little, my, two | -an: van, tan, pan, fan |
| 12 | 7 | her, him, what, do, all, or, not | -eg: beg, peg, leg, keg |
| 13 | 9 | by, where, now, them, of, about, said, so, after | -ig: dig, pig, wig, fig |
| 14 | 8 | pull, out, must, but, had, our, from, as | -ock: rock, sock, lock, block |
| 15 | 8 | more, who, other, which, again, know, how, ask | -ug: bug, mug, hug, tug |
| 16 | 9 | if, best, your, very, much, three, their, own, time | -ap: lap, map, tap, cap |
| 17 | 9 | live, love, friend, today, when, next, old, does, because | -en: ten, men, hen, den |
| 18 | 9 | every, day, been, before, find, father, door, Mr, Mrs | -ick: sick, lick, pick, wick |
| 19 | 12 | fast, along, too, nice, bring, always, call, another, wish, could, would, morning | -oll: roll, toll, troll, stroll |
| 20 | 11 | were, think, hope, send, many, buy, blue, never, did, just, right | -uck: buck, luck, tuck, duck |
| 21 | 11 | place, present, holiday, road, cream, rain, woods, back, first, new, over | -ack: sack, rack, pack, Jack |
| 22 | 11 | long, came, last, week, head, night, made, went, once, open, black | -ell: bell, sell, tell, well |
| 23 | 11 | got, only, name, use, white, mean, nothing, better, than, under, people | -ill: bill, fill, pill, mill |
| 24 | 11 | left, year, bad, beautiful, these, those, both, until, push, clothes, Christmas | -oss: boss, toss, cross, floss |
| 25 | 13 | show, turn, try, climb, sometimes, hold, its, pretty, without, anyone, also, together, course | -ull: dull, skull, hull, gull |
| 26 | 13 | having, through, someone, six, small, doing, same, far, while, it's, ready, real, each | -ink: pink, sink, wink, link |
| 27 | 12 | making, set, against, win, part, grass, floor, building, face, mind, child, wild | -in: pin, tin, bin, fin |
| 28 | 14 | near, large, behind, move, start, past, around, close, else, might, young, during, side, become | -ab: cab, crab, tab, dab |
| 29 | 13 | quite, further, feel, anything, few, we'll, able, wrong, hard, though, most, however, although | -id: lid, kid, skid, grid |
| 30 | 13 | leave, getting, stay, light, seen, minutes, sure, busy, coming, food, cold, gold, told | -ob: job, sob, rob, blob |
| 31 | 15 | knew, news, thought, sign, done, whose, enough, perhaps, oh, pay, led, ground, heard, cover, whole | -ud: mud, bud, thud, spud |
| 32 | 15 | even, poor, need, report, early, different, still, front, plan, ago, air, low, land, questions, met | -ish: fish, dish, swish, squish |
| 33 | 15 | later, son, between, story, several, business, kind, sorry, hair, post, class, pass, plant, path, bath | -ash: dash, crash, splash, flash |
| 34 | 5 | everybody, great, break, steak, hour | -ing: king, ring, wing, swing |
| 35 | 5 | prove, improve, sugar, eye, should | -amp: lamp, ramp, damp, stamp |
| 36 | 4 | any, half, money, parents | -ump: bump, pump, lump, dump |

For a 4-week Mammals unit, weeks 1–4 hold 20 sight words and families -at, -ed, -ip, -ot. Family pictures exist for 96 of the 144 family words; weeks 26, 30, 31, 33, 35 and 36 have no family pictures.

### Word Play (Home > Word Play; shared pack)

Week list (Week 1–36) and "All the words" lists. Each week: 2 opposite pairs, 1 similar pair, 1 word with two meanings, 1 doing word (now and past), a Find the word check, a "class knows it" tick and a printable week sheet. About 8–10 minutes a week page.

| List id | Title | Size |
| --- | --- | --- |
| `opposites` | Opposites | 465 pairs |
| `similar` | Similar words | 508 pairs |
| `meanings` | Two meanings | 387 words |
| `verbs` | Doing words | 397 verbs |

Weeks 1–4: W1 big/small, hot/cold; big ≈ large; bat (animal / stick); go → went. W2 up/down, open/shut; small ≈ little; ring; run → ran. (Weeks 3–36 continue down each list in order; not copied here.)

---

## 7. Arts & Sheets (Home > Arts & Sheets)

Three cards: **Worksheets** (`arts`), **Draw, Trace & Colour** (`trace`), **Crafts** (`crafts`).

### 7a. Worksheets (Arts & Sheets > Worksheets; A4 / A5 switch)

"One sheet at a time" (each 1 page, A4 and A5 PDFs in `assets/printables/worksheets/`). Minutes: 10–15 each at a table.

| Id | Title (exact) | Level | Fits lesson (by content; not tagged) |
| --- | --- | --- | --- |
| `label-the-mammal` | Label the mammal | Easy | 1 |
| `match-the-words` | Match the words | Easy | any |
| `trace-the-words` | Trace the words | Easy | any |
| `mothers-and-babies` | Mothers and babies | Easy | 2 |
| `animal-homes` | Animal homes | Medium | 3 |
| `mammal-or-not` | Mammal or not? | Medium | 5 |
| `fox-mask` | Make a fox mask | Medium | any (craft) |
| `draw-your-own-mammal` | Draw your own mammal | Hard | any |

"Whole packs":

| Pack | Title on card | Contents |
| --- | --- | --- |
| `worksheetsPack` | All worksheets | the 8 sheets above, 8 pages |
| `tracing` easy | Tracing: Easy | 10 pictures, 10 pages A4 (5 A5) |
| `tracing` medium | Tracing: Medium | 10 pictures, 10 pages A4 (5 A5) |
| `tracing` hard | Tracing: Hard | 10 pictures, 10 pages A4 (5 A5) |
| `pixelSheetsPack` | Colour by number | 6 pictures: Pig, Mouse, Fox, Rabbit, Whale, Hedgehog |
| `sightSheetsPack` | Take-home sight words | 36 weeks, 91 pages (A5 = one page a week) |
| `sightSheetsPack` compact | Take-home sight words: one page a week | 36 pages, A4 only, level "Older" |
| `wordPlaySheetsPack` | Take-home Word Play | 36 weeks |

Per-week sheets: each Weekly sight words week page prints its own sheet (weeks 1–12, 14, 15, 34–36: 2 pages; weeks 13, 16–33: 3 pages; plus a one-page compact version). Each Word Play week page prints its own sheet.

### 7b. Draw, Trace & Colour (Arts & Sheets > Draw, Trace & Colour)

Tabs: **Draw & Trace** (Level, How to play: Step by step / Watch it all first, Pen look), **Colour** (paint the same pictures), **Pixels** (colour-by-number on screen, plus a "Print them" card). Levels: Easy, Medium, Hard, My pictures ("Draw my own"). Minutes: 5–10 a picture.

| Level | Picture ids and names |
| --- | --- |
| Easy | `easy-01-mouse` Mouse · `easy-02-whale` Whale · `easy-03-cat` Cat · `easy-04-pig` Pig · `easy-05-rabbit` Rabbit · `easy-06-hedgehog` Hedgehog · `easy-07-fox` Fox · `easy-08-sheep` Sheep · `easy-09-bat` Bat · `easy-10-seal` Seal |
| Medium | `medium-01-squirrel-with-a-nut` Squirrel with a nut · `medium-02-rabbit-by-its-burrow` Rabbit by its burrow · `medium-03-elephant` Elephant · `medium-04-lion` Lion · `medium-05-giraffe` Giraffe · `medium-06-kangaroo-and-joey` Kangaroo and joey · `medium-07-otter-floating` Otter floating · `medium-08-zebra` Zebra · `medium-09-cow-and-calf` Cow and calf · `medium-10-dolphin-jumping` Dolphin jumping |
| Hard | `hard-01-rabbit-warren` Rabbit warren · `hard-02-farm-friends` Farm friends · `hard-03-badger-at-its-sett` Badger at its sett · `hard-04-beaver-lodge` Beaver lodge · `hard-05-stag-in-the-forest` Stag in the forest · `hard-06-hedgehog-in-leaves` Hedgehog in the leaves · `hard-07-bats-in-the-barn` Bats in the barn · `hard-08-elephant-family` Elephant family · `hard-09-seal-and-pup` Seal and pup · `hard-10-monkeys-in-the-trees` Monkeys in the trees |
| Pixels | `pig` Pig · `mouse` Mouse · `fox` Fox · `rabbit` Rabbit · `whale` Whale · `hedgehog` Hedgehog |

All 30 line-art pictures are ready (in `READY`). The same 30 are the Tracing packs in 7a.

### 7c. Crafts (Arts & Sheets > Crafts)

Shown one step at a time with a materials list; steps needing scissors are marked for a grown-up. Each has 5 steps. Minutes: 20–30 (longer than one hour block allows unless prepared).

| Id | Title (exact) | Fits lesson (by content; not tagged) |
| --- | --- | --- |
| `paper-plate-lion` | Paper plate lion | 1 |
| `tube-rabbit` | Cardboard tube rabbit | 3 / 4 |
| `paper-plate-hedgehog` | Paper plate hedgehog | 4 |
| `kangaroo-pouch` | Kangaroo with a pocket pouch | 2 |
| `paper-whale` | Spouting paper whale | 5 |
| `sock-elephant` | Elephant trunk puppet | 1 |

### 7d. Sound mats and sight sheets

Sound mats live in Media > Flashcards (see 3e), not in Arts & Sheets. Sight-word sheets are in Worksheets packs and on each week page (7a).

---

## 8. Readers / books

None in the app. Media > Books is a "coming soon" note, and each Weekly sight words week page has a "Book N" panel that says the book is coming soon and how many words it may use. Docs (`docs/READERS-36-PLAN.md`, `HANDOFF.md`) say StoryLoom has written reader Books 1–5 (and planned 1–12, now being redone for the 36-week plan) in other repos, but none is wired into this app, so lessons cannot open them.

---

## Gaps (things a lesson plan would want that do not exist yet)

- **Songs**: Media > Songs is empty. No Hello, Goodbye, theme or phonics songs exist, though the lesson frame plans four song blocks an hour.
- **Books / weekly readers**: none in the app (Media > Books and the week page Book panel are placeholders).
- **No lesson tags on games, worksheets, crafts, videos or Sort It**: only words, Knowledge questions (through their groups) and the Teacher selection know about the six lessons. The "fits lesson" columns above are judgement, not data.
- **Mammal Games ignore the Teacher selection** (by design: each has its own animals). Since 9 Dec each game has `lessons` tags in topic-games.js: checkup = mammals, neighbours; homes = homes; nursery = young; otter = moving, neighbours; dash = homes, moving; bat = moving, neighbours. Lesson 6 has no game.
- **Sort It and Detective** now ask How many words? (10 / 20 / 30 / All) like Which One Is It? (9 Dec), so a step can play 10 words.
- **No flashcard packs per lesson, collection or family**: only per word group and All.
- **Full topic deck is 147 slides**; there is no per-lesson deck except `intro`, `lookalike` and `bat-bird`. A step can only open a deck at a slide, not show a range.
- **Videos have no `id` field** in the data; routes must use the file key or list position given above.
- **Lesson 6 (watching) and lesson 2 have few dedicated pieces**: one narrated lesson each for watching (`be-a-mammal-watcher`), no Sort It rule for young/mothers (Nursery Round-up and the Mothers and babies worksheet cover it).
- **Sight-word family pictures** missing for weeks 26, 30, 31, 33, 35, 36 (not needed for a 4-week unit).
- **Curriculum wording is provisional**: `curriculum.js` and the knowledge bank say "teacher review pending".
- Word Play's header comment still says "25 weeks" while the data has 36 weeks (data wins; noted only so writers are not confused).
