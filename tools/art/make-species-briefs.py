# Builds the Codex briefs for the named-species pictures of vocabulary plan v2 (owner, 30 Nov 2026:
# never a generic name, at least three species per kind, all the water mammals). Same studio-photo
# prompt shape as make-new-word-briefs.py. Output: docs/word-art-redo/2026-11-30-species/BRIEF-batch-<n>.md
import os

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT = os.path.join(ROOT, 'docs', 'word-art-redo', '2026-11-30-species')

OPEN = ("Scientific educational word picture for Mammal Discovery Club, ages 4–7. One isolated subject in a 1024 × 1024 "
        "square with real transparent alpha. Center the complete intended subject, roughly 85% of the square along its "
        "longest dimension, with clear margin and a silhouette legible at 120 px. True species anatomy, faithful natural "
        "colors, realistic fur and skin texture, no ink outlines, anthropomorphism, text, watermark, background or ground shadow.")
STYLE = ("Lifelike studio photograph cutout of the real animal, natural fur sheen and microtexture, soft directional studio "
         "light, neutral colour balance, subtle optical depth of field on whiskers and fur tips.")
WATER = " No water, no splash: the whole animal floats on the transparent background as if swimming."

B = {}
def add(batch, id_, text):
    assert all(id_ not in v for v in B.values()), id_
    B.setdefault(batch, {})[id_] = text

# 1: cat, dog, bear and weasel families, raccoons and cousins
add(1, "puma", "A puma (cougar), whole animal, standing side-on, plain tawny-brown coat with no spots, small rounded head, long thick black-tipped tail. It must look clearly different from the lion: no mane, small head, long tail.")
add(1, "scottish-wildcat", "A Scottish wildcat, whole animal, standing side-on on a little patch of heather, thick grey-brown striped coat and a very bushy tail with thick black rings and a blunt black tip. It must look clearly different from the tabby house cat: stockier, thicker fur, blunt ringed tail.")
add(1, "african-wild-dog", "An African wild dog (painted wolf), whole animal, standing side-on, patchy coat of black, tan and white blotches, big round ears, white tail tip.")
add(1, "coyote", "A coyote, whole animal, standing side-on, grey-tan coat, narrow pointed muzzle, large pointed ears, bushy tail held low. It must look clearly different from the grey wolf: smaller, slimmer, narrower face, browner.")
add(1, "american-black-bear", "An American black bear, whole animal, standing side-on on all four paws, glossy black fur, brown muzzle, no shoulder hump. It must look clearly different from the brown bear: black coat, straight back, pale brown nose.")
add(1, "honey-badger", "A honey badger, whole animal, walking side-on, black body with a broad silvery-white back from head to tail, short legs, long claws.")
add(1, "common-weasel", "A common weasel, whole animal, standing side-on, small and slender, ginger-brown back and white throat and belly, short tail with no black tip. It must look clearly different from the stoat: smaller, short brown tail, no black tip.")
add(1, "european-polecat", "A European polecat, whole animal, standing side-on, dark brown body with paler cream underfur showing through, white and dark bandit face mask, bushy dark tail.")
add(1, "wolverine", "A wolverine, whole animal, standing side-on on a small patch of snow, stocky and bear-like, dark brown fur with a pale tan band along each side, bushy tail, big clawed paws. Keep the snow small.")
add(1, "common-raccoon", "A common raccoon, whole animal, standing side-on, grey fur, black bandit mask across its eyes, bushy tail with black rings, small hand-like front paws.")
add(1, "striped-skunk", "A striped skunk, whole animal, walking side-on, black fur with two bold white stripes from head down its back and a big fluffy black and white tail. Calm, tail relaxed.")
add(1, "red-panda", "A red panda, whole animal, standing on a short branch, rusty red fur, white face markings, dark legs and a long bushy tail ringed in red and cream.")

# 2: mongooses and hyenas, rodents (the grey squirrel replaces today's second red squirrel picture)
add(2, "banded-mongoose", "A banded mongoose, whole animal, standing side-on, grey-brown coat with dark bands across its back, small pointed face, long thin tail. It must look clearly different from the meerkat: on all fours, dark back bands, no eye patches.")
add(2, "spotted-hyena", "A spotted hyena, whole animal, standing side-on, sandy coat with dark spots, big rounded ears, sloping back with tall shoulders and lower hips, mouth closed, calm.")
add(2, "house-mouse", "A house mouse, whole animal, side-on, small and plain grey-brown, small ears, beady eyes and a long, almost bare tail. It must look clearly different from the wood mouse: greyer, smaller eyes and ears, no gold tint.")
add(2, "black-rat", "A black rat, whole animal, side-on, slim body, dark grey-black fur, large thin ears and a tail longer than its body. It must look clearly different from the brown rat: darker, slimmer, bigger ears, longer tail.")
add(2, "squirrel", "A grey squirrel, whole animal, sitting upright on a short branch, holding an acorn, silvery-grey coat with a little brown on its back, white belly, big bushy grey tail curved up behind. It must look clearly different from the red squirrel: grey, no ear tufts.")
add(2, "eastern-chipmunk", "An eastern chipmunk, whole animal, sitting side-on on a small flat stone, reddish-brown coat with bold black and white stripes along its back and face, cheeks a little full.")
add(2, "bank-vole", "A bank vole, whole animal, side-on, rich chestnut-red back, grey sides, small round ears showing, tail about half its body length. It must look clearly different from the field vole: redder coat, ears showing, longer tail.")
add(2, "water-vole", "A water vole, whole animal, sitting on a small patch of muddy riverbank, holding a grass stem to its mouth, glossy dark brown fur, round blunt face, small ears hidden in fur, furry tail. It must look clearly different from the brown rat: round face, short ears, furry tail.")
add(2, "mongolian-gerbil", "A Mongolian gerbil, whole animal, sitting up side-on, sandy-gold fur, pale belly, long back feet and a long furry tail with a little tuft at the end.")
add(2, "chinchilla", "A chinchilla, whole animal, sitting side-on, very thick soft blue-grey fur, big round ears, long whiskers and a bushy tail.")
add(2, "capybara", "A capybara, whole animal, standing side-on, large barrel-shaped body, coarse reddish-brown fur, blunt square face, small ears, no tail.")
add(2, "crested-porcupine", "A crested porcupine, whole animal, walking side-on, long black and white banded quills raised along its back, a crest of long bristles on its head, short dark legs. Calm, not threatening.")

# 3: hares, insect-eaters, bats, horse cousins, rhinos and tapir
add(3, "mountain-hare", "A mountain hare in its white winter coat, whole animal, sitting side-on on a small patch of snow, ears with black tips. It must look clearly different from the brown hare: white coat, shorter ears.")
add(3, "snowshoe-hare", "A snowshoe hare in its brown summer coat, whole animal, sitting side-on, brown fur with white feet, very large furry back feet, ears shorter than a brown hare's.")
add(3, "african-pygmy-hedgehog", "An African pygmy hedgehog, whole animal, walking side-on, small, white and cream spines, white furry face and belly, dark eyes. It must look clearly different from the European hedgehog: pale spines, white face.")
add(3, "water-shrew", "A water shrew, whole animal, side-on on a wet pebble, black back, silvery-white belly, long pointed nose and a fringe of stiff hairs on its feet and tail.")
add(3, "common-pipistrelle", "A common pipistrelle bat, whole animal, flying, seen from below with its wings spread, tiny, dark brown furry body, small dark face and ears, thin dark wing skin. Shown large.")
add(3, "brown-long-eared-bat", "A brown long-eared bat, whole animal, flying, seen from the front, wings spread, pale brown fur and enormous long ears almost as long as its body.")
add(3, "common-vampire-bat", "A common vampire bat, whole animal, standing on all fours on a short branch, wings folded as arms, grey-brown fur, short pig-like nose, pointed ears. Mouth closed, calm, not scary, no blood.")
add(3, "grevys-zebra", "A Grévy's zebra, whole animal, standing side-on, many thin close-set black stripes, white belly with no stripes, big round ears. It must look clearly different from the plains zebra: thinner, closer stripes, white belly, round ears.")
add(3, "black-rhinoceros", "A black rhinoceros, whole animal, standing side-on, grey skin, two horns, pointed hooked upper lip for browsing leaves. It must look clearly different from the white rhinoceros: pointed upper lip, smaller head held higher.")
add(3, "indian-rhinoceros", "An Indian (greater one-horned) rhinoceros, whole animal, standing side-on, one horn, thick grey skin in deep folds that look like plates of armour, with small bumps.")
add(3, "malayan-tapir", "A Malayan tapir, whole animal, standing side-on, black front half and legs with a white middle like a saddle blanket, short trunk-like nose.")
add(3, "african-forest-elephant", "An African forest elephant, whole animal, standing side-on, smaller and darker than a bush elephant, rounder ears, straight thin downward-pointing tusks. It must look clearly different from the African bush elephant and the Asian elephant.")

# 4: elephants, giraffes, hippos, pigs, deer, camels, bison
add(4, "asian-elephant", "An Asian elephant, whole animal, standing side-on, small rounded ears, two domed bumps on top of its head, arched back, short or no tusks. It must look clearly different from the African elephants: small ears, domed head.")
add(4, "masai-giraffe", "A Masai giraffe, whole animal, standing side-on, jagged leaf-shaped dark brown patches with ragged edges on a cream coat. It must look clearly different from the reticulated giraffe: jagged star-like patches.")
add(4, "okapi", "An okapi, whole animal, standing side-on, dark chocolate-brown body, white and black stripes on its back legs and bottom, giraffe-like head with big ears.")
add(4, "pygmy-hippopotamus", "A pygmy hippopotamus, whole animal, standing side-on, small and rounded, shiny dark slate-grey skin, small head, legs a little longer than a common hippo's.")
add(4, "wild-boar", "A wild boar, whole animal, standing side-on, coarse bristly dark grey-brown coat, long snout, small tusks, upright ears. It must look clearly different from the pink farm pig: hairy, dark, long snout.")
add(4, "common-warthog", "A common warthog, whole animal, standing side-on, grey skin with sparse hair, a long mane down its back, two big curved tusks and bumps on its face, thin tail held up straight.")
add(4, "roe-deer", "A male roe deer, whole animal, standing side-on, small and dainty, red-brown coat, short upright antlers with three points each, black nose, white chin, no visible tail. It must look clearly different from the red deer: small, short antlers.")
add(4, "fallow-deer", "A male fallow deer, whole animal, standing side-on, chestnut coat with white spots, wide flat shovel-shaped antlers, black and white tail.")
add(4, "muntjac-deer", "A male Reeves's muntjac, whole animal, standing side-on, small and hunched, ginger-brown coat, tiny backward-pointing antlers on furry stalks, dark V-shaped lines on its face.")
add(4, "bactrian-camel", "A Bactrian camel, whole animal, standing side-on, two humps, thick shaggy brown winter wool. It must look clearly different from the dromedary: two humps, shaggy coat.")
add(4, "alpaca", "An alpaca, whole animal, standing side-on, smaller than a llama, very fluffy cream wool, short straight ears, rounded fluffy face. It must look clearly different from the llama: smaller, fluffier, short straight ears.")
add(4, "american-bison", "An American bison, whole animal, standing side-on, huge shoulder hump, shaggy dark brown fur on its head and front, short curved horns, beard.")

# 5: cattle relatives and antelopes, monkeys, lemur, bonobo
add(5, "african-buffalo", "An African buffalo, whole animal, standing side-on, dark grey-black, heavy body, thick curved horns joined across its forehead in a helmet-like boss. Calm.")
add(5, "yak", "A yak, whole animal, standing side-on, long shaggy dark brown hair hanging almost to the ground, curved horns, hump at the shoulders.")
add(5, "blue-wildebeest", "A blue wildebeest, whole animal, standing side-on, slate-grey coat with dark stripes on the neck, black mane and beard, curved cow-like horns.")
add(5, "thomsons-gazelle", "A Thomson's gazelle, whole animal, standing side-on, small and slender, sandy brown back, bold black stripe along its side, white belly, ridged horns.")
add(5, "impala", "A male impala, whole animal, standing side-on, red-brown back, paler sides, white belly, long lyre-shaped ridged horns, black marks on its rump and tail.")
add(5, "capuchin-monkey", "A white-faced capuchin monkey, whole animal, sitting on a short branch, black body, cream-white face, shoulders and chest, long tail curled round the branch.")
add(5, "spider-monkey", "A black-handed spider monkey, whole animal, hanging below a short branch by its tail and one arm, very long thin arms and legs, golden-brown body.")
add(5, "japanese-macaque", "A Japanese macaque (snow monkey), whole animal, sitting side-on, thick grey-brown fur, bright pink-red face, very short tail, a few snowflakes on its fur.")
add(5, "mandrill", "A male mandrill, whole animal, standing on all fours side-on, olive-brown fur, long face with a red stripe down the nose and blue ridged cheeks, golden beard. Calm, mouth closed.")
add(5, "ring-tailed-lemur", "A ring-tailed lemur, whole animal, sitting side-on, grey back, white face with dark eye patches, orange eyes, very long tail with black and white rings held up.")
add(5, "bonobo", "A bonobo, whole animal, sitting, slimmer than a chimpanzee, black hair parted in the middle of its head, dark face, pink lips, long legs. It must look clearly different from the chimpanzee: dark face, parted hair, slimmer.")

# 6: pouched mammals, sloth and cousins, great whales
add(6, "eastern-grey-kangaroo", "An eastern grey kangaroo, whole animal, standing upright on its big back feet, soft grey-brown fur, pale belly, long thick tail on the ground. It must look clearly different from the red kangaroo: grey-brown, no white face stripes.")
add(6, "tasmanian-devil", "A Tasmanian devil, whole animal, standing side-on, black fur with a white band across its chest, pink ears, stocky body. Mouth closed, calm.")
add(6, "virginia-opossum", "A Virginia opossum, whole animal, standing side-on, grey fur, white pointed face, pink nose, black ears, long bare pink tail.")
add(6, "two-toed-sloth", "A Linnaeus's two-toed sloth, whole animal, hanging below a short branch, shaggy pale brown fur, pale face with a pink-brown nose, two long hooked claws on each front foot. It must look clearly different from the three-toed sloth: no dark eye mask, two front claws.")
add(6, "giant-anteater", "A giant anteater, whole animal, walking side-on, very long thin snout, shaggy grey-brown fur, black and white stripe at its shoulder, huge bushy tail.")
add(6, "nine-banded-armadillo", "A nine-banded armadillo, whole animal, walking side-on, grey-brown armour shell with bands across its middle, long pointed snout, long scaly tail.")
add(6, "fin-whale", "A fin whale, whole animal, swimming side-on, long slender dark grey body, pale belly, small curved back fin far back, pointed head." + WATER)
add(6, "minke-whale", "A minke whale, whole animal, swimming side-on, small sleek whale, dark grey back, white belly, pointed head, white band on each flipper." + WATER)
add(6, "grey-whale", "A grey whale, whole animal, swimming side-on, mottled grey body covered in pale patches and barnacles, no back fin, a row of small bumps along its back." + WATER)
add(6, "bowhead-whale", "A bowhead whale, whole animal, swimming side-on, huge black body, enormous bow-shaped head with a white chin, no back fin." + WATER)
add(6, "north-atlantic-right-whale", "A North Atlantic right whale, whole animal, swimming side-on, broad black body, no back fin, pale rough patches on its head, wide paddle flippers." + WATER)
add(6, "sperm-whale", "A sperm whale, whole animal, swimming side-on, wrinkled dark grey body, huge square block-shaped head, narrow lower jaw, small bumpy hump." + WATER)

# 7: beluga, dolphins and porpoise, seals
add(7, "beluga", "A beluga whale, whole animal, swimming side-on, all white, rounded bulging forehead, no back fin, short beak." + WATER)
add(7, "common-dolphin", "A short-beaked common dolphin, whole animal, swimming side-on, dark back, yellow-tan hourglass pattern on its side, white belly, slender beak. It must look clearly different from the bottlenose dolphin: hourglass side pattern." + WATER)
add(7, "rissos-dolphin", "A Risso's dolphin, whole animal, swimming side-on, blunt rounded head with no beak, grey body covered in pale white scratch marks, tall back fin." + WATER)
add(7, "long-finned-pilot-whale", "A long-finned pilot whale, whole animal, swimming side-on, black body, round bulging forehead, long thin flippers, low wide back fin." + WATER)
add(7, "amazon-river-dolphin", "An Amazon river dolphin (boto), whole animal, swimming side-on, pink skin, long thin beak, bulging forehead, a low ridge instead of a back fin." + WATER)
add(7, "vaquita", "A vaquita, whole animal, swimming side-on, very small grey porpoise, dark rings round its eyes, dark lips, tall triangle back fin." + WATER)
add(7, "grey-seal", "A grey seal, whole animal, lying on a small rock, long straight 'Roman' nose, grey coat with dark blotches. It must look clearly different from the harbour seal: long horse-like head, no dog-like face.")
add(7, "harp-seal", "A harp seal adult, whole animal, lying on a small slab of ice, silver-grey with a black face and a black horseshoe 'harp' mark on its back. Keep the ice small.")
add(7, "leopard-seal", "A leopard seal, whole animal, lying side-on on a small slab of ice, long slim body, big reptile-like head, grey with dark spots on its throat. Mouth closed, calm. Keep the ice small.")
add(7, "southern-elephant-seal", "A male southern elephant seal, whole animal, lying side-on on a small patch of sand, huge grey-brown body, short drooping trunk-like nose. Mouth closed, calm.")
add(7, "hawaiian-monk-seal", "A Hawaiian monk seal, whole animal, lying on a small patch of sand, plain silvery-grey back, cream belly, round head, no spots.")

# 8: sea lions, fur seal, sea cows
add(8, "steller-sea-lion", "A Steller sea lion, whole animal, sitting upright on a small rock, very big golden-tan body, thick neck mane, small ear flaps. It must look clearly different from the California sea lion: much bigger, paler, thick neck.")
add(8, "antarctic-fur-seal", "An Antarctic fur seal, whole animal, sitting upright on a small rock, thick grizzled grey-brown fur, pointed face, long whiskers, small ear flaps.")
add(8, "amazonian-manatee", "An Amazonian manatee, whole animal, swimming side-on, smooth dark grey skin, a pale pink-white patch on its chest, round paddle tail, no nails on its flippers." + WATER)
add(8, "west-african-manatee", "A West African manatee, whole animal, swimming side-on, grey-brown wrinkly skin, round paddle tail, blunt snout with bristles, small nails on its flippers." + WATER)

# 9: owner, 30 Nov (second round): no family card under 5 (raccoon and mongoose cousins, elephant cousins, giraffes, pigs)
add(9, "ring-tailed-coati", "A South American ring-tailed coati, whole animal, walking side-on, reddish-brown fur, long upturned pointed snout, long tail with dark rings held upright. It must look clearly different from the raccoon: long snout, no black eye mask.")
add(9, "kinkajou", "A kinkajou, whole animal, on a short branch, plain golden-brown woolly fur, round face, small round ears, big dark eyes, long tail curled round the branch.")
add(9, "dwarf-mongoose", "A common dwarf mongoose, whole animal, standing side-on, very small, plain dark brown fur with no bands, short legs, short pointed face. It must look clearly different from the banded mongoose: plain coat, smaller.")
add(9, "striped-hyena", "A striped hyena, whole animal, standing side-on, pale grey-tan coat with dark vertical stripes, long shaggy mane along its back, big pointed ears, sloping back. Mouth closed, calm.")
add(9, "aardwolf", "An aardwolf, whole animal, standing side-on, small and slender, yellow-buff coat with a few dark vertical stripes, long mane along its back, big pointed ears, black lower legs. Mouth closed.")
add(9, "rock-hyrax", "A rock hyrax, whole animal, sitting side-on on a small flat rock, round body, short brown-grey fur, small round ears, no visible tail, blunt face.")
add(9, "aardvark", "An aardvark, whole animal, standing side-on, pale grey-pink skin with sparse hair, long pig-like snout, long upright ears, arched back, thick tapering tail, strong claws.")
add(9, "northern-giraffe", "A northern giraffe (Nubian giraffe), whole animal, standing side-on, large clean chestnut patches with wide neat white lines, plain white lower legs. It must look clearly different from the reticulated and Masai giraffes: wide pale lines, white legs.")
add(9, "southern-giraffe", "A southern giraffe (South African giraffe), whole animal, standing side-on, rounded or blotched brown patches with star-like edges on a tan background, patches continuing down its legs. It must look clearly different from the reticulated and Masai giraffes.")
add(9, "red-river-hog", "A red river hog, whole animal, standing side-on, bright orange-red coat, white stripe along its back, black and white face, long white ear tufts.")
add(9, "babirusa", "A North Sulawesi babirusa, whole animal, standing side-on, almost hairless grey skin, long legs, upper tusks curving up through the top of its snout and back towards its eyes.")

# 10: owner, 30 Nov (second round): bears, pika, bats, rhino and tapir, wild llamas, tamandua
add(10, "sun-bear", "A Malayan sun bear, whole animal, standing on all fours side-on, short black fur, a golden U-shaped patch on its chest, pale short muzzle, small round ears. Mouth closed, calm.")
add(10, "sloth-bear", "A sloth bear, whole animal, standing on all fours side-on, long shaggy black coat, a pale V on its chest, long pale shaggy muzzle, long curved claws. Mouth closed, calm.")
add(10, "american-pika", "An American pika, whole animal, sitting side-on on a small rock, round grey-brown body, short round ears, no visible tail, small feet.")
add(10, "daubentons-bat", "A Daubenton's bat, whole animal, flying low over a small patch of water with wings spread, small brown bat, pale belly, pinkish face, big feet. Keep the water small.")
add(10, "greater-horseshoe-bat", "A greater horseshoe bat, whole animal, hanging upside down from a short twig with its wings wrapped round its body, horseshoe-shaped nose leaf, pale brown fur, big pointed ears.")
add(10, "sumatran-rhinoceros", "A Sumatran rhinoceros, whole animal, standing side-on, small rhinoceros, reddish-brown skin covered in short hairs, two small horns, hairy ear fringes.")
add(10, "lowland-tapir", "A lowland tapir, whole animal, standing side-on, plain dark brown body, short trunk-like nose, short bristly mane on its neck, white-tipped ears. It must look clearly different from the Malayan tapir: all brown.")
add(10, "guanaco", "A guanaco, whole animal, standing side-on, slim, cinnamon-brown back, white belly and legs inside, grey face, long neck, short tail. It must look clearly different from the llama: plain two-tone coat.")
add(10, "vicuna", "A vicuña, whole animal, standing side-on, small and slender, light cinnamon-tan back, white belly and white bib of long hair on its chest, long thin neck.")
add(10, "southern-tamandua", "A southern tamandua, whole animal, on a short branch, cream-gold fur with a black 'vest' over its shoulders and back, long thin curved snout, long gripping tail.")

def main():
    os.makedirs(OUT, exist_ok=True)
    total = 0
    for b, items in sorted(B.items()):
        lines = [f"# Codex brief: Mammals named species, batch {b} ({len(items)} pictures)", "",
                 "Mammal Discovery Club (ages 4 to 7). The owner wants every mammal named as a real species, never just \"whale\" or \"mouse\", "
                 "with at least three species of each kind. These pictures join the 268 already in the app.", "",
                 "Style: **A, studio photo**. Match the installed word pictures in `assets/topics/mammals/vocabulary/` "
                 "(for example `lion.webp`, `fox.webp`, `blue-whale.webp`, `seal.webp`) in realism, light, colour and finish. "
                 "All the rules in `../codex-redo-brief.md` apply: true anatomy, nothing extra, calm animals, transparent background, "
                 "about 85% fill, readable at 120 px. Each prompt below is complete; use it as written.", "",
                 f"Deliver to `batch-{b}/` in this folder: `<id>.png` (1024 x 1024 RGBA, real transparency), plus `notes.txt` "
                 "(anything you are unhappy with) and `contact-sheet.png` (all pictures with their ids). Write only inside "
                 f"`batch-{b}/`. Do not change any other file, and do not commit.", ""]
        for id_, text in items.items():
            lines += [f"## `{id_}.png`", "", "```text", OPEN, "", STYLE, "", text, "```", ""]
        open(os.path.join(OUT, f"BRIEF-batch-{b}.md"), "w", encoding="utf8").write("\n".join(lines))
        total += len(items)
        print(b, len(items))
    print("total", total)

if __name__ == "__main__":
    main()
