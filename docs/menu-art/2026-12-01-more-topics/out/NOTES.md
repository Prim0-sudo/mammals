# Mammals More Topics tile

The final illustration was made with built-in ImageGen using the three supplied references, then resized from 1562 × 1007 to 1360 × 877 with its transparent alpha channel preserved. The contact sheet shows dark green `#1d4a35` on the left and cream `#fbf3dc` on the right.

Both 200 px previews read **LUDIMI**. The two I stems share the same general shape and have hand-painted variations in their leaves and flowers. The squirrel has both hind feet on the perch and holds the acorn in its forepaws, with the far forepaw partly hidden by the acorn. The hedgehog has a pointed snout and visible spines.

## ImageGen prompt

```text
Use case: precise-object-edit.
Asset: Mammals Home “More Topics” game menu tile, a transparent standalone illustration in a wide 1360:877 frame.
Use the first attached image (Plants) as the composition and lettering master. Closely retain its silhouette, layout, letter shapes, folded map, painted paper, golden borders, green hills and tiny evergreen trees, two red pins, rich green leaves, and cream/yellow/pink flowers. The second image (Insects) shows how small the theme creatures should be and is the visual example of a soft, localized warm golden glow. The third image (Mammals Learn) supplies the model for the Eurasian red squirrel, lobed oak leaves, acorns, and warm naturalist watercolor with fine brown ink. Use only the map layout from the first image.
The only text is “LUDIMI”, spelled L–U–D–I–M–I, exactly six large and readily separated capitals in one horizontal row. Build the glyphs with the same intertwining vines and woody twigs as the Plants master. Match the two narrow straight vertical I stems to each other and keep their silhouettes distinguishable from the M, whose central valley is distinct. Keep the rounded D clearly open in its center. Retain the large readable scale at a 200 px thumbnail.
Sit one very small red squirrel atop the first L, perched on its upper leaf-and-twig cluster. Make it an anatomically correct miniature like the third reference: two front paws holding a single little acorn, two separate rear feet on the perch, tufted ears, cream underside and a bushy raised tail. At the lower right corner, a small European hedgehog with a pointed pale snout, dark nose, and fine short brown spines peeks from between oak leaves at the outside of the map. The creatures are minor accents, comparable to the insects in the second reference. Keep them clear of the glyphs and preserve their silhouettes, with a small top and side margin. Mix a few lobed oak leaves and small acorns in with the existing leaf shapes and little flowers.
Replace the dashed trail with a winding series of tiny ochre paw prints, each with a distinct pad and toe marks, following the same course between the two red map pins. The map is slightly open with four accordion panels and two small, unlettered compass stars as in the Plants master.
Use genuine transparent alpha throughout the background and corners, also in open spaces between the objects. The only translucent background effect should be a very subtle, soft warm glow immediately behind the letters, fading smoothly to zero. Clean painted edges, no white matte, no halo around the map and leaves, no checkerboard, no backdrop, and no other text, numerals, insects or signatures.
```

## Glow refinement prompt

```text
Use case: lighting-weather. Refine the transparency of this existing Mammals “More Topics” illustration. Preserve the artwork, arrangement, scale, and placement exactly from input 1, the edit target: six large twisted-vine capitals reading “LUDIMI” (L–U–D–I–M–I), little red squirrel with a bushy tail holding an acorn on the first L, little pointed-snouted hedgehog at the lower right, lobed oak leaves, acorns, flowers, an accordion-fold landscape map, two red pins and a winding paw-print trail. Preserve the artwork’s naturalist watercolor, colors, and fine details. Keep both of the I stems similarly slim and readable. No other text.
Change only the background effect. On a dark green compositing background, the current glow reads as a broad whitish haze, most visibly in the center of the U and D. Replace it with a much fainter, smoothly fading warm golden glow immediately behind the letter cluster, so a dark green background still shows through almost entirely in the negative space, including the counters, and the leaf, squirrel, hedgehog, and map edges remain clean. The glow should be warm golden at very low alpha. Keep true zero-alpha clear space beyond the localized glow. No solid fill, no pale matte, no white, grey or bright-yellow edge fringe. Maintain the exact wide framing and keep all content fully in frame.
```

## Alpha cleanup prompt

```text
Use case: background-extraction. Make a precise alpha-only cleanup of this Mammals “More Topics” illustration. The attached artwork is the edit target. Preserve the six large twisted-vine capitals spelling exactly “LUDIMI”, the matching narrow I stems, every leaf and acorn, the squirrel on the first L, the small hedgehog at the bottom right, the map, both red pins, and the paw-print trail. Keep the same watercolor brushwork, color, placement, and wide, uncropped framing. Keep the squirrel's two little hind feet, two forepaws around an acorn, and bushy tail legible. No new objects or text.
Ensure the outer background and all four corners are entirely clear, with alpha exactly zero. Cut out the background all the way up to clean painted edges on the map and surrounding foliage, and preserve delicate antialiasing on the actual art. The sole allowed atmospheric effect is a very subtle warm honey-gold translucent glow in a tight band directly behind the vine-letter row. The glow should tint both dark green and cream very slightly toward warm golden yellow. It should be smooth and nearly transparent, with only 5 to 10 percent opacity at its strongest and a soft, rapid fade into entirely clear pixels. Avoid opaque background color, olive or gray haze, speckles and residual border alpha.
```
