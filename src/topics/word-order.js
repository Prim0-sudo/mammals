// The ten word groups and the teaching order inside each, laid out like Insects (blueprint v7.0):
// the mammal itself, its body, how it grows, what it eats, where it lives, how it moves and stays
// safe, the wider world, its animal neighbours, and last how children watch animals safely.
// Every list in the app follows it: Meet the Words, group pickers and later printables,
// flashcards and lesson videos (a test keeps them in step).
// The lists hold all 268 words of the vocabulary plan (docs/VOCABULARY-PLAN.md), approved by the
// owner on 22 November 2026; branch moved from Homes to Habitats. A word shows in the app only once
// its row and picture are in the topic (mammals-words.js); a group with no words
// yet shows as a "coming soon" card (topic.showEmptyGroups) until its words arrive.
// Group ids stay stable (saved progress and the group cards use them).
export const groupRows = [
  // id, label, description, a picture word for the group (the card itself is the painted groups/<id>.webp)
  ["mammals", "Meet the Mammals", "Explore mammals, from mice to whales.", "lion"],
  ["body", "Bodies Up Close", "Look closely at mammal body parts.", "whiskers"],
  ["life-cycle", "Mothers & Young", "See how baby mammals are born, fed and grow.", "joey"],
  ["food", "Food & Feeding", "Find out what mammals eat and drink.", "fruit"],
  ["homes", "Homes & Shelters", "Visit burrows, dens and other mammal homes.", "burrow"],
  ["movement", "On the Move", "Discover how mammals walk, swim, climb and fly.", "hop"],
  ["survival", "Senses & Survival", "Learn how mammals sense the world and stay safe.", "sniff"],
  ["habitats", "Habitats & Seasons", "Explore the places mammals live through the year.", "forest"],
  ["neighbours", "Other Animals", "Meet animals that are not mammals.", null],
  ["watching", "Animal Watching", "Watch animals carefully and kindly.", null],
];

export const categoryOrder = groupRows.map(([id]) => id);

export const wordOrder = {
  mammals: [
    // by family, in the order of the families screen (vocabulary plan v2, 30 November 2026)
    "cat", "lion", "tiger", "cheetah", "leopard", "snow-leopard", "jaguar", "lynx", "puma",
    "scottish-wildcat", "dog", "fox", "arctic-fox", "fennec-fox", "wolf", "dingo", "african-wild-dog",
    "coyote", "bear", "polar-bear", "giant-panda", "american-black-bear", "sun-bear", "sloth-bear", "badger",
    "honey-badger", "otter", "sea-otter", "stoat", "common-weasel", "pine-marten", "ferret",
    "european-polecat", "wolverine", "common-raccoon", "ring-tailed-coati", "kinkajou", "striped-skunk",
    "red-panda", "meerkat", "banded-mongoose", "dwarf-mongoose", "spotted-hyena", "striped-hyena",
    "aardwolf", "mouse", "house-mouse", "harvest-mouse", "rat", "black-rat", "hamster", "guinea-pig",
    "mongolian-gerbil", "chinchilla", "squirrel", "red-squirrel", "eastern-chipmunk", "vole", "bank-vole",
    "water-vole", "beaver", "capybara", "crested-porcupine", "rabbit", "hare", "mountain-hare",
    "snowshoe-hare", "american-pika", "hedgehog", "african-pygmy-hedgehog", "mole", "shrew", "water-shrew",
    "bat", "common-pipistrelle", "brown-long-eared-bat", "daubentons-bat", "greater-horseshoe-bat",
    "common-vampire-bat", "horse", "pony", "donkey", "zebra", "grevys-zebra", "rhinoceros",
    "black-rhinoceros", "indian-rhinoceros", "sumatran-rhinoceros", "malayan-tapir", "lowland-tapir",
    "elephant", "african-forest-elephant", "asian-elephant", "rock-hyrax", "aardvark", "giraffe",
    "masai-giraffe", "northern-giraffe", "southern-giraffe", "okapi", "pig", "wild-boar", "common-warthog",
    "red-river-hog", "babirusa", "hippopotamus", "pygmy-hippopotamus", "deer", "roe-deer", "fallow-deer",
    "muntjac-deer", "reindeer", "moose", "camel", "bactrian-camel", "llama", "alpaca", "guanaco", "vicuna",
    "cow", "sheep", "goat", "american-bison", "african-buffalo", "yak", "blue-wildebeest",
    "thomsons-gazelle", "impala", "monkey", "capuchin-monkey", "spider-monkey", "japanese-macaque", "baboon",
    "mandrill", "ring-tailed-lemur", "chimpanzee", "bonobo", "gorilla", "orangutan", "gibbon", "human",
    "kangaroo", "eastern-grey-kangaroo", "wallaby", "koala", "wombat", "sugar-glider", "tasmanian-devil",
    "virginia-opossum", "platypus", "echidna", "sloth", "two-toed-sloth", "giant-anteater",
    "southern-tamandua", "nine-banded-armadillo", "blue-whale", "fin-whale", "whale", "minke-whale",
    "grey-whale", "bowhead-whale", "north-atlantic-right-whale", "sperm-whale", "beluga", "narwhal",
    "dolphin", "common-dolphin", "orca", "rissos-dolphin", "long-finned-pilot-whale", "amazon-river-dolphin",
    "porpoise", "vaquita", "seal", "grey-seal", "harp-seal", "leopard-seal", "southern-elephant-seal",
    "hawaiian-monk-seal", "sea-lion", "steller-sea-lion", "antarctic-fur-seal", "walrus", "manatee",
    "amazonian-manatee", "west-african-manatee", "dugong",
  ],
  body: [
    "fur", "wool", "spines", "stripes", "spots", "skin", "backbone", "lungs",
    "eye", "ear", "nose", "snout", "bill", "whiskers", "mouth", "tooth", "tongue",
    "paw", "claw", "hoof", "webbed-feet", "tail", "mane", "hump",
    "horn", "antlers", "tusk", "trunk",
    "pouch", "flipper", "fin", "blowhole", "warm-blooded",
  ],
  "life-cycle": ["mother", "baby", "born", "egg", "milk", "feed", "litter", "kitten", "puppy", "calf", "lamb", "kid", "piglet", "foal", "fawn", "cub", "pup", "joey", "grow", "adult", "life-cycle"],
  food: ["grass", "hay", "bamboo", "leaf", "fruit", "berries", "seed", "nuts", "seagrass", "krill", "water", "chew", "graze", "gnaw", "drink", "plant-eater", "meat-eater", "omnivore", "predator", "prey", "food-chain"],
  homes: ["burrow", "warren", "sett", "den", "holt", "cave", "roost", "nest", "drey", "tree-hollow", "lodge", "hutch", "kennel", "stable", "barn"],
  movement: ["walk", "wade", "run", "gallop", "scamper", "hop", "jump", "pounce", "climb", "swing", "hang", "stretch", "carry", "dig", "swim", "paddle", "dive", "float", "glide", "fly"],
  survival: ["sniff", "listen", "breathe", "groom", "hide", "camouflage", "curl-up", "lookout", "herd", "pack", "roar", "howl", "sleep", "nocturnal", "hibernate", "migrate"],
  habitats: ["habitat", "land", "forest", "rainforest", "branch", "hedge", "garden", "farm", "grassland", "mountain", "desert", "snow", "river", "lake", "pond", "beach", "ocean", "ocean-floor", "sea-ice", "spring", "summer", "autumn", "winter"],
  neighbours: [
    "bird", "robin", "owl", "eagle", "duck", "chicken", "penguin",
    "snake", "lizard", "tortoise", "turtle", "crocodile",
    "frog", "toad", "tadpole", "newt", "salamander",
    "fish", "goldfish", "salmon", "shark", "seahorse",
    "ant", "bee", "butterfly", "ladybird", "spider", "snail", "worm",
    "crab", "octopus", "jellyfish",
  ],
  watching: ["grown-up", "quiet", "stay-back", "gentle", "binoculars", "wildlife-hide", "notebook", "field-guide", "footprint", "droppings", "trail-camera", "wash-hands", "endangered"],
};

// Which group a word belongs to, from the lists above.
export const groupOf = Object.fromEntries(
  Object.entries(wordOrder).flatMap(([group, ids]) => ids.map((id) => [id, group])),
);
