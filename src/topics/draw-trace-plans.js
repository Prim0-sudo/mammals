// Hand-set tracing steps for the Draw & Trace outlines, keyed by picture id (as Insects). Owner, 25 November 2026:
// "its randomly drawing different parts" - without a plan the converter groups lines by colour and then by where they
// sit, so a mostly-brown picture (bats in the barn) mixes a wall, a beam and a bat in one step. A plan names each step
// and says where its lines are (see byPlan in src/core/line-art.js): a box [x0, y0, x1, y1], optionally led by a colour
// name; { c, path, d } for lines along a rough path; { c, ring: [cx, cy, rx, ry], d } for lines round an oval. A point
// goes to the smallest place that holds it. Drawing space is 1000 x 750. Keep 3 steps for Easy, 6 for Medium and 10 for
// Hard. Check a change with tools/art/plan-preview.html.
const ALL = [0, 0, 1000, 750];

export const drawTracePlans = {
  // Easy
  'easy-01-mouse': [
    { title: 'Draw the mouse\'s body', find: [{ c: 'brown', d: 15, path: [[520, 132], [580, 140], [640, 175], [690, 225], [712, 262]] },
      { c: 'brown', d: 15, path: [[712, 275], [690, 315], [640, 350], [598, 378], [630, 440], [650, 520], [645, 575], [628, 600]] },
      { c: 'brown', d: 15, path: [[412, 282], [380, 330], [340, 400], [310, 470], [302, 530], [310, 580], [330, 610], [348, 632]] },
      { c: 'brown', d: 12, path: [[472, 640], [528, 640]] }] },
    { title: 'Add the ears, paws, feet and tail', find: [['brown', ...ALL]] },
    { title: 'Add the eye, nose and whiskers', find: [['black', ...ALL]] }
  ],
  'easy-02-whale': [
    { title: 'Draw the whale\'s body', find: [{ c: 'blue', d: 16, path: [[230, 398], [240, 460], [280, 530], [350, 590], [452, 630]] },
      { c: 'blue', d: 16, path: [[545, 645], [650, 650], [780, 620], [870, 550], [915, 450], [900, 370], [850, 310], [780, 270], [700, 250],
        [620, 255], [540, 285], [480, 330], [430, 385], [380, 430], [345, 452]] }] },
    { title: 'Add the tail, flipper and spout', find: [['blue', ...ALL]] },
    { title: 'Add the eye and smile', find: [['black', ...ALL]] }
  ],
  'easy-03-cat': [
    { title: 'Draw the cat\'s body', find: [{ c: 'brown', d: 15, path: [[330, 132], [370, 118], [405, 126], [450, 145], [493, 180]] },
      { c: 'brown', d: 15, path: [[330, 132], [300, 150], [278, 185], [265, 215], [248, 232]] },
      { c: 'brown', d: 15, path: [[248, 262], [262, 290], [300, 325], [333, 340], [318, 365], [310, 410], [325, 455], [375, 492]] },
      { c: 'brown', d: 15, path: [[505, 170], [525, 215], [520, 265], [502, 297], [530, 325], [600, 355], [650, 395], [690, 460], [700, 520], [690, 570],
        [660, 595], [630, 603]] }] },
    { title: 'Add the ears, legs and tail', find: [['brown', ...ALL]] },
    { title: 'Add the eye, nose and whiskers', find: [['black', ...ALL]] }
  ],
  'easy-04-pig': [
    { title: 'Draw the pig\'s body', find: [{ c: 'pink', d: 15, path: [[180, 305], [200, 260], [240, 220], [300, 185], [380, 162], [450, 155], [530, 165]] },
      { c: 'pink', d: 15, path: [[660, 125], [720, 125], [780, 155], [815, 200], [835, 248]] },
      { c: 'pink', d: 15, path: [[565, 310], [580, 355], [620, 405], [700, 435], [760, 425], [800, 400]] },
      { c: 'pink', d: 15, path: [[178, 310], [168, 350], [180, 400], [200, 455]] },
      { c: 'pink', d: 15, path: [[275, 495], [320, 515], [400, 527], [475, 518]] },
      { c: 'pink', d: 15, path: [[555, 510], [610, 495], [660, 470], [690, 438]] }] },
    { title: 'Add the ear, legs and curly tail', find: [['pink', ...ALL]] },
    { title: 'Add the eye, snout and hooves', find: [['black', ...ALL], { c: 'pink', ring: [835, 318, 75, 68], d: 14 }] }
  ],
  'easy-05-rabbit': [
    { title: 'Draw the rabbit\'s body', find: [{ c: 'brown', d: 15, path: [[598, 242], [650, 235], [700, 255], [740, 295], [768, 335]] },
      { c: 'brown', d: 15, path: [[755, 360], [720, 400], [680, 428], [632, 432], [655, 460], [652, 505], [640, 535]] },
      { c: 'brown', d: 15, path: [[547, 262], [522, 300], [515, 332], [460, 322], [380, 335], [300, 380], [258, 450], [245, 520], [255, 580], [275, 600]] }] },
    { title: 'Add the ears, legs, feet and tail', find: [['brown', ...ALL]] },
    { title: 'Add the eye, nose and whiskers, then the grass', find: [['black', ...ALL], ['green', ...ALL]] }
  ],
  'easy-06-hedgehog': [
    { title: 'Draw the hedgehog\'s spiky body', find: [{ c: 'brown', d: 20, path: [[100, 500], [160, 455], [100, 390], [180, 355], [140, 290], [235, 280],
      [215, 190], [305, 215], [325, 135], [400, 180], [445, 100], [500, 165], [570, 105], [605, 185], [690, 145], [700, 225], [775, 210], [765, 290]] },
      { c: 'brown', d: 15, path: [[765, 290], [790, 340], [820, 380], [850, 398]] },
      { c: 'brown', d: 15, path: [[880, 430], [840, 480], [760, 525], [650, 560], [500, 578], [400, 578], [300, 572], [200, 555], [130, 525], [100, 505]] }] },
    { title: 'Add the ear, the face line and the feet', find: [['brown', ...ALL]] },
    { title: 'Add the eye, nose and claws', find: [['black', ...ALL]] }
  ],
  'easy-07-fox': [
    { title: 'Draw the fox\'s body', find: [{ c: 'orange', d: 15, path: [[258, 212], [300, 165], [380, 145], [450, 158], [500, 195], [520, 245], [545, 290]] },
      { c: 'orange', d: 15, path: [[545, 292], [500, 320], [440, 358], [380, 380], [320, 383], [275, 355], [245, 320], [228, 295]] },
      { c: 'orange', d: 15, path: [[258, 214], [235, 240], [213, 248], [220, 275]] },
      { c: 'orange', d: 15, path: [[318, 385], [300, 420], [298, 465], [318, 492]] },
      { c: 'orange', d: 15, path: [[460, 365], [500, 415], [560, 465], [600, 500], [617, 550], [615, 600], [598, 640], [570, 660], [520, 672], [470, 680]] }] },
    { title: 'Add the ears, legs and bushy tail', find: [['orange', ...ALL]] },
    { title: 'Add the eyes, nose, mouth, cheek line and paws', find: [['black', ...ALL],
      { c: 'orange', d: 14, path: [[248, 300], [300, 300], [360, 290], [420, 278], [470, 282], [510, 295], [532, 305]] }] }
  ],
  'easy-08-sheep': [
    { title: 'Draw the sheep\'s woolly body and head', find: [
      { c: 'brown', d: 16, path: [[188, 290], [165, 250], [175, 200], [230, 172], [260, 125], [300, 105], [350, 125], [370, 90], [420, 68], [470, 80], [495, 105],
        [540, 77], [600, 80], [635, 125]] },
      { c: 'brown', d: 16, path: [[720, 120], [790, 130], [840, 180], [890, 215], [905, 265], [900, 310], [870, 345], [800, 360], [740, 345], [690, 310], [665, 270], [660, 240]] },
      { c: 'brown', d: 16, path: [[742, 355], [748, 380], [735, 410], [700, 430], [665, 435], [640, 465], [600, 478], [555, 460], [520, 490], [480, 492], [432, 460],
        [410, 488], [370, 492], [322, 450], [300, 470], [260, 475], [230, 460], [215, 440], [220, 405], [185, 395], [165, 365], [160, 320], [188, 290]] }] },
    { title: 'Add the ear, legs and tail', find: [['brown', ...ALL]] },
    { title: 'Add the eye, nose, mouth, hooves and grass', find: [['black', ...ALL], ['green', ...ALL]] }
  ],
  'easy-09-bat': [
    { title: 'Draw the bat\'s head and body', find: [{ c: 'brown', ring: [500, 310, 115, 97], d: 15 }, { c: 'brown', ring: [500, 490, 112, 108], d: 15 }] },
    { title: 'Add the ears, wings and feet', find: [['brown', ...ALL]] },
    { title: 'Add the eyes, nose and smile', find: [['black', ...ALL]] }
  ],
  'easy-10-seal': [
    { title: 'Draw the rock', find: [{ c: 'brown', path: [[235, 495], [190, 515], [135, 580], [120, 615], [140, 632], [500, 637], [850, 630], [868, 600], [830, 530], [760, 485], [715, 472]], d: 22 }] },
    { title: 'Draw the seal', find: [['brown', ...ALL]] },
    { title: 'Add the eyes, whiskers and claws', find: [['black', ...ALL]] }
  ],

  // Medium
  'medium-01-squirrel-with-a-nut': [
    { title: 'Draw the branch', find: [['brown', ...ALL]] },
    { title: 'Add the leaves', find: [['green', ...ALL]] },
    { title: 'Draw the squirrel\'s body', find: [{ c: 'orange', d: 14, path: [[488, 188], [520, 155], [570, 140], [620, 152], [655, 182], [672, 218]] },
      { c: 'orange', d: 14, path: [[488, 188], [468, 225], [478, 262], [510, 282], [560, 292], [610, 282], [650, 258], [668, 238]] },
      { c: 'orange', d: 14, path: [[478, 262], [440, 285], [400, 305], [360, 335], [335, 380], [328, 430], [345, 480], [380, 512]] },
      { c: 'orange', d: 14, path: [[572, 435], [575, 480], [570, 500]] }] },
    { title: 'Add the ears, bushy tail, legs and paws', find: [['orange', ...ALL]] },
    { title: 'Add the eye, nose, mouth and claws', find: [['black', ...ALL]] },
    { title: 'Add the acorn', find: [['gold', ...ALL]] }
  ],
  'medium-02-rabbit-by-its-burrow': [
    { title: 'Draw the burrow mound', find: [['brown', 40, 380, 470, 630]] },
    { title: 'Add the burrow hole', find: [{ c: 'brown', ring: [262, 522, 80, 80], d: 14 }, ['black', 230, 450, 350, 530]] },
    { title: 'Add the grass', find: [['green', ...ALL]] },
    { title: 'Draw the rabbit\'s body', find: [{ c: 'brown', d: 14, path: [[753, 257], [797, 244], [835, 257], [871, 304]] },
      { c: 'brown', d: 14, path: [[874, 338], [857, 364], [805, 386], [813, 410], [811, 449], [797, 487]] },
      { c: 'brown', d: 14, path: [[720, 282], [701, 312], [703, 335], [713, 352], [644, 361], [584, 394], [540, 449], [529, 503], [540, 558], [573, 591]] }] },
    { title: 'Add the ears, tail, legs and feet', find: [['brown', 475, 90, 900, 640]] },
    { title: 'Add the eye, nose and whiskers', find: [['black', 690, 280, 950, 380]] }
  ],
  'medium-03-elephant': [
    { title: 'Draw the elephant\'s body', find: [
      { c: 'brown', d: 15, path: [[185, 495], [165, 450], [160, 400], [172, 345], [200, 290], [250, 245], [300, 218], [390, 205], [440, 185], [500, 150], [570, 137],
        [640, 150], [700, 200], [745, 255]] },
      { c: 'brown', d: 15, path: [[740, 358], [715, 385], [705, 410], [660, 422], [637, 445], [640, 490]] },
      { c: 'brown', d: 15, path: [[438, 543], [480, 540], [520, 530], [545, 535]] }] },
    { title: 'Add the big ear', find: [{ c: 'brown', path: [[440, 200], [540, 175], [620, 210], [640, 280], [610, 360], [540, 430], [470, 370], [430, 280]], d: 20, closed: true }] },
    { title: 'Add the trunk and the tail', find: [['brown', 740, 60, 930, 380], ['brown', 75, 340, 170, 550]] },
    { title: 'Add the four legs', find: [['brown', ...ALL]] },
    { title: 'Add the tusks', find: [['black', 690, 355, 905, 465]] },
    { title: 'Add the eye and toenails', find: [['black', ...ALL]] }
  ],
  'medium-04-lion': [
    { title: 'Draw the lion\'s head', find: [{ c: 'gold', ring: [475, 300, 147, 140], d: 16 }] },
    { title: 'Draw the body, legs and paws', find: [['gold', 250, 490, 700, 700]] },
    { title: 'Add the ears', find: [['gold', 330, 130, 425, 225], ['gold', 530, 130, 630, 225]] },
    { title: 'Add the mane', find: [['gold', 230, 45, 720, 495]] },
    { title: 'Add the tail', find: [{ c: 'gold', d: 14, path: [[668, 548], [710, 525], [740, 480], [748, 430]] },
      { c: 'gold', d: 14, path: [[668, 592], [720, 565], [755, 510], [765, 450], [762, 430]] }, ['black', 700, 315, 810, 440]] },
    { title: 'Add the eyes, nose, mouth and whiskers', find: [['black', ...ALL]] }
  ],
  'medium-05-giraffe': [
    { title: 'Draw the tree', find: [['green', ...ALL], ['brown', ...ALL]] },
    { title: 'Draw the giraffe\'s head, neck and body', find: [
      { c: 'gold', d: 14, path: [[755, 112], [790, 98], [830, 112], [850, 135], [872, 148], [880, 170], [860, 186], [830, 180], [800, 180], [770, 168]] },
      { c: 'gold', d: 14, path: [[742, 140], [728, 200], [712, 260], [695, 315], [680, 345], [668, 350], [620, 358], [570, 368], [525, 385], [490, 410], [468, 450], [460, 490]] },
      { c: 'gold', d: 14, path: [[775, 195], [776, 260], [775, 330], [772, 400], [768, 440], [752, 465], [718, 478]] },
      { c: 'gold', d: 14, path: [[578, 497], [620, 501], [662, 497]] }] },
    { title: 'Add the ear, horns and mane', find: [['gold', 680, 80, 755, 135], ['gold', 735, 45, 810, 105],
      { c: 'gold', d: 25, path: [[725, 140], [710, 180], [700, 220], [690, 260], [680, 300], [668, 340]] }] },
    { title: 'Add the legs and tail', find: [['gold', ...ALL]] },
    { title: 'Add the spots', find: [['gold', 722, 192, 782, 255], ['gold', 700, 272, 772, 345], ['gold', 575, 355, 650, 402], ['gold', 645, 360, 750, 455],
      ['gold', 520, 405, 625, 485]] },
    { title: 'Add the eye, nose, hooves and tail tip', find: [['black', ...ALL]] }
  ],
  'medium-06-kangaroo-and-joey': [
    { title: 'Draw the mother kangaroo\'s body', find: [
      { c: 'orange', d: 14, path: [[545, 160], [575, 148], [620, 150], [660, 175], [688, 195], [695, 215], [680, 235], [640, 245], [598, 248]] },
      { c: 'orange', d: 14, path: [[545, 162], [530, 190], [528, 230], [540, 238], [506, 297], [460, 345], [420, 402], [383, 463], [377, 506], [389, 549], [417, 570]] },
      { c: 'orange', d: 14, path: [[598, 250], [592, 275], [600, 296]] },
      { c: 'orange', d: 14, path: [[622, 353], [640, 380], [653, 402], [662, 463], [650, 518], [610, 561], [555, 577], [506, 558], [487, 549]] }] },
    { title: 'Add her ears, arms and big tail', find: [['orange', 490, 45, 640, 160], ['orange', 495, 285, 660, 355],
      { c: 'orange', d: 15, path: [[373, 494], [351, 533], [322, 565], [274, 597], [226, 608], [162, 608], [143, 622]] },
      { c: 'orange', d: 15, path: [[149, 635], [194, 651], [242, 658], [300, 648], [351, 626], [386, 594], [408, 571]] }] },
    { title: 'Add her legs and feet', find: [['orange', ...ALL]] },
    { title: 'Add her eye and nose', find: [['black', 590, 170, 710, 225]] },
    { title: 'Draw the joey in the pouch', find: [['orange', 515, 362, 648, 495], ['black', 560, 405, 650, 440]] },
    { title: 'Draw the ground', find: [['brown', ...ALL]] }
  ],
  'medium-07-otter-floating': [
    { title: 'Draw the otter\'s body', find: [
      { c: 'brown', d: 14, path: [[175, 312], [150, 280], [133, 230], [140, 170], [180, 120], [240, 98], [300, 98], [350, 120], [385, 165], [395, 210], [388, 245], [372, 268]] },
      { c: 'brown', d: 10, path: [[178, 315], [185, 369], [203, 416], [228, 452], [264, 495], [300, 512], [370, 545], [450, 560], [530, 552], [600, 555]] },
      { c: 'brown', d: 14, path: [[455, 320], [470, 345], [520, 358], [570, 375], [610, 400], [632, 425]] }] },
    { title: 'Add the ears and tail', find: [['brown', 125, 105, 195, 175], ['brown', 295, 70, 370, 130],
      { c: 'brown', d: 15, path: [[700, 490], [760, 525], [830, 560], [900, 575], [912, 590], [895, 605], [800, 625], [720, 610], [650, 580], [600, 557]] }] },
    { title: 'Add the front paws', find: [['brown', 195, 270, 470, 405]] },
    { title: 'Add the back feet', find: [['brown', ...ALL]] },
    { title: 'Add the eyes, nose and whiskers', find: [['black', ...ALL]] },
    { title: 'Add the water', find: [['blue', ...ALL]] }
  ],
  'medium-08-zebra': [
    { title: 'Draw the zebra\'s body', find: [
      { c: 'brown', d: 14, path: [[700, 145], [740, 128], [785, 140], [810, 175], [835, 195], [862, 225], [868, 260], [845, 292], [800, 295], [770, 280], [740, 272],
        [712, 258], [700, 300], [690, 345], [665, 410], [625, 450], [580, 460]] },
      { c: 'brown', d: 14, path: [[700, 145], [650, 165], [610, 200], [578, 242], [540, 268], [500, 278], [440, 270], [380, 258], [320, 255], [270, 275], [245, 300],
        [230, 345], [235, 410], [248, 445]] },
      { c: 'brown', d: 14, path: [[518, 468], [460, 478], [400, 478], [332, 460]] }] },
    { title: 'Add the ears and mane', find: [['brown', 470, 45, 800, 285]] },
    { title: 'Add the legs and tail', find: [['brown', ...ALL]] },
    { title: 'Add the stripes on the body', find: [['black', 240, 150, 700, 470]] },
    { title: 'Add the stripes on the legs, the hooves and the tail tip', find: [['black', 225, 515, 680, 575], ['black', 195, 635, 710, 700], ['black', 105, 425, 210, 535]] },
    { title: 'Add the eye, muzzle and nose', find: [['black', ...ALL], { c: 'brown', ring: [822, 249, 47, 49], d: 15 }] }
  ],
  'medium-09-cow-and-calf': [
    { title: 'Draw the cow\'s body', find: [
      { c: 'brown', d: 14, path: [[441, 208], [424, 225], [385, 244], [312, 233], [228, 224], [170, 240], [155, 252]] },
      { c: 'brown', d: 10, path: [[150, 258], [138, 285], [133, 309], [138, 350], [144, 393], [147, 432], [133, 460]] },
      { c: 'brown', d: 14, path: [[478, 180], [520, 158], [565, 165], [580, 185], [590, 210], [605, 238], [630, 250], [645, 275], [632, 303], [600, 315], [555, 305],
        [502, 300], [474, 286], [458, 247]] },
      { c: 'brown', d: 14, path: [[502, 300], [480, 365], [463, 404], [424, 432], [407, 438]] },
      { c: 'brown', d: 14, path: [[211, 438], [256, 454], [312, 457], [351, 452]] }] },
    { title: 'Add her ears, horns, legs, tail and udder', find: [['brown', 60, 100, 545, 580], ['brown', 545, 100, 660, 240]] },
    { title: 'Add her eye, nose, patches and hooves', find: [['black', 60, 100, 545, 600], ['black', 545, 200, 660, 300]] },
    { title: 'Draw the calf', find: [['brown', 545, 300, 935, 578]] },
    { title: 'Add the calf\'s eye, nose, patches and hooves', find: [['black', ...ALL]] },
    { title: 'Add the ground and grass', find: [['brown', 60, 578, 935, 600], ['green', ...ALL]] }
  ],
  'medium-10-dolphin-jumping': [
    { title: 'Draw the dolphin\'s body', find: [['blue', ...ALL]] },
    { title: 'Add the fin on its back', find: [['blue', 405, 65, 470, 165], ['blue', 470, 65, 570, 130]] },
    { title: 'Add the flipper', find: [{ c: 'blue', path: [[525, 312], [560, 290], [610, 276], [605, 320], [575, 365], [530, 398], [495, 390], [505, 350]], d: 14, closed: true }] },
    { title: 'Add the tail', find: [['blue', 135, 395, 375, 535]] },
    { title: 'Add the eye, blowhole and mouth', find: [['black', ...ALL]] },
    { title: 'Add the splash and the waves', find: [['blue', 180, 470, 820, 680]] }
  ],

  // Hard
  'hard-01-rabbit-warren': [
    { title: 'Draw the ground', find: [['brown', 60, 225, 940, 282]] },
    { title: 'Add the burrow holes', find: [['brown', 625, 230, 735, 282], ['brown', 225, 252, 355, 282]] },
    { title: 'Add the grass', find: [['green', ...ALL]] },
    { title: 'Draw the rabbit on top', find: [['brown', 215, 45, 355, 252], ['black', 220, 135, 355, 175]] },
    { title: 'Dig the tunnels', find: [['brown', 175, 275, 800, 440]] },
    { title: 'Dig the three rooms', find: [['brown', 55, 435, 945, 710], { c: 'brown', ring: [202, 567, 137, 128], d: 14 },
      { c: 'brown', ring: [490, 565, 130, 125], d: 14 }, { c: 'brown', ring: [785, 570, 150, 130], d: 14 }] },
    { title: 'Add the sleeping rabbit', find: [['brown', 95, 480, 320, 655]] },
    { title: 'Add the mother rabbit', find: [['brown', 658, 460, 812, 655]] },
    { title: 'Add the baby rabbit', find: [['brown', 812, 535, 905, 655]] },
    { title: 'Add their faces', find: [['black', ...ALL]] }
  ],
  'hard-02-farm-friends': [
    { title: 'Draw the barn', find: [['brown', 80, 55, 360, 250], ['brown', 95, 195, 130, 420], ['brown', 320, 195, 345, 305], ['brown', 70, 395, 150, 425]] },
    { title: 'Add the barn door', find: [['red', ...ALL]] },
    { title: 'Draw the fence', find: [['brown', 345, 215, 925, 415]] },
    { title: 'Add the bush', find: [['green', 695, 160, 925, 330]] },
    { title: 'Draw the ground and grass', find: [['brown', 75, 520, 925, 548], ['brown', 70, 665, 925, 690], ['green', ...ALL]] },
    { title: 'Draw the cow', find: [['brown', 375, 270, 560, 405], ['brown', 560, 270, 600, 335], ['brown', 150, 300, 495, 535],
      { c: 'brown', path: [[446, 290], [442, 262], [450, 244]], d: 14 }, { c: 'brown', path: [[530, 290], [540, 262], [548, 245]], d: 14 }] },
    { title: 'Add the cow\'s patches', find: [['black', 195, 310, 330, 470]] },
    { title: 'Draw the sheep', find: [['brown', 590, 315, 905, 530]] },
    { title: 'Draw the pig', find: [['pink', ...ALL]] },
    { title: 'Add the eyes, noses and hooves', find: [['black', ...ALL]] }
  ],
  'hard-03-badger-at-its-sett': [
    { title: 'Draw the treetop', find: [['green', 140, 55, 470, 265]] },
    { title: 'Draw the trunk and roots', find: [['brown', 185, 230, 415, 445]] },
    { title: 'Draw the sett and the ground', find: [{ c: 'brown', path: [[60, 595], [80, 500], [130, 420], [200, 375], [280, 355], [360, 365], [420, 395], [470, 440]], d: 15 },
      ['brown', 395, 375, 455, 440],
      { c: 'brown', path: [[55, 585], [104, 566], [160, 563], [270, 562], [400, 570], [455, 578], [700, 580], [810, 577], [935, 587]], d: 14 }] },
    { title: 'Dig the two holes', find: [['brown', 110, 430, 265, 580], ['brown', 280, 465, 400, 580], ['black', 140, 450, 370, 520]] },
    { title: 'Add the ferns', find: [['green', 70, 265, 215, 390], ['green', 380, 265, 550, 415]] },
    { title: 'Draw the badger\'s body', find: [{ c: 'brown', d: 14, path: [[495, 435], [530, 410], [580, 388], [640, 376], [700, 377], [720, 380]] },
      { c: 'brown', d: 14, path: [[720, 380], [738, 352], [780, 343], [835, 346], [868, 368], [885, 405], [897, 450], [905, 485]] },
      { c: 'brown', d: 14, path: [[880, 500], [840, 495], [800, 485], [760, 470], [732, 440], [716, 405], [720, 380]] },
      { c: 'brown', d: 14, path: [[548, 545], [600, 548], [645, 545]] }] },
    { title: 'Add the ears, legs and tail', find: [['brown', 430, 315, 940, 625]] },
    { title: 'Add the face stripes, eyes and nose', find: [['black', 715, 325, 915, 515]] },
    { title: 'Add the claws', find: [['black', ...ALL]] },
    { title: 'Add the grass', find: [['green', ...ALL]] }
  ],
  'hard-04-beaver-lodge': [
    { title: 'Draw the river bank', find: [['brown', 70, 395, 560, 500]] },
    { title: 'Draw the beaver\'s body', find: [
      { c: 'brown', d: 12, path: [[253, 144], [283, 109], [327, 102], [367, 114], [396, 139], [416, 156], [431, 166], [446, 188], [444, 210], [438, 225]] },
      { c: 'brown', d: 12, path: [[253, 144], [243, 188], [233, 218], [216, 257], [209, 297], [216, 336], [238, 371], [263, 390]] }] },
    { title: 'Add the ears', find: [['brown', 245, 55, 360, 112]] },
    { title: 'Add the flat tail', find: [['brown', 125, 335, 235, 400]] },
    { title: 'Add the paws, the feet and the stick', find: [['brown', 280, 230, 520, 400]] },
    { title: 'Add the eye, nose, mouth and teeth', find: [['black', ...ALL], ['brown', 350, 200, 450, 250]] },
    { title: 'Build the lodge', find: [['brown', 550, 330, 900, 495]] },
    { title: 'Add the reeds and grass', find: [['green', ...ALL]] },
    { title: 'Draw the water\'s edge', find: [['blue', 70, 480, 930, 500]] },
    { title: 'Add the ripples', find: [['blue', ...ALL]] }
  ],
  'hard-05-stag-in-the-forest': [
    { title: 'Draw the tree on the left', find: [['green', 55, 300, 280, 500], ['brown', 125, 470, 210, 625]] },
    { title: 'Draw the tree on the right', find: [['green', 715, 300, 945, 500], ['brown', 780, 470, 865, 625]] },
    { title: 'Draw the stag\'s head, neck and chest', find: [{ c: 'brown', d: 12, path: [[240, 192], [267, 182], [305, 187], [340, 182], [370, 190]] },
      { c: 'brown', d: 12, path: [[240, 195], [245, 220], [280, 250], [300, 290], [295, 315], [285, 335]] },
      { c: 'brown', d: 12, path: [[387, 247], [395, 285], [420, 325], [450, 340]] }, ['brown', 270, 330, 440, 440]] },
    { title: 'Draw its body', find: [{ c: 'brown', d: 12, path: [[450, 340], [500, 345], [570, 340], [620, 347], [650, 370], [660, 410], [665, 450], [650, 500]] },
      { c: 'brown', d: 12, path: [[435, 495], [500, 495], [565, 475]] }] },
    { title: 'Add the ear', find: [['brown', 380, 195, 470, 255]] },
    { title: 'Add the antlers', find: [['brown', 315, 40, 600, 200]] },
    { title: 'Add the front legs', find: [['brown', 280, 440, 450, 670]] },
    { title: 'Add the back legs and tail', find: [['brown', ...ALL]] },
    { title: 'Add the eye, nose and hooves', find: [['black', ...ALL]] },
    { title: 'Add the grass', find: [['green', ...ALL]] }
  ],
  'hard-06-hedgehog-in-leaves': [
    { title: 'Draw the bush', find: [['green', ...ALL]] },
    { title: 'Draw the hedgehog\'s spikes', find: [['brown', 300, 185, 700, 440]] },
    { title: 'Draw its round tummy', find: [['brown', 380, 440, 700, 550]] },
    { title: 'Add the face and ear', find: [['brown', 372, 290, 530, 470]] },
    { title: 'Add the paws', find: [['brown', 355, 415, 485, 470]] },
    { title: 'Add the eye and nose', find: [['black', ...ALL]] },
    { title: 'Add the leaves on the left', find: [['orange', 90, 225, 330, 630], ['gold', 95, 355, 270, 475]] },
    { title: 'Add the leaves on the right', find: [['orange', 700, 345, 895, 475], ['gold', 690, 240, 910, 635]] },
    { title: 'Add the leaves at the bottom', find: [['orange', 490, 540, 670, 675], ['gold', 285, 540, 485, 685]] },
    { title: 'Add the twigs', find: [['brown', 90, 625, 275, 690], ['brown', 650, 630, 845, 695]] }
  ],
  'hard-07-bats-in-the-barn': [
    { title: 'Draw the barn roof', find: [['brown', 70, 55, 930, 225]] },
    { title: 'Draw the barn walls', find: [['brown', 80, 215, 920, 690]] },
    { title: 'Draw the open door', find: [{ c: 'brown', path: [[510, 245], [878, 245], [878, 672], [510, 672]], d: 14, closed: true }] },
    { title: 'Add the beam', find: [['brown', 100, 312, 472, 358]] },
    { title: 'Add the moon', find: [['gold', ...ALL]] },
    { title: 'Hang the first bat', find: [['brown', 110, 342, 215, 548]] },
    { title: 'Hang the second bat', find: [['brown', 235, 342, 335, 548]] },
    { title: 'Hang the third bat', find: [['brown', 358, 342, 460, 548]] },
    { title: 'Draw the flying bat\'s head and body', find: [{ c: 'brown', ring: [694, 475, 34, 28], d: 10 }, { c: 'brown', ring: [694, 541, 34, 38], d: 10 }] },
    { title: 'Add its ears, wings, feet and face', find: [['brown', 518, 380, 872, 615]] }
  ],
  'hard-08-elephant-family': [
    { title: 'Draw the tree', find: [['green', 95, 75, 490, 185], ['brown', 165, 155, 385, 320]] },
    { title: 'Draw the waterhole', find: [['blue', ...ALL]] },
    { title: 'Draw the baby elephant', find: [['brown', 62, 345, 262, 548]] },
    { title: 'Draw the mother\'s body', find: [{ c: 'brown', ring: [484, 312, 55, 57], d: 12 },
      { c: 'brown', d: 12, path: [[352, 306], [330, 318], [312, 343], [302, 370], [301, 390], [312, 419], [350, 444], [396, 448]] },
      { c: 'brown', d: 12, path: [[438, 436], [455, 420], [470, 405], [480, 395]] }] },
    { title: 'Add her ears, trunk, legs and tail', find: [['brown', 275, 240, 583, 548]] },
    { title: 'Draw the father\'s body', find: [{ c: 'brown', ring: [802, 305, 62, 61], d: 12 },
      { c: 'brown', d: 12, path: [[659, 302], [640, 312], [618, 327], [603, 350], [599, 366], [606, 404], [627, 430], [657, 445], [708, 448]] },
      { c: 'brown', d: 12, path: [[757, 430], [780, 408], [793, 394]] }] },
    { title: 'Add his ears, trunk, legs and tail', find: [['brown', 584, 225, 935, 548]] },
    { title: 'Add the tusks', find: [['black', 455, 345, 590, 400], ['black', 750, 335, 915, 400]] },
    { title: 'Add the eyes and toenails', find: [['black', ...ALL]] },
    { title: 'Add the grass', find: [['green', ...ALL]] }
  ],
  'hard-09-seal-and-pup': [
    { title: 'Draw the waves', find: [['blue', ...ALL]] },
    { title: 'Draw the mother seal\'s body', find: [['brown', 70, 150, 810, 415]] },
    { title: 'Add her tail flippers', find: [['brown', 70, 240, 210, 405]] },
    { title: 'Add her front flipper', find: [['brown', 455, 310, 600, 415], ['black', 465, 350, 540, 415]] },
    { title: 'Add her face', find: [['black', 600, 170, 815, 290]] },
    { title: 'Draw the pup\'s body', find: [['brown', 360, 390, 885, 590]] },
    { title: 'Add the pup\'s tail flippers', find: [['brown', 355, 455, 465, 580]] },
    { title: 'Add the pup\'s front flipper', find: [['brown', 640, 505, 750, 592], ['black', 645, 525, 705, 585]] },
    { title: 'Add the pup\'s face', find: [['black', ...ALL]] },
    { title: 'Draw the rocks and the sand', find: [['brown', 60, 590, 940, 695]] }
  ],
  'hard-10-monkeys-in-the-trees': [
    // the trunk, both branches and the hanging monkey's tail are one joined brown line: paths keep each edge apart
    { title: 'Draw the tree trunk', find: [['brown', 85, 150, 240, 700],
      { c: 'brown', path: [[253, 180], [247, 210], [251, 238]], d: 14 },
      { c: 'brown', path: [[260, 299], [232, 360], [219, 427], [223, 505]], d: 14 },
      { c: 'brown', path: [[264, 590], [264, 631], [290, 680]], d: 14 }] },
    { title: 'Add the top branch', find: [
      { c: 'brown', path: [[257, 237], [288, 216], [357, 182], [410, 155], [590, 130]], d: 14 },
      { c: 'brown', path: [[590, 130], [663, 122], [734, 126], [774, 125], [870, 126], [890, 150], [860, 160], [792, 164], [740, 164], [670, 164], [607, 164], [582, 166]], d: 10 },
      { c: 'brown', path: [[582, 166], [381, 209], [260, 299]], d: 14 }] },
    { title: 'Add the bottom branch', find: [['brown', 270, 520, 900, 580],
      { c: 'brown', path: [[223, 514], [285, 535], [345, 536]], d: 14 },
      { c: 'brown', path: [[301, 569], [264, 586]], d: 14 }] },
    { title: 'Draw the leaves at the top', find: [['green', 80, 45, 420, 225]] },
    { title: 'Add the vines', find: [['green', 330, 185, 560, 325], ['green', 480, 560, 785, 690]] },
    { title: 'Draw the sitting monkey', find: [['brown', 240, 320, 505, 555]] },
    { title: 'Draw the swinging monkey', find: [['brown', 575, 95, 805, 445]] },
    { title: 'Add the banana', find: [['gold', ...ALL]] },
    { title: 'Add the monkeys\' faces', find: [['black', ...ALL]] },
    { title: 'Add the leafy bush', find: [['green', ...ALL]] }
  ]
};
