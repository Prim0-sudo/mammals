# Layout guide for the safari landing, half size (1672 x 941). Layer coordinates are twice these.
from PIL import Image, ImageDraw
W, H = 1672, 941
im = Image.new("RGB", (W, H), (214, 178, 70))
d = ImageDraw.Draw(im)
# Road centre line (half-size), about 90 px wide here (180 in the layer).
road = [(-20, 862), (300, 822), (700, 792), (1100, 772), (1400, 750), (1700, 705)]
d.line(road, fill=(176, 120, 70), width=90, joint="curve")
d.line(road, fill=(120, 70, 30), width=2)
# Waterhole, upper left, running off the left edge.
d.polygon([(0, 150), (180, 140), (330, 170), (390, 225), (330, 268), (200, 278), (0, 272)], fill=(60, 140, 220))
# Quiet zones: title and button.
d.rectangle([337, 282, 1337, 386], outline=(255, 255, 255), width=3)
d.rectangle([718, 464, 950, 717], outline=(255, 255, 255), width=3)
d.text((345, 288), "QUIET: title", fill=(255, 255, 255))
d.text((724, 470), "QUIET: button", fill=(255, 255, 255))
# Painted acacia trees (green): trunk base dots, crown circles.
for (x, y, r) in [(280, 620, 95), (1530, 450, 80)]:
    d.ellipse([x - r, y - 150 - r * 0.45, x + r, y - 150 + r * 0.45], outline=(30, 120, 40), width=3)
    d.line([(x, y), (x, y - 150)], fill=(90, 60, 30), width=4)
    d.ellipse([x - 4, y - 4, x + 4, y + 4], fill=(30, 120, 40))
# Animal and jeep spots (red): leave plain grass or bank there; the app adds them later.
spots = {"elephant": (450, 235), "calf": (520, 240), "giraffe A": (330, 640), "giraffe B": (420, 650),
         "rhino": (1420, 200), "jeep stop": (1400, 760), "zebras/warthog walk the road": (600, 805)}
for name, (x, y) in spots.items():
    d.ellipse([x - 6, y - 6, x + 6, y + 6], outline=(220, 30, 30), width=3)
    d.text((x + 9, y - 6), name, fill=(150, 0, 0))
# Portrait screens show only this strip.
d.rectangle([1106, 0, 1548, H - 1], outline=(80, 80, 255), width=2)
d.text((1112, 6), "portrait view", fill=(40, 40, 200))
im.save("layout-guide.png")
