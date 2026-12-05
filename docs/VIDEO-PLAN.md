# Mammals video plan: 13 storybooks, 13 lessons (5 Dec 2026)

The owner asked for about 12–13 storybooks and 12–13 narrated lessons (5 Dec 2026).

Rules for each kind (owner, 4 Dec):
- A **storybook** is one animal's story: a beginning, a middle and an end.
- A **narrated lesson** is one idea, shown across many animals, with think-and-answer moments.

Mammals is the blueprint. Insects and Plants each make the same split and the same plan with their own topic.

## Assessment

### Storybooks now (7), all kept

| Video | Verdict |
|---|---|
| Whiskers, Paws and Tails | Keep. One cat; its body parts help it at dusk. |
| A Joey Grows Up | Keep. A clear life story with a funny ending. |
| The Hedgehog's Long Sleep | Keep. It teaches hibernation as a story. |
| The Whale and Her Calf | Keep. Breathing and milk, told through one family. |
| The Badger Watcher | Keep. It is a story told from the watcher's side. |
| A Year with the Badgers | Keep. One sett through the seasons. It is the model storybook. |
| Who's Awake at Night? | Keep. It is the one story with several animals (owner, 5 Dec). |

### Retired concept videos (8), staying off the lists

Each one is a list of animals with one line apiece, so it has no story. Each also repeats a lesson.

| Retired | It repeats | Its idea comes back as |
|---|---|---|
| Mammal or Not? | What is a mammal?, Dolphin or shark? | covered already |
| What Is a Mammal? | What is a mammal? | covered already |
| Where Is My Mum? | Mammal babies | new storybook 1 |
| Who Eats What? | What mammals eat | new storybook 2 |
| Home Before Dark | Mammal homes | new storybook 3 |
| Hide and Stay Safe | Staying safe | new storybook 4 |
| Hot Places, Cold Places | Where mammals live | new storybook 5 |
| Run, Swim, Climb, Fly | How mammals move | new storybook 6 |

### Lessons now (11), all kept

None is useless. Each covers one game group, and no other lesson covers the same group.

| Lesson | Verdict |
|---|---|
| What is a mammal? | Keep. It is the foundation. |
| Mammal bodies | Keep. |
| Mammal babies | Keep. |
| What mammals eat | Keep. |
| Mammal homes | Keep. |
| How mammals move | Keep. |
| Staying safe | Keep. |
| Where mammals live | Keep. |
| Mammal neighbours | Keep, with one small overlap. The shark comes up in three lessons. When the lesson is next re-rendered, swap its shark scene for another fish, such as a salmon. |
| Dolphin or shark? | Keep. It is the first lookalike lesson. |
| Be a mammal watcher | Keep. |

## Replacements

### Six new one-animal storybooks (7 + 6 = 13)

Each one is made the same way as A Year with the Badgers:
- 6–8 narrated lines;
- one animal, followed from start to end;
- painted scenes in the storybook style;
- voice af_heart.

1. **The Lamb Who Lost Her Mum.** A lamb wanders off in a busy field. She calls "Baa!", listens for her mum's voice, finds her and drinks milk. *(Teaches babies.)*
2. **The Squirrel's Secret Nuts.** In autumn a red squirrel buries nuts all over the wood. In winter it digs some up. In spring the forgotten ones grow into tiny trees. *(Teaches food.)*
3. **The Otter's River Day.** An otter leaves its holt at dawn. It swims, catches a fish, eats it on a rock, grooms its fur and goes home. *(Teaches homes and food.)*
4. **The Fox Who Changed Her Coat.** An Arctic fox is brown in summer and turns white for winter. She hides in the snow and grows her brown coat back in spring. *(Teaches staying safe.)*
5. **The Polar Bear Cub's First Spring.** A cub is born in a snow den and drinks milk. In spring it steps out onto the ice and follows mum to the sea. *(Teaches where mammals live.)*
6. **The Cheetah Cubs Learn to Run.** Two cubs play and chase. They watch mum sprint and then try it themselves. *(Teaches movement.)*

### Two new narrated lessons (11 + 2 = 13)

1. **Bat or bird?** This is the second lookalike lesson, made the same way as Dolphin or shark?:
   - a compare scene for each clue;
   - pictures of both animals side by side, with an X-ray of the wing beside a child's hand;
   - six clues: fur or feathers, wing bones like fingers, teeth or a beak, babies drinking milk or eggs, ears, and sleeping upside down.
2. **Mammals through the year.** Each season, shown across many animals:
   - hibernating (hedgehog, dormouse);
   - fattening up (badger);
   - storing food (squirrel);
   - a new coat (Arctic fox, hare);
   - spring babies (lambs, cubs).

   No lesson covers seasons yet. It is not the same as the badger storybook, which follows one sett.

### Later, if the owner wants more lookalikes

- Seal or penguin?
- Pangolin or lizard?
- The platypus: a mammal that lays eggs.

## Order of work (at home, where the renderer and Codex are)

1. Write the eight scripts and get the owner's okay on the wording.
2. Codex art, one batch at a time: storybook scenes first, then the compare pictures for Bat or bird?.
3. Narrate with Kokoro, then render:
   - storybooks with the storybook renderer;
   - lessons with `render-mammals-lesson.mjs` (compare scenes and `pictureDir`).
4. Add the new entries to `src/topics/story-videos.js` and a Bat or bird? deck in `scripts/create-presentation.mjs`.
5. Rebuild media last.

Push only when the owner says.
