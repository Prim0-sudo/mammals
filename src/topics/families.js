// Animal families: a second layer under Meet the Mammals and Other Animals (the Insects pattern, owner
// 17 November 2026). Vocabulary plan v2 (owner, 30 November 2026): every mammal sits in its real family,
// shown under five section headings, and every animal is named as a species. Owner, 30 Nov (second round):
// no card under five, so hippos join the pigs and egg-layers join the pouched mammals (sea cows: only 4 exist). A family shows only the
// members whose pictures are in the topic. Each picture word must be one of its family's members.
// Wording is a draft for teacher review.
const ids = (text) => text.split(" ");

export const familySections = ["Cats, dogs & cousins", "Small mammals", "Hooves & trunks", "Monkeys, pouches & more", "Water mammals"];

export const families = [
  // Meet the Mammals: 25 families in 5 sections, each with at least 5 species except the sea cows (only 4 exist) (vocabulary plan v2, 30 November 2026)
  { id: "cats", groupId: "mammals", section: 0, label: "Cat family", imageId: "tiger", members: ids("cat lion tiger cheetah leopard snow-leopard jaguar lynx puma scottish-wildcat"), explanation: "It is in the cat family. Cats have soft paws, sharp claws and whiskers." },
  { id: "dogs", groupId: "mammals", section: 0, label: "Dog family", imageId: "fox", members: ids("dog fox arctic-fox fennec-fox wolf dingo african-wild-dog coyote"), explanation: "It is in the dog family, with dogs, foxes and wolves. They have long noses and a strong sense of smell." },
  { id: "bears", groupId: "mammals", section: 0, label: "Bear family", imageId: "polar-bear", members: ids("bear polar-bear giant-panda american-black-bear sun-bear sloth-bear"), explanation: "It is in the bear family. Bears are big, with thick fur, strong paws and short tails." },
  { id: "weasels", groupId: "mammals", section: 0, label: "Weasel family", imageId: "badger", members: ids("badger honey-badger otter sea-otter stoat common-weasel pine-marten ferret european-polecat wolverine"), explanation: "It is in the weasel family. They have long bodies, short legs and thick fur." },
  { id: "raccoons", groupId: "mammals", section: 0, label: "Raccoons, skunks & red pandas", imageId: "red-panda", members: ids("common-raccoon ring-tailed-coati kinkajou striped-skunk red-panda"), explanation: "It is a cousin of the weasels, often with a bushy or ringed tail." },
  { id: "mongooses", groupId: "mammals", section: 0, label: "Meerkats, mongooses & hyenas", imageId: "meerkat", members: ids("meerkat banded-mongoose dwarf-mongoose spotted-hyena striped-hyena aardwolf"), explanation: "It belongs with the meerkats, mongooses and hyenas, hunters of warm, open lands." },
  { id: "rodents", groupId: "mammals", section: 1, label: "Rodents", imageId: "red-squirrel", members: ids("mouse house-mouse harvest-mouse rat black-rat hamster guinea-pig mongolian-gerbil chinchilla squirrel red-squirrel eastern-chipmunk vole bank-vole water-vole beaver capybara crested-porcupine"), explanation: "It is a rodent. Its front teeth keep growing all its life, so it gnaws to keep them short." },
  { id: "rabbits", groupId: "mammals", section: 1, label: "Rabbits, hares & pikas", imageId: "rabbit", members: ids("rabbit hare mountain-hare snowshoe-hare american-pika"), explanation: "It belongs with the rabbits and hares. They have long ears and strong back legs." },
  { id: "insect-eaters", groupId: "mammals", section: 1, label: "Hedgehogs, moles & shrews", imageId: "hedgehog", members: ids("hedgehog african-pygmy-hedgehog mole shrew water-shrew"), explanation: "It belongs with the hedgehogs, moles and shrews. They have pointed noses and eat insects and worms." },
  { id: "bats", groupId: "mammals", section: 1, label: "Bats", imageId: "bat", members: ids("bat common-pipistrelle brown-long-eared-bat daubentons-bat greater-horseshoe-bat common-vampire-bat"), explanation: "It is a bat. Bats are the only mammals that can really fly." },
  { id: "horses", groupId: "mammals", section: 2, label: "Horse family", imageId: "zebra", members: ids("horse pony donkey zebra grevys-zebra"), explanation: "It is in the horse family. Horses, donkeys and zebras walk on one hoof on each foot." },
  { id: "rhinos", groupId: "mammals", section: 2, label: "Rhinos & tapirs", imageId: "rhinoceros", members: ids("rhinoceros black-rhinoceros indian-rhinoceros sumatran-rhinoceros malayan-tapir lowland-tapir"), explanation: "It belongs with the rhinos and tapirs, big plant-eaters with thick skin." },
  { id: "elephants", groupId: "mammals", section: 2, label: "Elephants & cousins", imageId: "elephant", members: ids("elephant african-forest-elephant asian-elephant rock-hyrax aardvark"), explanation: "It belongs with the elephants and their small cousins, the hyraxes and the aardvark." },
  { id: "giraffes", groupId: "mammals", section: 2, label: "Giraffes & okapi", imageId: "giraffe", members: ids("giraffe masai-giraffe northern-giraffe southern-giraffe okapi"), explanation: "It is in the giraffe family. Giraffes and okapis have long necks and long tongues." },
  { id: "pigs", groupId: "mammals", section: 2, label: "Pigs & hippos", imageId: "pig", members: ids("pig wild-boar common-warthog red-river-hog babirusa hippopotamus pygmy-hippopotamus"), explanation: "It belongs with the pigs and hippos. They have big heads, short legs and thick skin." },
  { id: "deer", groupId: "mammals", section: 2, label: "Deer family", imageId: "deer", members: ids("deer roe-deer fallow-deer muntjac-deer reindeer moose"), explanation: "It is in the deer family. Most male deer grow antlers, which fall off and grow again each year." },
  { id: "camels", groupId: "mammals", section: 2, label: "Camels & llamas", imageId: "camel", members: ids("camel bactrian-camel llama alpaca guanaco vicuna"), explanation: "It belongs with the camels and llamas. They have long necks and soft, padded feet." },
  { id: "cattle", groupId: "mammals", section: 2, label: "Cattle, sheep, goats & antelopes", imageId: "cow", members: ids("cow sheep goat american-bison african-buffalo yak blue-wildebeest thomsons-gazelle impala"), explanation: "It belongs with the cattle, sheep, goats and antelopes. They have hooves and horns that never fall off." },
  { id: "primates", groupId: "mammals", section: 3, label: "Monkeys, apes & lemurs", imageId: "chimpanzee", members: ids("monkey capuchin-monkey spider-monkey japanese-macaque baboon mandrill ring-tailed-lemur chimpanzee bonobo gorilla orangutan gibbon human"), explanation: "It belongs with the monkeys, apes and lemurs. They have hands that can grip. People are apes too." },
  { id: "pouched", groupId: "mammals", section: 3, label: "Pouched & egg-laying mammals", imageId: "kangaroo", members: ids("kangaroo eastern-grey-kangaroo wallaby koala wombat sugar-glider tasmanian-devil virginia-opossum platypus echidna"), explanation: "It belongs with the pouched and egg-laying mammals. Most live in Australia, and their babies start life very tiny, in a pouch or an egg." },
  { id: "sloths", groupId: "mammals", section: 3, label: "Sloths, anteaters & armadillos", imageId: "sloth", members: ids("sloth two-toed-sloth giant-anteater southern-tamandua nine-banded-armadillo"), explanation: "It belongs with the sloths, anteaters and armadillos of the Americas." },
  { id: "whales", groupId: "mammals", section: 4, label: "Whales", imageId: "blue-whale", members: ids("blue-whale fin-whale whale minke-whale grey-whale bowhead-whale north-atlantic-right-whale sperm-whale beluga narwhal"), explanation: "It is a whale. It lives in the sea but comes up to breathe air through its blowhole." },
  { id: "dolphins", groupId: "mammals", section: 4, label: "Dolphins & porpoises", imageId: "dolphin", members: ids("dolphin common-dolphin orca rissos-dolphin long-finned-pilot-whale amazon-river-dolphin porpoise vaquita"), explanation: "It belongs with the dolphins and porpoises, toothed whales, from small to very big, that breathe air." },
  { id: "seals", groupId: "mammals", section: 4, label: "Seals, sea lions & walrus", imageId: "seal", members: ids("seal grey-seal harp-seal leopard-seal southern-elephant-seal hawaiian-monk-seal sea-lion steller-sea-lion antarctic-fur-seal walrus"), explanation: "It belongs with the seals, sea lions and walrus. They swim with flippers and rest on land or ice." },
  { id: "sea-cows", groupId: "mammals", section: 4, label: "Sea cows", imageId: "manatee", members: ids("manatee amazonian-manatee west-african-manatee dugong"), explanation: "It is a sea cow. Manatees and dugongs swim slowly and eat water plants." },
  // Other Animals
  { id: "birds", groupId: "neighbours", label: "Birds", imageId: "robin", members: ids("bird robin owl eagle duck chicken penguin"), explanation: "It is a bird. Birds have feathers and a beak, and hatch from eggs." },
  { id: "reptiles", groupId: "neighbours", label: "Reptiles", imageId: "tortoise", members: ids("snake lizard tortoise turtle crocodile"), explanation: "It is a reptile. Reptiles have dry, scaly skin." },
  { id: "amphibians", groupId: "neighbours", label: "Amphibians", imageId: "frog", members: ids("frog toad tadpole newt salamander"), explanation: "It is an amphibian. It starts life in water and has damp skin." },
  { id: "fish", groupId: "neighbours", label: "Fish", imageId: "goldfish", members: ids("fish goldfish salmon shark seahorse"), explanation: "It is a fish. It breathes through gills and swims with fins." },
  { id: "minibeasts", groupId: "neighbours", label: "Minibeasts", imageId: "ladybird", members: ids("ant bee butterfly ladybird spider snail worm"), explanation: "It is a minibeast: a small land animal with no backbone." },
  { id: "sea-animals", groupId: "neighbours", label: "Other sea animals", imageId: "crab", members: ids("crab octopus jellyfish"), explanation: "It is a sea animal with no backbone." },
];

const byId = new Map(families.map((f) => [f.id, f]));
export const familyById = (id) => byId.get(id);
export const familiesOf = (groupId) => families.filter((f) => f.groupId === groupId);
export const familyOf = (wordId) => families.find((f) => f.members.includes(wordId));
// A picker id is a teaching group, "all", or a family.
export const inPick = (item, id) => !id || id === "all" || item.categoryId === id || !!byId.get(id)?.members.includes(item.id);

// Families a child could fairly pick for a word, so Which family? never offers one as a "wrong" choice
// (logic check, 12 Dec 2026): an orca or pilot whale is a whale too, a red panda sits by the bears, a sea
// otter looks at home with the seals, a seahorse or shark is a sea animal, a tadpole lives in water like a fish.
const CLOSE = [["whales", "dolphins"], ["raccoons", "bears"], ["fish", "sea-animals"], ["fish", "amphibians"], ["minibeasts", "sea-animals"]];
const CLOSE_ITEMS = { "sea-otter": ["seals", "sea-cows", "whales", "dolphins"] };
export const closeFamilies = (familyId, itemId) =>
  new Set([...CLOSE.flatMap(([a, b]) => (a === familyId ? [b] : b === familyId ? [a] : [])), ...(CLOSE_ITEMS[itemId] || [])]);
