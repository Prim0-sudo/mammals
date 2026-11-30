# Vocabulary plan v2 data (docs/VOCABULARY-PLAN-v2.md, owner 30 Nov 2026): named species only,
# families with at least three species, all the water mammals. Used by apply-species-v2.py.
# Renamed words keep their old id (and picture, progress, phonics and game links); only the shown
# name and its sentence change. New words take an id made from their name.

# old id -> new shown name. The picture already shows this species (checked 30 Nov 2026).
RENAMES = {
    # Mammals
    "cat": "house cat", "dog": "pet dog", "fox": "red fox", "wolf": "grey wolf", "bear": "brown bear",
    "lynx": "Eurasian lynx", "badger": "Eurasian badger", "otter": "Eurasian otter", "mouse": "wood mouse",
    "rat": "brown rat", "hamster": "golden hamster", "vole": "field vole", "beaver": "Eurasian beaver",
    "rabbit": "European rabbit", "hare": "brown hare", "hedgehog": "European hedgehog", "mole": "European mole",
    "shrew": "common shrew", "bat": "large flying fox", "zebra": "plains zebra", "rhinoceros": "white rhinoceros",
    "elephant": "African bush elephant", "giraffe": "reticulated giraffe", "hippopotamus": "common hippopotamus",
    "deer": "red deer", "camel": "dromedary camel", "monkey": "vervet monkey", "baboon": "olive baboon",
    "gorilla": "western gorilla", "orangutan": "Bornean orangutan", "gibbon": "white-handed gibbon",
    "kangaroo": "red kangaroo", "wallaby": "red-necked wallaby", "wombat": "common wombat",
    "sloth": "three-toed sloth", "echidna": "short-beaked echidna", "whale": "humpback whale",
    "dolphin": "bottlenose dolphin", "porpoise": "harbour porpoise", "seal": "harbour seal",
    "sea-lion": "California sea lion", "manatee": "West Indian manatee",
    # Other Animals
    "bird": "house sparrow", "owl": "barn owl", "eagle": "golden eagle", "duck": "mallard",
    "penguin": "king penguin", "snake": "grass snake", "lizard": "common lizard",
    "tortoise": "Hermann's tortoise", "turtle": "green sea turtle", "crocodile": "Nile crocodile",
    "frog": "common frog", "toad": "common toad", "newt": "smooth newt", "salamander": "fire salamander",
    "fish": "roach", "salmon": "Atlantic salmon", "shark": "blacktip reef shark", "seahorse": "spiny seahorse",
    "ant": "red wood ant", "bee": "honey bee", "butterfly": "red admiral", "ladybird": "seven-spot ladybird",
    "spider": "garden spider", "snail": "garden snail", "worm": "common earthworm", "crab": "shore crab",
    "octopus": "common octopus", "jellyfish": "moon jellyfish",
}
# Renamed only once its new picture is installed (today's picture shows a red squirrel).
RENAME_WITH_PICTURE = {"squirrel": "grey squirrel"}

# id, shown name, definition, sentence
NEW = [
    # Cat family
    ("puma", "puma", "A big wild cat of the Americas with a plain tawny coat.", "The puma has a long tail."),
    ("scottish-wildcat", "Scottish wildcat", "A rare wild cat of Scotland with a thick, ringed tail.", "The Scottish wildcat hides in the hills."),
    # Dog family
    ("african-wild-dog", "African wild dog", "A wild dog of Africa with a patchy coat and big round ears.", "The African wild dog lives in a pack."),
    ("coyote", "coyote", "A wild dog of North America, smaller than a wolf.", "The coyote howls at night."),
    # Bear family
    ("american-black-bear", "American black bear", "A bear of North American forests, often with black fur.", "The American black bear climbs a tree."),
    # Weasel family
    ("honey-badger", "honey badger", "A tough African mammal with a white back that digs for food.", "The honey badger digs in the ground."),
    ("common-weasel", "common weasel", "A very small, slim hunter with a short brown tail.", "The common weasel is small and fast."),
    ("european-polecat", "European polecat", "A dark, long-bodied mammal with a masked face; ferrets come from polecats.", "The European polecat has a masked face."),
    ("wolverine", "wolverine", "A strong, stocky mammal of the cold north, in the weasel family.", "The wolverine walks in the snow."),
    # Raccoons, skunks and red pandas
    ("common-raccoon", "common raccoon", "A mammal with a black mask and a ringed tail that uses its paws like hands.", "The common raccoon has a striped tail."),
    ("striped-skunk", "striped skunk", "A black and white mammal that can spray a very strong smell.", "The striped skunk has white stripes."),
    ("red-panda", "red panda", "A small red-furred mammal of mountain forests that eats bamboo.", "The red panda sleeps in a tree."),
    # Meerkats, mongooses and hyenas
    ("banded-mongoose", "banded mongoose", "A small, quick mammal of Africa with dark bands on its back.", "The banded mongoose lives in a big group."),
    ("spotted-hyena", "spotted hyena", "An African mammal with a spotted coat, strong jaws and a loud call.", "The spotted hyena has spots."),
    # Rodents
    ("house-mouse", "house mouse", "A small grey-brown mouse that often lives near people.", "The house mouse finds a crumb."),
    ("black-rat", "black rat", "A slim, dark rat with big ears and a very long tail.", "The black rat can climb well."),
    ("eastern-chipmunk", "eastern chipmunk", "A small striped squirrel that carries food in its cheeks.", "The eastern chipmunk fills its cheeks."),
    ("bank-vole", "bank vole", "A small vole with a chestnut-red back that lives in woods and hedges.", "The bank vole runs under the hedge."),
    ("water-vole", "water vole", "A round-faced vole that lives in burrows by rivers and swims well.", "The water vole swims in the river."),
    ("mongolian-gerbil", "Mongolian gerbil", "A small sandy rodent with long back feet, often kept as a pet.", "The Mongolian gerbil digs in the sand."),
    ("chinchilla", "chinchilla", "A rodent with very soft, thick grey fur and big round ears.", "The chinchilla has soft fur."),
    ("capybara", "capybara", "The biggest rodent in the world; it lives by rivers in South America.", "The capybara sits by the river."),
    ("crested-porcupine", "crested porcupine", "A rodent covered in long black and white quills.", "The crested porcupine has long quills."),
    # Rabbits and hares
    ("mountain-hare", "mountain hare", "A hare of cold hills whose coat turns white in winter.", "The mountain hare is white in winter."),
    ("snowshoe-hare", "snowshoe hare", "A hare with very big furry back feet for walking on snow.", "The snowshoe hare has big feet."),
    # Hedgehogs, moles and shrews
    ("african-pygmy-hedgehog", "African pygmy hedgehog", "A small pale hedgehog, often kept as a pet.", "The African pygmy hedgehog has pale spines."),
    ("water-shrew", "water shrew", "A small black and white shrew that dives for food in streams.", "The water shrew dives in the stream."),
    # Bats
    ("common-pipistrelle", "common pipistrelle", "A tiny bat, one of the most common bats in Britain.", "The common pipistrelle flies at dusk."),
    ("brown-long-eared-bat", "brown long-eared bat", "A bat with enormous ears that listens for moths.", "The brown long-eared bat has big ears."),
    ("common-vampire-bat", "common vampire bat", "A small bat of Central and South America that can walk and hop on the ground.", "The common vampire bat can hop."),
    # Horse family
    ("grevys-zebra", "Grevy's zebra", "The biggest zebra, with thin stripes and big round ears.", "The Grevy's zebra has thin stripes."),
    # Rhinos and tapirs
    ("black-rhinoceros", "black rhinoceros", "A rhinoceros with a pointed upper lip for picking leaves.", "The black rhinoceros eats leaves."),
    ("indian-rhinoceros", "Indian rhinoceros", "A rhinoceros with one horn and thick folded skin.", "The Indian rhinoceros has one horn."),
    ("malayan-tapir", "Malayan tapir", "A black and white mammal with a short, bendy nose.", "The Malayan tapir has a bendy nose."),
    # Elephants
    ("african-forest-elephant", "African forest elephant", "A smaller elephant of African rainforests with straight tusks.", "The African forest elephant lives in the forest."),
    ("asian-elephant", "Asian elephant", "An elephant of Asia with smaller ears than African elephants.", "The Asian elephant has small ears."),
    # Giraffes and okapi
    ("masai-giraffe", "Masai giraffe", "A giraffe of East Africa with jagged, leaf-shaped patches.", "The Masai giraffe is very tall."),
    ("okapi", "okapi", "A forest cousin of the giraffe with stripes on its legs.", "The okapi has striped legs."),
    # Hippos
    ("pygmy-hippopotamus", "pygmy hippopotamus", "A small hippopotamus that lives in African forests.", "The pygmy hippopotamus is small."),
    # Pig family
    ("wild-boar", "wild boar", "A wild pig with a bristly coat and small tusks.", "The wild boar digs with its snout."),
    ("common-warthog", "common warthog", "An African wild pig with curved tusks and bumps on its face.", "The common warthog has big tusks."),
    # Deer family
    ("roe-deer", "roe deer", "A small deer with short antlers, common in British woods.", "The roe deer hides in the wood."),
    ("fallow-deer", "fallow deer", "A deer with a spotted coat and wide, flat antlers.", "The fallow deer has spots."),
    ("muntjac-deer", "muntjac deer", "A very small deer with tiny antlers that barks like a dog.", "The muntjac deer is very small."),
    # Camels and llamas
    ("bactrian-camel", "Bactrian camel", "A camel with two humps and a shaggy winter coat.", "The Bactrian camel has two humps."),
    ("alpaca", "alpaca", "A fluffy farm animal from South America, smaller than a llama.", "The alpaca has fluffy wool."),
    # Cattle, sheep, goats and antelopes
    ("american-bison", "American bison", "A huge wild cattle of North America with a big shoulder hump.", "The American bison has a big hump."),
    ("african-buffalo", "African buffalo", "A big wild cattle of Africa with thick curved horns.", "The African buffalo has big horns."),
    ("yak", "yak", "A cattle of high mountains with long shaggy hair.", "The yak has long hair."),
    ("blue-wildebeest", "blue wildebeest", "An African antelope that travels in huge herds.", "The blue wildebeest runs in a herd."),
    ("thomsons-gazelle", "Thomson's gazelle", "A small, fast antelope with a black stripe on its side.", "The Thomson's gazelle runs fast."),
    ("impala", "impala", "An African antelope that can make very long leaps.", "The impala can leap high."),
    # Monkeys, apes and lemurs
    ("capuchin-monkey", "capuchin monkey", "A clever small monkey with a cream face and a long tail.", "The capuchin monkey sits in a tree."),
    ("spider-monkey", "spider monkey", "A monkey with very long arms and a tail that can grip.", "The spider monkey hangs by its tail."),
    ("japanese-macaque", "Japanese macaque", "A monkey with a red face that lives where it snows.", "The Japanese macaque has a red face."),
    ("mandrill", "mandrill", "A big monkey with a red and blue face.", "The mandrill has a red nose."),
    ("ring-tailed-lemur", "ring-tailed lemur", "A primate from Madagascar with a long black and white ringed tail.", "The ring-tailed lemur holds up its tail."),
    ("bonobo", "bonobo", "An ape, a close cousin of the chimpanzee, with a dark face.", "The bonobo lives in the rainforest."),
    # Pouched mammals
    ("eastern-grey-kangaroo", "eastern grey kangaroo", "A big grey-brown kangaroo of eastern Australia.", "The eastern grey kangaroo can hop far."),
    ("tasmanian-devil", "Tasmanian devil", "A black pouched mammal of Tasmania with a loud screech.", "The Tasmanian devil has a white stripe."),
    ("virginia-opossum", "Virginia opossum", "A pouched mammal of North America with a long bare tail.", "The Virginia opossum has a pink nose."),
    # Sloths, anteaters and armadillos
    ("two-toed-sloth", "two-toed sloth", "A slow mammal that hangs in trees, with two claws on each front foot.", "The two-toed sloth hangs in the tree."),
    ("giant-anteater", "giant anteater", "A mammal with a very long snout and tongue for eating ants.", "The giant anteater has a long snout."),
    ("nine-banded-armadillo", "nine-banded armadillo", "A mammal covered in a hard, banded shell.", "The nine-banded armadillo has a hard shell."),
    # Whales
    ("fin-whale", "fin whale", "The second biggest animal on Earth, long, slim and fast.", "The fin whale swims fast."),
    ("minke-whale", "minke whale", "A small whale with white bands on its flippers.", "The minke whale comes up to breathe."),
    ("grey-whale", "grey whale", "A whale with a mottled grey back covered in barnacles.", "The grey whale has barnacles."),
    ("bowhead-whale", "bowhead whale", "A whale of icy Arctic seas with a huge bow-shaped head.", "The bowhead whale lives in icy seas."),
    ("north-atlantic-right-whale", "North Atlantic right whale", "A big black whale with rough pale patches on its head.", "The North Atlantic right whale is very rare."),
    ("sperm-whale", "sperm whale", "A whale with a huge square head that dives very deep.", "The sperm whale dives very deep."),
    ("beluga", "beluga", "A white whale of the Arctic with a round forehead.", "The beluga is white."),
    # Dolphins and porpoises
    ("common-dolphin", "common dolphin", "A fast dolphin with a yellow and grey pattern on its side.", "The common dolphin swims fast."),
    ("rissos-dolphin", "Risso's dolphin", "A grey dolphin with a round head and white scratch marks.", "The Risso's dolphin has a round head."),
    ("long-finned-pilot-whale", "long-finned pilot whale", "A big black dolphin with a round head that lives in family groups.", "The long-finned pilot whale lives in a group."),
    ("amazon-river-dolphin", "Amazon river dolphin", "A pink dolphin that lives in rivers in South America.", "The Amazon river dolphin is pink."),
    ("vaquita", "vaquita", "The smallest porpoise, and one of the rarest animals in the world.", "The vaquita is very rare."),
    # Seals, sea lions and walrus
    ("grey-seal", "grey seal", "A big seal with a long nose, common around Britain.", "The grey seal rests on the rocks."),
    ("harp-seal", "harp seal", "A seal of icy seas with a dark mark on its back.", "The harp seal lies on the ice."),
    ("leopard-seal", "leopard seal", "A big spotted seal of the Antarctic that hunts penguins.", "The leopard seal has spots."),
    ("southern-elephant-seal", "southern elephant seal", "The biggest seal; the male has a nose like a short trunk.", "The southern elephant seal is very big."),
    ("hawaiian-monk-seal", "Hawaiian monk seal", "A rare seal that rests on warm sandy beaches.", "The Hawaiian monk seal rests on the sand."),
    ("steller-sea-lion", "Steller sea lion", "The biggest sea lion, with a thick neck.", "The Steller sea lion sits on a rock."),
    ("antarctic-fur-seal", "Antarctic fur seal", "A seal with thick fur and small ear flaps.", "The Antarctic fur seal has thick fur."),
    # Sea cows
    ("amazonian-manatee", "Amazonian manatee", "A manatee that lives only in rivers, with a pale patch on its chest.", "The Amazonian manatee eats river plants."),
    ("west-african-manatee", "West African manatee", "A manatee of West African rivers and coasts.", "The West African manatee swims slowly."),
    ("ring-tailed-coati", "ring-tailed coati", "A cousin of the raccoon with a long snout and a long ringed tail.", "The ring-tailed coati holds its tail up."),
    ("kinkajou", "kinkajou", "A rainforest cousin of the raccoon that hangs on by its tail.", "The kinkajou climbs at night."),
    ("dwarf-mongoose", "dwarf mongoose", "The smallest mongoose in Africa, with a short brown coat.", "The dwarf mongoose is very small."),
    ("striped-hyena", "striped hyena", "A hyena with stripes and a long mane down its back.", "The striped hyena has a mane."),
    ("aardwolf", "aardwolf", "A small striped cousin of the hyena that eats termites.", "The aardwolf eats termites."),
    ("rock-hyrax", "rock hyrax", "A small furry mammal that lives on rocks; it is a cousin of the elephant.", "The rock hyrax sits in the sun."),
    ("aardvark", "aardvark", "An African mammal with a long snout and long ears that digs for termites.", "The aardvark digs for termites."),
    ("northern-giraffe", "northern giraffe", "A giraffe of North and Central Africa with neat, pale-edged patches.", "The northern giraffe eats from tall trees."),
    ("southern-giraffe", "southern giraffe", "A giraffe of southern Africa with round, star-edged patches.", "The southern giraffe has a long neck."),
    ("red-river-hog", "red river hog", "A bright orange wild pig of African forests with white ear tufts.", "The red river hog has tufts on its ears."),
    ("babirusa", "babirusa", "A wild pig of Indonesia whose top tusks grow up through its snout.", "The babirusa has curly tusks."),
    ("sun-bear", "sun bear", "The smallest bear, from Asian rainforests, with a golden patch on its chest.", "The sun bear climbs trees."),
    ("sloth-bear", "sloth bear", "A shaggy black bear of India that sucks up termites with its long lips.", "The sloth bear has shaggy fur."),
    ("american-pika", "American pika", "A small round cousin of the rabbit with short round ears that lives on mountains.", "The American pika gathers grass."),
    ("daubentons-bat", "Daubenton's bat", "A small bat that flies low over water to catch insects.", "Daubenton's bat flies over the pond."),
    ("greater-horseshoe-bat", "greater horseshoe bat", "A bat with a horseshoe-shaped nose that wraps its wings round itself.", "The greater horseshoe bat hangs upside down."),
    ("sumatran-rhinoceros", "Sumatran rhinoceros", "The smallest rhinoceros, with two horns and hairy reddish skin.", "The Sumatran rhinoceros is hairy."),
    ("lowland-tapir", "lowland tapir", "A brown tapir of South America with a short trunk-like nose and a little mane.", "The lowland tapir swims in the river."),
    ("guanaco", "guanaco", "A wild cousin of the llama from South America with a brown and white coat.", "The guanaco lives on the mountains."),
    ("vicuna", "vicuna", "A small, slender wild cousin of the llama with very soft fur.", "The vicuna has soft fur."),
    ("southern-tamandua", "southern tamandua", "A small anteater that climbs trees, with a black vest pattern.", "The southern tamandua climbs a tree."),
]

# section, id, label, picture id, members, explanation (Meet the Mammals and Which family?)
SECTIONS = ["Cats, dogs & cousins", "Small mammals", "Hooves & trunks", "Monkeys, pouches & more", "Water mammals"]
FAMILIES = [
    (0, "cats", "Cat family", "tiger", "cat lion tiger cheetah leopard snow-leopard jaguar lynx puma scottish-wildcat",
     "It is in the cat family. Cats have soft paws, sharp claws and whiskers."),
    (0, "dogs", "Dog family", "fox", "dog fox arctic-fox fennec-fox wolf dingo african-wild-dog coyote",
     "It is in the dog family, with dogs, foxes and wolves. They have long noses and a strong sense of smell."),
    (0, "bears", "Bear family", "polar-bear", "bear polar-bear giant-panda american-black-bear sun-bear sloth-bear",
     "It is in the bear family. Bears are big, with thick fur, strong paws and short tails."),
    (0, "weasels", "Weasel family", "badger", "badger honey-badger otter sea-otter stoat common-weasel pine-marten ferret european-polecat wolverine",
     "It is in the weasel family. They have long bodies, short legs and thick fur."),
    (0, "raccoons", "Raccoons, skunks & red pandas", "red-panda", "common-raccoon ring-tailed-coati kinkajou striped-skunk red-panda",
     "It is a cousin of the weasels, with a bushy tail and bold markings."),
    (0, "mongooses", "Meerkats, mongooses & hyenas", "meerkat", "meerkat banded-mongoose dwarf-mongoose spotted-hyena striped-hyena aardwolf",
     "It belongs with the meerkats, mongooses and hyenas, hunters of warm, open lands."),
    (1, "rodents", "Rodents", "red-squirrel", "mouse house-mouse harvest-mouse rat black-rat hamster guinea-pig mongolian-gerbil chinchilla squirrel red-squirrel eastern-chipmunk vole bank-vole water-vole beaver capybara crested-porcupine",
     "It is a rodent. Its front teeth keep growing all its life, so it gnaws to keep them short."),
    (1, "rabbits", "Rabbits, hares & pikas", "rabbit", "rabbit hare mountain-hare snowshoe-hare american-pika",
     "It belongs with the rabbits and hares. They have long ears and strong back legs."),
    (1, "insect-eaters", "Hedgehogs, moles & shrews", "hedgehog", "hedgehog african-pygmy-hedgehog mole shrew water-shrew",
     "It belongs with the hedgehogs, moles and shrews. They have pointed noses and eat insects and worms."),
    (1, "bats", "Bats", "bat", "bat common-pipistrelle brown-long-eared-bat daubentons-bat greater-horseshoe-bat common-vampire-bat",
     "It is a bat. Bats are the only mammals that can really fly."),
    (2, "horses", "Horse family", "zebra", "horse pony donkey zebra grevys-zebra",
     "It is in the horse family. Horses, donkeys and zebras walk on one hoof on each foot."),
    (2, "rhinos", "Rhinos & tapirs", "rhinoceros", "rhinoceros black-rhinoceros indian-rhinoceros sumatran-rhinoceros malayan-tapir lowland-tapir",
     "It belongs with the rhinos and tapirs, big plant-eaters with thick skin."),
    (2, "elephants", "Elephants & cousins", "elephant", "elephant african-forest-elephant asian-elephant rock-hyrax aardvark",
     "It belongs with the elephants and their small cousins, the hyraxes and the aardvark."),
    (2, "giraffes", "Giraffes & okapi", "giraffe", "giraffe masai-giraffe northern-giraffe southern-giraffe okapi",
     "It is in the giraffe family. Giraffes and okapis have long necks and long tongues."),
    (2, "pigs", "Pigs & hippos", "pig", "pig wild-boar common-warthog red-river-hog babirusa hippopotamus pygmy-hippopotamus",
     "It belongs with the pigs and hippos. They have big heads, short legs and thick skin."),
    (2, "deer", "Deer family", "deer", "deer roe-deer fallow-deer muntjac-deer reindeer moose",
     "It is in the deer family. Most male deer grow antlers, which fall off and grow again each year."),
    (2, "camels", "Camels & llamas", "camel", "camel bactrian-camel llama alpaca guanaco vicuna",
     "It belongs with the camels and llamas. They have long necks and soft, padded feet."),
    (2, "cattle", "Cattle, sheep, goats & antelopes", "cow", "cow sheep goat american-bison african-buffalo yak blue-wildebeest thomsons-gazelle impala",
     "It belongs with the cattle, sheep, goats and antelopes. They have hooves and horns that never fall off."),
    (3, "primates", "Monkeys, apes & lemurs", "chimpanzee", "monkey capuchin-monkey spider-monkey japanese-macaque baboon mandrill ring-tailed-lemur chimpanzee bonobo gorilla orangutan gibbon human",
     "It belongs with the monkeys, apes and lemurs. They have hands that can grip. People are apes too."),
    (3, "pouched", "Pouched & egg-laying mammals", "kangaroo", "kangaroo eastern-grey-kangaroo wallaby koala wombat sugar-glider tasmanian-devil virginia-opossum platypus echidna",
     "It belongs with the pouched and egg-laying mammals. Most live in Australia, and their babies are born very tiny."),
    (3, "sloths", "Sloths, anteaters & armadillos", "sloth", "sloth two-toed-sloth giant-anteater southern-tamandua nine-banded-armadillo",
     "It belongs with the sloths, anteaters and armadillos of the Americas."),
    (4, "whales", "Whales", "blue-whale", "blue-whale fin-whale whale minke-whale grey-whale bowhead-whale north-atlantic-right-whale sperm-whale beluga narwhal",
     "It is a whale. It lives in the sea but comes up to breathe air through its blowhole."),
    (4, "dolphins", "Dolphins & porpoises", "dolphin", "dolphin common-dolphin orca rissos-dolphin long-finned-pilot-whale amazon-river-dolphin porpoise vaquita",
     "It belongs with the dolphins and porpoises, small toothed whales that breathe air."),
    (4, "seals", "Seals, sea lions & walrus", "seal", "seal grey-seal harp-seal leopard-seal southern-elephant-seal hawaiian-monk-seal sea-lion steller-sea-lion antarctic-fur-seal walrus",
     "It belongs with the seals, sea lions and walrus. They swim with flippers and rest on land or ice."),
    (4, "sea-cows", "Sea cows", "manatee", "manatee amazonian-manatee west-african-manatee dugong",
     "It is a sea cow. Manatees and dugongs swim slowly and eat water plants."),
]
