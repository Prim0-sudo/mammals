"""Writes the six Codex craft briefs (one craft per batch) for the Mammals Crafts section."""
import pathlib

HERE = pathlib.Path(__file__).parent / "2026-11-30-crafts"
HEAD = """# Codex brief: Mammals craft paintings, batch {n} of 6: {name} (6 pictures)

Mammal Discovery Club (ages 4 to 7, UK) has a Crafts section: real mammal crafts for home or class, shown one step at a time. This batch is one craft: a picture of the finished craft and one picture for each of its 5 steps. You make the artwork only; Claude converts and wires it in.

## Style
- Match `reference/card-crafts.png` (the app's Crafts folder card) and `reference/insects-ladybug-step-1.png` (a craft step from our sister app): soft painted look, fine warm-brown edges, gentle paper and paint texture, warm light from the top left.
- The craft must look **child-made**: real paper plates, card, paper strips, paint and glue, a little wobbly and charming, not shop-bought. Pen marks are simple and bold, like a 5-year-old would draw.
- The same craft must look the same from step to step (same plate, same colours, same paper), so make the six pictures in order, each one building on the last.

## Rules for every picture
- Landscape **1536 x 1024** PNG with **real transparent alpha**. The craft centred with a clear margin all round. Standard quality, one attempt each; redo only if clearly wrong.
- No background, table, floor, glow, haze, shadow halo or coloured fog: the edge of every object is clean against transparency.
- No text, letters, numbers, labels, arrows, logos or watermarks.
- **No hands, children or people**{hands}. Tools (child's safety scissors with blue handles, a glue stick, a brush, a paint pot, a pen) may lie beside the craft.
- The science must be right (see each picture).

## Delivery
Write only inside `batch-{n}/` in this folder: the six PNGs with the exact names below, `contact-sheet.png` (all six with their file names), and `notes.txt` (anything you are unhappy with). Do not change any other file, and do not commit.

## The pictures

"""

CRAFTS = [
    ("paper-plate-lion", "Paper plate lion", "", [
        ("", "The finished craft: a paper plate painted yellow, a thick ring of orange and brown paper strips glued all round its edge as a mane, two round black eyes, a black triangle nose, a simple smiling mouth and three thin black whisker lines on each cheek, drawn in pen. It is a male lion (big mane)."),
        ("1", "A plain white paper plate, face up, half painted yellow with wet paint; a brush with yellow paint and an open pot of yellow paint beside it."),
        ("2", "The dry yellow plate on one side. Beside it a small sheet of orange paper and a small sheet of brown paper, each with some strips already cut, a loose pile of about twelve orange and brown paper strips, and child's scissors."),
        ("3", "The yellow plate with orange and brown paper strips glued all round its edge, sticking outwards like a mane, the colours mixed; a glue stick beside it. No face yet."),
        ("4", "The same maned plate with a face drawn in black pen in the middle: two round eyes, a triangle nose and a smiling mouth. No whiskers yet. A black pen beside it."),
        ("5", "The same lion with three thin whisker lines added on each cheek; the black pen beside it. This is the finished lion."),
    ]),
    ("tube-rabbit", "Cardboard tube rabbit", "", [
        ("", "The finished craft: a cardboard toilet-roll tube standing upright, wrapped in white paper, two long white paper ears with pink middles glued inside the top, a pen face with two eyes, a small pink nose and long whiskers, and a round cotton wool tail on the back peeping out at one side."),
        ("1", "A plain brown cardboard tube standing upright, half wrapped in a sheet of white paper, the rest of the sheet curling off one side; a glue stick beside it."),
        ("2", "The tube now fully wrapped in white paper. Beside it a white paper sheet with two long ear shapes cut out of it, the two long ears lying next to it, and child's scissors."),
        ("3", "The wrapped tube with the two long ears glued inside the top rim, standing up tall; a glue stick beside it. No face yet."),
        ("4", "The same rabbit with a face drawn in pen: two eyes, a small pink nose and long whiskers either side; a pen beside it."),
        ("5", "The same rabbit turned a little so a round fluffy cotton wool tail glued low on its back shows at one side; one cotton wool ball lying beside it. Finished."),
    ]),
    ("paper-plate-hedgehog", "Paper plate hedgehog", "", [
        ("", "The finished craft: a paper plate folded in half and standing on its fold like a half-moon, the round edge painted brown with lots of thin pointed brown paper spines glued along it, and at one pointed end a black eye and a little round black nose."),
        ("1", "A white paper plate folded in half into a half-moon shape, standing on its straight folded edge, with a clear crease."),
        ("2", "The folded plate with its round top half painted brown (wet paint); a brush with brown paint and a pot of brown paint beside it."),
        ("3", "The folded plate with the brown edge dry. Beside it a sheet of brown paper with some thin pointed triangle strips cut from it, a small pile of thin pointed brown spines, and child's scissors."),
        ("4", "The same plate with the thin pointed brown spines glued all along the round edge, pointing outwards and backwards; a glue stick beside it. No face yet."),
        ("5", "The same hedgehog with a round black eye and a little round black nose drawn at one pointed end; a black pen beside it. Finished."),
    ]),
    ("kangaroo-pouch", "Kangaroo with a pocket pouch", "", [
        ("", "The finished craft: a flat cut-out kangaroo of brown card standing side-on, with long back legs, short front arms, big upright ears and a long thick tail touching the ground; a small half-circle brown paper pouch glued on its tummy, open at the top, with a tiny cut-out paper joey peeping out of it (head and front paws showing). Simple pen eye and nose."),
        ("1", "A sheet of brown card with a big kangaroo drawn on it in black pen (outline only): side-on, long back legs, short front arms, big ears and a long thick tail; a black pen beside it."),
        ("2", "The kangaroo cut out of the brown card, lying flat, the leftover sheet with the kangaroo-shaped hole lying behind it; child's scissors."),
        ("3", "The cut-out kangaroo, and beside it a small piece of lighter brown paper with a half circle cut from it, the half-circle pouch next to it, and child's scissors."),
        ("4", "The kangaroo with the half-circle pouch glued on its tummy, straight edge at the top and slightly open; a glue stick beside it. No joey yet."),
        ("5", "The same kangaroo with a tiny cut-out paper joey sitting in the pouch, its head and front paws peeping out of the top. Finished."),
    ]),
    ("paper-whale", "Spouting paper whale", "", [
        ("", "The finished craft: a blue paper whale seen side-on with a rounded head, a tail fluke and a flipper, a simple pen eye and smile, and thin curly white paper strips glued on top of its head rising up and falling like a fountain spout from the blowhole. Under the whale a short strip of wavy darker blue paper as the sea."),
        ("1", "A sheet of blue paper folded in half, lying flat with the fold at the bottom, with half a whale shape drawn in pen against the fold; a pen beside it."),
        ("2", "The whale cut out and opened up flat, a crease line along the middle of its body, the scrap blue paper beside it; child's scissors."),
        ("3", "The opened blue whale with a round eye and a smile drawn on its head; a black pen beside it."),
        ("4", "The same whale with thin curly white paper strips glued on top of its head, rising up and falling like a spout; a few spare white strips and a glue stick beside it."),
        ("5", "The finished whale on a short strip of wavy darker blue paper sea, its white paper spout rising from the top of its head, tail curved up as if about to dive."),
    ]),
    ("sock-elephant", "Elephant trunk puppet",
     " except as allowed in this batch: the puppet is a sock worn on a hand and forearm, so a sock-covered forearm is fine, but no bare skin, fingers or face may show; only the sock and a striped jumper cuff at the bottom edge", [
        ("", "The finished puppet: an old plain grey sock worn on a hand and forearm, held up at an angle like a trunk curving upward at the tip; two big round grey card ears glued on the sides near the wrist end; two googly eyes above the ears. The bottom of the sock disappears into a striped jumper cuff at the edge of the picture."),
        ("1", "A plain grey sock worn over a hand and forearm, angled like a trunk, toe end raised; only the sock and a striped jumper cuff at the bottom edge show."),
        ("2", "A sheet of grey card with two big round ear shapes cut out of it, the two round ears lying beside it, and child's scissors. No sock in this picture."),
        ("3", "The grey sock worn as the trunk, with the two big round grey card ears glued on its sides near the wrist end; a glue stick beside it. No eyes yet."),
        ("4", "The same puppet with two googly eyes glued above the ears."),
        ("5", "The finished puppet with its trunk swung up high and curled at the tip, as if waving; same ears and eyes."),
    ]),
]

for n, (cid, name, hands, pics) in enumerate(CRAFTS, 1):
    out = HEAD.format(n=n, name=name, hands=hands)
    for step, desc in pics:
        fn = f"{cid}-v1.png" if not step else f"{cid}-step-{step}-v1.png"
        out += f"- **{fn}**: {desc}\n"
    (HERE / f"BRIEF-batch-{n}.md").write_text(out, encoding="utf-8")
    (HERE / f"batch-{n}").mkdir(exist_ok=True)
print("6 briefs written")
