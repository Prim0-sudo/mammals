# Applies vocabulary plan v2 (docs/VOCABULARY-PLAN-v2.md, owner 30 Nov 2026) to the topic data.
#   python -I tools/art/apply-species-v2.py names     renames, teaching order, families, kinds, look-alikes, sorting, collections
#   python -I tools/art/apply-species-v2.py squirrel  the grey squirrel rename (run once its new picture is installed)
#   python -I tools/art/apply-species-v2.py rows <alts.json>  adds the rows of new words whose pictures are installed
# Every step is safe to run again.
import json, os, re, sys

sys.path.insert(0, os.path.dirname(__file__))
from species_v2 import RENAMES, RENAME_WITH_PICTURE, NEW, SECTIONS, FAMILIES

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
T = os.path.join(ROOT, 'src', 'topics')


def read(name):
    s = open(os.path.join(T, name), encoding='utf8', newline='').read()
    return s.replace('\r\n', '\n'), '\r\n' in s


def write(name, s, crlf):
    open(os.path.join(T, name), 'w', encoding='utf8', newline='').write(s.replace('\n', '\r\n') if crlf else s)


def between(s, start, end, new):
    i = s.index(start)
    j = s.index(end, i)
    return s[:i] + new + s[j:]


def js_list(ids, indent='    ', width=110):
    out, line = [], indent
    for i in ids:
        item = f'"{i}", '
        if len(line) + len(item) > width:
            out.append(line.rstrip())
            line = indent
        line += item
    out.append(line.rstrip())
    return '\n'.join(out)


# ---------- words: shown names, sentences and kept ids
def rename_rows(renames):
    s, crlf = read('mammals-words.js')
    if 'const keptIds' not in s:
        s = s.replace('export const wordRows = ', '// Renamed words keep their old id, so pictures, saved progress, phonics and game links still work\n'
                      '// (vocabulary plan v2, 30 November 2026: every animal is shown by its species name).\n'
                      'export const keptIds = {\n};\nexport const wordRows = ', 1)
        s = s.replace('const id = name.replaceAll(" ", "-");',
                      'const id = keptIds[name] || name.toLowerCase().replaceAll(" ", "-").replaceAll("\'", "");', 1)
        s = s.replace('provenance: source.has(name) ?', 'provenance: source.has(name) || source.has(id) ?', 1)
        assert 'keptIds[name]' in s and 'source.has(id)' in s
    report = []
    for old, new in renames.items():
        oldname = old.replace('-', ' ')
        m = re.search(r'(^|`)' + re.escape(oldname) + r'\|([^|\n]*)\|([^|\n]*)\|([^\n`]*)', s, re.M)
        if not m:
            if re.search(r'(^|`)' + re.escape(new) + r'\|', s, re.M):
                continue  # already renamed
            raise SystemExit(f'row not found: {old}')
        definition, alt, sentence = m.group(2), m.group(3), m.group(4)
        pat = re.compile(r'\b' + re.escape(oldname) + r'\b', re.I)
        if pat.search(sentence):
            sentence2 = pat.sub(lambda x: new if x.group(0)[0].islower() or new[0].isupper() else new[0].upper() + new[1:], sentence, count=1)
        else:
            sentence2 = sentence
            report.append(f'  sentence keeps no name: {old}: {sentence}')
        s = s[:m.start()] + m.group(1) + f'{new}|{definition}|{alt}|{sentence2}' + s[m.end():]
        entry = f'  "{new}": "{old}",\n'
        if entry not in s:
            s = s.replace('export const keptIds = {\n', 'export const keptIds = {\n' + entry, 1)
    write('mammals-words.js', s, crlf)
    print('renamed', len(renames))
    print('\n'.join(report))


# ---------- teaching order: Meet the Mammals by family
def word_order():
    s, crlf = read('word-order.js')
    order = [m for f in FAMILIES for m in f[4].split()]
    block = ('  mammals: [\n    // by family, in the order of the families screen (vocabulary plan v2, 30 November 2026)\n'
             + js_list(order) + '\n  ],\n  body: [')
    s = between(s, '  mammals: [', '  body: [', '')
    s = s.replace('  body: [', block, 1)
    write('word-order.js', s, crlf)
    print('teaching order', len(order))


# ---------- families
def families():
    s, crlf = read('families.js')
    lines = [f'export const familySections = {json.dumps(SECTIONS, ensure_ascii=False)};', '', 'export const families = [',
             '  // Meet the Mammals: 25 families in 5 sections, each with at least 5 species except the sea cows (only 4 exist) (vocabulary plan v2, 30 November 2026)']
    for sec, fid, label, img, members, expl in FAMILIES:
        lines.append(f'  {{ id: "{fid}", groupId: "mammals", section: {sec}, label: {json.dumps(label)}, imageId: "{img}", members: ids("{members}"), explanation: {json.dumps(expl)} }},')
    neighbours = [l for l in s.split('\n') if 'groupId: "neighbours"' in l]
    lines += ['  // Other Animals'] + neighbours + ['];']
    start = s.index('export const families = [') if 'export const familySections' not in s else s.index('export const familySections')
    end = s.index('];', s.index('export const families = [')) + 2
    s = s[:start] + '\n'.join(lines) + s[end:]
    s = between(s, '// Animal families:', 'const ids = ', '''// Animal families: a second layer under Meet the Mammals and Other Animals (the Insects pattern, owner
// 17 November 2026). Vocabulary plan v2 (owner, 30 November 2026): every mammal sits in its real family,
// shown under five section headings, and every animal is named as a species. Families with fewer than
// three species have fewer than three in the world (hippos, egg-laying mammals). A family shows only the
// members whose pictures are in the topic. Each picture word must be one of its family's members.
// Wording is a draft for teacher review.
''')
    write('families.js', s, crlf)
    print('families', len(FAMILIES))


# ---------- "A kind of ..." tags
KIND = {}
def kinds(label, ids):
    for i in ids.split():
        KIND[i] = label
kinds('In the cat family', 'cat')
kinds('A kind of wild cat', 'lion tiger cheetah leopard snow-leopard jaguar lynx puma scottish-wildcat')
kinds('In the dog family', 'dog wolf coyote')
kinds('A kind of fox', 'fox arctic-fox fennec-fox')
kinds('A kind of wild dog', 'dingo african-wild-dog')
kinds('A kind of bear', 'bear polar-bear giant-panda american-black-bear')
kinds('In the weasel family', 'badger honey-badger stoat common-weasel pine-marten ferret european-polecat wolverine')
kinds('A kind of otter', 'otter sea-otter')
kinds('A cousin of the weasels', 'common-raccoon striped-skunk red-panda')
kinds('A kind of mongoose', 'meerkat banded-mongoose')
kinds('A cousin of the mongooses', 'spotted-hyena')
kinds('A kind of mouse', 'mouse house-mouse harvest-mouse')
kinds('A kind of rat', 'rat black-rat')
kinds('A kind of squirrel', 'squirrel red-squirrel eastern-chipmunk')
kinds('A kind of vole', 'vole bank-vole water-vole')
kinds('A kind of rodent', 'hamster guinea-pig mongolian-gerbil chinchilla beaver capybara crested-porcupine')
kinds('A kind of rabbit', 'rabbit')
kinds('A kind of hare', 'hare mountain-hare snowshoe-hare')
kinds('A kind of hedgehog', 'hedgehog african-pygmy-hedgehog')
kinds('A cousin of the hedgehog', 'mole')
kinds('A kind of shrew', 'shrew water-shrew')
kinds('A kind of bat', 'bat common-pipistrelle brown-long-eared-bat common-vampire-bat')
kinds('A cousin of the horse', 'donkey')
kinds('A kind of zebra', 'zebra grevys-zebra')
kinds('A kind of rhinoceros', 'rhinoceros black-rhinoceros indian-rhinoceros')
kinds('A cousin of the rhinoceros', 'malayan-tapir')
kinds('A kind of elephant', 'elephant african-forest-elephant asian-elephant')
kinds('A kind of giraffe', 'giraffe masai-giraffe')
kinds('A cousin of the giraffe', 'okapi')
kinds('A kind of hippopotamus', 'hippopotamus pygmy-hippopotamus')
kinds('A kind of wild pig', 'wild-boar common-warthog')
kinds('A kind of deer', 'deer roe-deer fallow-deer muntjac-deer reindeer moose')
kinds('A kind of camel', 'camel bactrian-camel')
kinds('A cousin of the camel', 'llama alpaca')
kinds('A kind of wild cattle', 'american-bison african-buffalo yak')
kinds('A kind of antelope', 'blue-wildebeest thomsons-gazelle impala')
kinds('A kind of monkey', 'monkey capuchin-monkey spider-monkey japanese-macaque baboon mandrill')
kinds('A cousin of the monkeys', 'ring-tailed-lemur')
kinds('A kind of ape', 'chimpanzee bonobo gorilla orangutan gibbon')
kinds('A kind of kangaroo', 'kangaroo eastern-grey-kangaroo')
kinds('A small cousin of the kangaroo', 'wallaby')
kinds('A pouched mammal', 'koala wombat sugar-glider tasmanian-devil virginia-opossum')
kinds('A kind of sloth', 'sloth two-toed-sloth')
kinds('A cousin of the sloths', 'giant-anteater nine-banded-armadillo')
kinds('A mammal that lays eggs', 'platypus echidna')
kinds('A kind of whale', 'blue-whale fin-whale whale minke-whale grey-whale bowhead-whale north-atlantic-right-whale sperm-whale beluga narwhal')
kinds('A kind of dolphin', 'dolphin common-dolphin orca rissos-dolphin long-finned-pilot-whale amazon-river-dolphin')
kinds('A kind of porpoise', 'porpoise vaquita')
kinds('A kind of seal', 'seal grey-seal harp-seal leopard-seal southern-elephant-seal hawaiian-monk-seal')
kinds('A kind of sea lion', 'sea-lion steller-sea-lion')
kinds('A cousin of the sea lion', 'antarctic-fur-seal')
kinds('A cousin of the seal', 'walrus')
kinds('A kind of manatee', 'manatee amazonian-manatee west-african-manatee')
kinds('A cousin of the manatee', 'dugong')
kinds('A kind of bird', 'bird robin owl eagle duck chicken penguin')
kinds('A kind of reptile', 'snake lizard tortoise turtle crocodile')
kinds('A kind of amphibian', 'frog toad newt salamander')
kinds('A kind of fish', 'fish goldfish salmon shark seahorse')
kinds('A kind of insect', 'ant bee butterfly ladybird')
kinds('A kind of spider', 'spider')
kinds('A kind of snail', 'snail')
kinds('A kind of worm', 'worm')
kinds('A kind of crab', 'crab')
kinds('A sea animal with no backbone', 'octopus jellyfish')

# owner, 30 Nov (second round): no family card under 5
kinds('A cousin of the raccoon', 'ring-tailed-coati kinkajou')
kinds('A kind of mongoose', 'dwarf-mongoose')
kinds('A kind of hyena', 'spotted-hyena striped-hyena')
kinds('A small cousin of the hyena', 'aardwolf')
kinds('A cousin of the elephant', 'rock-hyrax aardvark')
kinds('A kind of giraffe', 'northern-giraffe southern-giraffe')
kinds('A kind of wild pig', 'red-river-hog babirusa')
kinds('A kind of bear', 'sun-bear sloth-bear')
kinds('A cousin of the rabbit', 'american-pika')
kinds('A kind of bat', 'daubentons-bat greater-horseshoe-bat')
kinds('A kind of rhinoceros', 'sumatran-rhinoceros')
kinds('A cousin of the rhinoceros', 'lowland-tapir')
kinds('A wild cousin of the llama', 'guanaco vicuna')
kinds('A kind of anteater', 'southern-tamandua')

# Links between concept words stay (wool is a kind of fur); links to the old kind-name animals go.
KEEP_LINKS = '''  pony: "horse",
  wool: "fur",
  snout: "nose",
  tusk: "tooth",
  bamboo: "grass",
  berries: "fruit",
  nuts: "seed",
  sett: "burrow",
  holt: "den",
  drey: "nest",
  wade: "walk",
  gallop: "run", scamper: "run",
  pounce: "jump",
  paddle: "swim",
  rainforest: "forest",'''
KEEP_LABELS = ['kitten', 'puppy', 'calf', 'lamb', 'kid', 'foal', 'cub', 'joey', 'piglet', 'fawn', 'pup', 'tadpole', 'hay', 'warren',
               'spring', 'summer', 'autumn', 'winter']


def kind_of():
    s, crlf = read('kind-of.js')
    old = dict(re.findall(r'^  "?([a-z-]+)"?: ("[^"]*"),$', s[s.index('export const kindOfLabel'):], re.M))
    keep = {k: old[k] for k in KEEP_LABELS}
    labels = '\n'.join(f'  {json.dumps(k) if "-" in k else k}: {v},' for k, v in keep.items())
    labels += '\n  // every animal shows its kind (vocabulary plan v2, 30 November 2026)\n'
    labels += '\n'.join(f'  {json.dumps(k) if "-" in k else k}: {json.dumps(v)},' for k, v in KIND.items())
    s = between(s, 'export const kindOf = {', '// Labels where', 'export const kindOf = {\n' + KEEP_LINKS + '\n};\n\n')
    s = between(s, 'export const kindOfLabel = {', '};', 'export const kindOfLabel = {\n' + labels + '\n')
    s = between(s, '// Words that are one example', 'export const kindOf', '''// Words that are one example of a wider word, so a card can say "A kind of bear" (the Insects pattern,
// blueprint v7.0). kindOf links a concept word to its wider word card (wool is a kind of fur; both must
// be placed in word-order.js). Since vocabulary plan v2 (30 November 2026) every animal is a named
// species and there are no kind-name animal cards, so each animal's kind is a label instead.
''')
    write('kind-of.js', s, crlf)
    print('kind labels', len(KIND))


# ---------- look-alikes
PAIRS = '''house-mouse:mouse house-mouse:harvest-mouse house-mouse:vole house-mouse:shrew black-rat:rat black-rat:house-mouse
bank-vole:vole bank-vole:mouse bank-vole:shrew water-vole:vole water-vole:rat water-vole:bank-vole eastern-chipmunk:red-squirrel
mongolian-gerbil:hamster mongolian-gerbil:mouse chinchilla:hamster chinchilla:rabbit capybara:guinea-pig crested-porcupine:hedgehog
mountain-hare:hare mountain-hare:rabbit snowshoe-hare:hare snowshoe-hare:rabbit snowshoe-hare:mountain-hare
african-pygmy-hedgehog:hedgehog african-pygmy-hedgehog:echidna water-shrew:shrew water-shrew:mole
common-pipistrelle:brown-long-eared-bat common-pipistrelle:common-vampire-bat brown-long-eared-bat:common-vampire-bat common-pipistrelle:bat
grevys-zebra:zebra black-rhinoceros:rhinoceros indian-rhinoceros:rhinoceros black-rhinoceros:indian-rhinoceros malayan-tapir:pygmy-hippopotamus
african-forest-elephant:elephant asian-elephant:elephant asian-elephant:african-forest-elephant masai-giraffe:giraffe okapi:giraffe
pygmy-hippopotamus:hippopotamus wild-boar:common-warthog wild-boar:pig roe-deer:deer fallow-deer:deer roe-deer:fallow-deer muntjac-deer:roe-deer
roe-deer:fawn fallow-deer:fawn muntjac-deer:fawn spots:fallow-deer antlers:fallow-deer antlers:roe-deer bactrian-camel:camel hump:bactrian-camel
alpaca:llama wool:alpaca american-bison:african-buffalo american-bison:yak african-buffalo:cow african-buffalo:blue-wildebeest
yak:cow thomsons-gazelle:impala horn:african-buffalo horn:impala horn:american-bison
capuchin-monkey:monkey japanese-macaque:monkey japanese-macaque:baboon mandrill:baboon spider-monkey:gibbon spider-monkey:monkey
ring-tailed-lemur:monkey bonobo:chimpanzee bonobo:gorilla eastern-grey-kangaroo:kangaroo eastern-grey-kangaroo:wallaby
virginia-opossum:rat tasmanian-devil:wombat two-toed-sloth:sloth giant-anteater:nine-banded-armadillo
common-weasel:stoat common-weasel:ferret european-polecat:ferret european-polecat:stoat european-polecat:pine-marten
honey-badger:badger wolverine:badger striped-skunk:badger common-raccoon:red-panda banded-mongoose:meerkat spotted-hyena:african-wild-dog
puma:lion scottish-wildcat:cat scottish-wildcat:lynx coyote:wolf coyote:dingo coyote:fox african-wild-dog:dingo american-black-bear:bear
fin-whale:blue-whale minke-whale:fin-whale minke-whale:blue-whale grey-whale:whale north-atlantic-right-whale:bowhead-whale
sperm-whale:bowhead-whale beluga:narwhal fin-whale:shark minke-whale:shark sperm-whale:whale
common-dolphin:dolphin rissos-dolphin:dolphin long-finned-pilot-whale:orca amazon-river-dolphin:dolphin vaquita:porpoise vaquita:dolphin
common-dolphin:porpoise common-dolphin:shark rissos-dolphin:long-finned-pilot-whale
grey-seal:seal harp-seal:seal leopard-seal:seal hawaiian-monk-seal:seal southern-elephant-seal:seal grey-seal:harp-seal
grey-seal:hawaiian-monk-seal leopard-seal:southern-elephant-seal steller-sea-lion:sea-lion antarctic-fur-seal:sea-lion
antarctic-fur-seal:seal antarctic-fur-seal:steller-sea-lion southern-elephant-seal:walrus pup:grey-seal meat-eater:grey-seal
amazonian-manatee:manatee west-african-manatee:manatee amazonian-manatee:west-african-manatee amazonian-manatee:dugong west-african-manatee:dugong'''


def look_alikes():
    s, crlf = read('look-alikes.js')
    if 'vocabulary plan v2' in s:
        print('look-alikes already done')
        return
    pairs = [p.split(':') for p in PAIRS.split()]
    lines = []
    for a, b in pairs:
        lines.append(f'["{a}", "{b}"]')
    out, line = [], '  '
    for item in lines:
        if len(line) + len(item) + 2 > 120:
            out.append(line.rstrip())
            line = '  '
        line += item + ', '
    out.append(line.rstrip())
    body = '  // named species (vocabulary plan v2, 30 November 2026): close species and kinds that look alike\n' + '\n'.join(out) + '\n'
    i = s.rindex('];')
    s = s[:i] + body + s[i:]
    write('look-alikes.js', s, crlf)
    print('look-alike pairs', len(pairs))


# ---------- sorting text and cover
def sorting():
    s, crlf = read('sorting.js')
    s = s.replace('cover: ["cats", "sea-mammals"]', 'cover: ["cats", "whales"]')
    s = s.replace('such as the cats, the rodents or the sea mammals.', 'such as the cat family, the rodents or the whales.')
    write('sorting.js', s, crlf)


# ---------- collections and level 3
ADD = {
    'pets': 'mongolian-gerbil chinchilla african-pygmy-hedgehog',
    'farm': 'alpaca wild-boar',
    'sea': 'fin-whale minke-whale grey-whale bowhead-whale north-atlantic-right-whale sperm-whale beluga common-dolphin rissos-dolphin long-finned-pilot-whale vaquita grey-seal harp-seal leopard-seal southern-elephant-seal hawaiian-monk-seal steller-sea-lion antarctic-fur-seal',
    'wild-world': 'puma african-wild-dog coyote american-black-bear honey-badger wolverine common-raccoon striped-skunk red-panda banded-mongoose spotted-hyena capybara crested-porcupine snowshoe-hare common-vampire-bat grevys-zebra black-rhinoceros indian-rhinoceros malayan-tapir african-forest-elephant asian-elephant masai-giraffe okapi pygmy-hippopotamus common-warthog bactrian-camel american-bison african-buffalo yak blue-wildebeest thomsons-gazelle impala capuchin-monkey spider-monkey japanese-macaque mandrill ring-tailed-lemur bonobo eastern-grey-kangaroo tasmanian-devil virginia-opossum two-toed-sloth giant-anteater nine-banded-armadillo amazon-river-dolphin amazonian-manatee west-african-manatee',
}
LEVEL3 = ('scottish-wildcat european-polecat bank-vole water-shrew common-pipistrelle brown-long-eared-bat grevys-zebra malayan-tapir '
          'african-forest-elephant masai-giraffe okapi muntjac-deer bactrian-camel blue-wildebeest thomsons-gazelle japanese-macaque '
          'bonobo virginia-opossum nine-banded-armadillo bowhead-whale north-atlantic-right-whale rissos-dolphin long-finned-pilot-whale '
          'vaquita southern-elephant-seal hawaiian-monk-seal steller-sea-lion antarctic-fur-seal amazonian-manatee west-african-manatee')
BRITISH = 'house-mouse black-rat bank-vole water-vole mountain-hare water-shrew common-pipistrelle brown-long-eared-bat roe-deer fallow-deer muntjac-deer common-weasel european-polecat scottish-wildcat grey-seal'


def curriculum():
    s, crlf = read('curriculum.js')
    if 'vocabulary plan v2' in s:
        print('curriculum already done')
        return
    for cid, words in ADD.items():
        m = re.search(r'\{ id: "' + cid + r'",[^}]*?words: "([^"]*)"', s, re.S)
        s = s[:m.start(1)] + m.group(1) + ' ' + words + s[m.end(1):]
    s = s.replace('const level3 = split(`', '// vocabulary plan v2 (30 November 2026): the rarer and harder-to-say species\nconst level3 = split(`' + LEVEL3 + '\n  ', 1)
    m = re.search(r'\{ id: "watching",[^}]*?extra: "([^"]*)"', s, re.S)
    s = s[:m.start(1)] + m.group(1) + ' ' + BRITISH + s[m.end(1):]
    write('curriculum.js', s, crlf)
    print('curriculum updated')


# ---------- rows for new words
def add_rows(alts_file):
    alts = json.load(open(alts_file, encoding='utf8'))
    by_id = {n[0]: n for n in NEW}
    s, crlf = read('mammals-words.js')
    have = set(re.findall(r'(?:^|`)([^|\n`]+)\|', s, re.M))
    lines = []
    for wid, alt in alts.items():
        if not os.path.exists(os.path.join(ROOT, 'assets', 'topics', 'mammals', 'vocabulary', wid + '.webp')):
            raise SystemExit(f'no picture for {wid}')
        _, name, definition, sentence = by_id[wid]
        if name in have:
            continue
        for part in (definition, alt, sentence):
            assert '|' not in part and '`' not in part, wid
        lines.append(f'{name}|{definition}|{alt}|{sentence}')
    if not lines:
        print('nothing to add')
        return
    if ' species: `' in s:
        i = s.index(' species: `')
        j = s.index('`', i + len(' species: `'))
        s = s[:j] + '\n' + '\n'.join(lines) + s[j:]
    else:
        marker = re.search(r'`\n\};', s)
        s = s[:marker.start() + 1] + ',\n species: `' + '\n'.join(lines) + '`' + s[marker.start() + 1:]
    write('mammals-words.js', s, crlf)
    print('added', len(lines))


if __name__ == '__main__':
    step = sys.argv[1]
    if step == 'names':
        rename_rows(RENAMES)
        word_order()
        families()
        kind_of()
        look_alikes()
        sorting()
        curriculum()
    elif step == 'squirrel':
        rename_rows(RENAME_WITH_PICTURE)
    elif step == 'rows':
        add_rows(sys.argv[2])
