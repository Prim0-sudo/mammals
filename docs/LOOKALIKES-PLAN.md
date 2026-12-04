# Plan: "Mammal or lookalike?" lessons (owner request, 5 Dec 2026)

Goal: show children (4–7) *why* a whale is a mammal and a shark is not, with clues they can **see**, not only "breathes air, drinks milk". Each lesson is a side-by-side detective game: look at both animals, find the clue, decide.

## Format: one video and one matching deck per pair
- **Narrated lesson video** (about 2½ min). Made with the existing lesson renderer in ludimi-video-production (06-automation/mammals-lessons, Kokoro af_heart voice, English captions). It goes in Media > Videos > Narrated lessons.
- **Slide deck** with the same clues in the same order, for the teacher to click through. It goes in Media > Presentation as a third deck, "Mammal or lookalike?", beside Start here and Whole topic. Speaker notes go on every slide, with a "vote first, then click to reveal" slide after each clue, as in the existing quick checks.
- **Animations (video only):** short moving clips where movement *is* the clue, such as the tails beating.
- The deck and the video share the same pictures, so the art is made once.

## Lesson 1 (pilot): Dolphin or shark?
Same shape, same sea, but very different animals. There are six clues, each shown with the dolphin on the left and the shark on the right.

| # | Clue | Dolphin / whale (mammal) | Shark (fish) | What the child sees |
|---|---|---|---|---|
| 1 | **Tail** | Tail flukes lie flat (horizontal) and beat **up and down** | Tail fin stands up (vertical) and sweeps **side to side** | Tails seen from behind, then an animated loop of each swimming. Children copy it: hands flat, wave up and down; hands upright, wave side to side. |
| 2 | **Breathing** | Blowhole on top; it must come up for air, and you see the blow | Gill slits on its side; it takes oxygen from the water and never comes up for air | A close-up of the blowhole with a spout, and a close-up of the gill slits |
| 3 | **Skin** | Smooth, rubbery skin; a baby dolphin has a few whiskers on its snout | Rough skin made of tiny tooth-like scales; it feels like sandpaper | A magnified skin patch for each |
| 4 | **Inside the flipper** | Its flipper has arm and finger bones, like your hand | Its fin has no finger bones; its skeleton is gristle (cartilage), like the tip of your nose | An "x-ray" flipper beside a child's hand x-ray; the shark fin's soft rays |
| 5 | **Babies** | One calf is born tail-first; mum pushes it up to breathe and feeds it milk for many months | Pups hatch from an egg case or are born ready; there's no milk, and they swim off alone at once | Calf beside mum; a shark egg case ("mermaid's purse") and a pup swimming away |
| 6 | **Warm or cool** | Warm body, kept warm by a thick blubber layer | Most sharks are as cool as the water around them | A blubber cut-away; a warm and cool colour glow |

**Bonus fun fact:** a dolphin keeps one set of teeth for life, while a shark grows new teeth again and again.

**Ending:** a quick sort game with four pictures: orca, great white shark, manatee and tuna. Look at the tail, then decide mammal or fish.

Facts to keep careful, so nothing taught is wrong:
- Not every shark lays eggs. Some lay egg cases and many give birth to pups. The point is that none of them feed milk.
- "Most sharks are cool" stays "most", because a few, like the great white, keep parts of their body warm.
- Whale hair: some whales are born with a few whiskers and keep only a few. Say "a few whiskers", never "fur".

## Later lessons in the same series, one per pair
2. **Bat or bird?** Wing with finger bones and skin vs wing of feathers; fur vs feathers; teeth vs beak; babies drink milk vs hatch from eggs.
3. **Seal or penguin?** Fur and whiskers vs feathers; flippers with claws vs wings; pup feeds milk vs chick hatches.
4. **Pangolin or lizard?** Scales on a mammal: its belly is hairy, it's warm, and the baby rides on mum and drinks milk.
5. **Platypus: the surprise.** A mammal that lays eggs, but still has fur and feeds milk. Kept to the end, as the "clue that always works is milk and fur" lesson.

## Art (Codex, one batch at a time, studio-photo style like the word pictures)
Pilot needs about 16 pictures:
- dolphin and shark side views;
- both tails from behind;
- the blowhole spouting;
- the gill slits;
- the two skin close-ups;
- the x-ray flipper with a child's hand;
- the shark fin skeleton;
- the dolphin calf with mum;
- a shark egg case;
- a shark pup;
- a blubber cut-away;
- orca, manatee and tuna for the sort game (the great white is already in vocabulary as `shark`).

The swimming loops are built in GSAP for the deck preview and rendered to the video. The existing `dolphin` and `shark` word pictures are reused where they fit.

## Steps
1. The owner approves the clue list and the format (this plan).
2. Codex art brief for Lesson 1, then check sheet to the owner.
3. Lesson JSON script (narration lines, the owner reads and okays the wording), and the deck built in presentation.js format.
4. Render the video, add it to Narrated lessons and the deck to Presentation, and add narration clips.
5. Owner review, then Lessons 2–5 the same way.

What it replaces: the storybook "Mammal or Not?" stays. This series goes deeper and is the teaching version.
