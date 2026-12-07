// Storybook videos and narrated mini-lessons (made 1 December 2026, owner's pick "First 14, badgers"),
// made in ludimi-video-production: exports/m-<id>-A-storybook and exports/mammals-lessons hold the masters.
// Storybooks are re-encoded (libx264 crf 23, max 4 Mb/s) so every file stays under 25 MB; voice af_heart.
const credit = "Original Ludimi storybook video.";
const story = (title, id, summary, v = 1) => ({ title, summary, credit, src: `assets/media/story-${id}-v${v}.mp4`, poster: `assets/media/story-${id}-poster-v${v}.jpg`, captions: `assets/media/story-${id}-v${v}.vtt` });
const lesson = (title, id, summary, v = 1) => ({ title, summary, credit: "Original Ludimi narrated lesson.", src: `assets/media/${id}-lesson-v${v}.mp4`, poster: `assets/media/${id}-lesson-poster-v${v}.jpg`, captions: `assets/media/${id}-lesson-v${v}.vtt` });

// Story vs concept (owner, 4 Dec 2026): a storybook video is one animal's story; a narrated lesson is one
// idea across many animals. Concept videos with no lesson twin moved to the lessons list; the ones that
// repeat a lesson are in retiredVideos (files kept) until they are redone as one-animal stories at home.
export const storyVideos = [
  story("Whiskers, Paws and Tails", "whiskers", "A cat explores at dusk with feeling whiskers, quiet paws and a balancing tail."),
  story("A Joey Grows Up", "joey", "A tiny joey grows in its mother's pouch, peeks out and hops off to explore."),
  story("The Hedgehog's Long Sleep", "hedgehog-sleep", "An autumn feast, a nest of leaves, a long winter sleep and a hungry spring wake-up."),
  story("The Whale and Her Calf", "whale", "A mother whale and her calf come up to breathe, the calf drinks milk and they dive."),
  story("The Badger Watcher", "watcher", "Sit still and quiet, use binoculars, and watch badger cubs play without touching or feeding."),
  story("A Year with the Badgers", "badger-year", "One badger sett through the seasons: winter sleep, cubs born, summer play, autumn feasting and home again."),
  // The one storybook with three animals (owner, 5 Dec 2026): it is a story, not a lesson.
  story("Who's Awake at Night?", "night", "A fox, a bat and a hedgehog come out in the garden after dark."),
  // One-animal storybooks added 5 Dec 2026 (owner okayed the scripts in docs/NEW-VIDEO-SCRIPTS.md).
  story("The Lamb Who Lost Her Mum", "lamb", "A lamb skips too far, calls \"Baa!\" and knows her own mum's voice in the flock."),
  story("The Squirrel's Secret Nuts", "squirrel", "A red squirrel hides acorns in autumn, finds some in winter, and a forgotten one grows into an oak."),
  story("The Otter's River Day", "otter", "An otter dives, steers with its tail, catches a fish, grooms its thick fur and swims home to its holt."),
  story("The Fox Who Changed Her Coat", "arctic-fox", "An Arctic fox is brown in summer, grows a thick white coat for winter, hides in the snow and turns brown again."),
  story("The Polar Bear Cub's First Spring", "polar-bear", "A cub is born in a snow den, drinks rich milk, peeks out at the bright spring and follows Mum onto the ice."),
  story("The Cheetah Cubs Learn to Run", "cheetah", "Cheetah cubs hide in the grass, play-chase, watch their fast mum and practise running again and again."),
];

// One narrated lesson per group, plus Dolphin or shark?, Bat or bird? and Mammals through the year, shown in Media > Videos under the storybooks (owner, 5 Dec 2026).
// Only lessons here; no storybook-style videos (owner, 5 Dec 2026).
export const lessonVideos = [
  lesson("What is a mammal?", "what-is-a-mammal", "Fur, a backbone, lungs and milk: the clues that make a mammal."),
  lesson("Mammal bodies", "mammal-bodies", "Fur, whiskers, paws, hooves, trunks and pouches, and what each one is for."),
  lesson("Mammal babies", "mammal-babies", "Kittens, lambs, joeys and cubs: how mammal mums look after their young."),
  lesson("What mammals eat", "what-mammals-eat", "Plant-eaters, meat-eaters, and the water every mammal needs."),
  lesson("Mammal homes", "mammal-homes", "Warrens, setts, dens, dreys and holts: the homes mammals live in."),
  lesson("How mammals move", "how-mammals-move", "Run, hop, climb, swim, and the one mammal that can fly."),
  lesson("Staying safe", "staying-safe", "Sniffing, hiding, camouflage, lookouts and herds: how mammals stay safe."),
  lesson("Where mammals live", "where-mammals-live", "Forests, deserts, sea ice and oceans: each mammal fits its habitat."),
  lesson("Mammal neighbours", "mammal-neighbours", "Birds, fish, frogs, snakes and bees: animals that are not mammals.", 2),
  lesson("Dolphin or shark?", "dolphin-or-shark", "They look alike, but only one is a mammal: tails, breathing, skin, bones, babies and a warm body."),
  lesson("Bat or bird?", "bat-or-bird", "Both can fly, but only one is a mammal: fur, a hand for a wing, teeth, milk, big ears and sleeping upside down.", 2),
  lesson("Mammals through the year", "mammals-through-the-year", "Spring babies, summer play, autumn food and winter sleep: how mammals live through the seasons."),
  lesson("Be a mammal watcher", "be-a-mammal-watcher", "How to watch wild mammals quietly and kindly, with a grown-up."),
];

// Off the lists: each repeats a narrated lesson. Still checked by scripts/check.mjs so the files stay sound.
export const retiredVideos = [
  // Owner, 5 Dec 2026: What is a mammal? and Dolphin or shark? teach the same clues more clearly.
  story("Mammal or Not?", "mammal-or-not", "Check the clues: the whale and the bat are mammals, the shark and the penguin are not, and so are you!"),
  story("What Is a Mammal?", "what-mammal", "A fox shows the clues: fur, breathing air, a backbone, staying warm and drinking milk."),
  story("Where Is My Mum?", "mum", "A lamb, a foal, a calf and a piglet each find their mother on the farm."),
  story("Who Eats What?", "who-eats", "The rabbit nibbles grass, the squirrel buries nuts and the otter catches a fish."),
  story("Home Before Dark", "home-dark", "At sunset the rabbit goes to its burrow, the badger to its sett and the squirrel to its drey."),
  story("Run, Swim, Climb, Fly", "moving", "The cheetah runs, the dolphin swims, the gibbon swings and the kangaroo hops."),
  story("Hide and Stay Safe", "hide", "The hare keeps still, the Arctic fox turns white in winter and the hedgehog rolls into a ball."),
  story("Hot Places, Cold Places", "hot-cold", "The camel, the polar bear, the orangutan and the whale each fit their home."),
];
