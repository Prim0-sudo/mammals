# Bat or bird? Image generation prompts

Every call used the built-in image generation tool with `transparent_background: true`. The delivered cutouts were centred and resampled to 1024 × 1024 RGBA PNG.

## `bat-fur.png`

### Initial generation (delivered)

Reference image — `docs/lookalikes/lesson-1-dolphin-shark/art/contact-sheet.png`.

```text
Use case: scientific-educational
Asset type: bat-fur, a single transparent 1024 × 1024 PNG cutout for the Bat or Bird lesson, ages 4–7.
Input image: the dolphin and shark contact sheet is a finish and scale reference only. Make one image and use the softly rounded skin cutout as the framing model.
Photograph at macro scale only the short, soft, dense brown dorsal fur of a common pipistrelle (Pipistrellus pipistrellus). Fine individual hairs and subtle warm brown variation should be visible in the sharp centre, naturally following the lie of the coat. A low oval organic patch with all edges softly fading into actual transparency, centred and about 85% of the square along its longer side. Soft directional studio light, realistic natural textures, gentle depth of field, readable at 120 pixels. No head, eyes, limbs, bare skin, separate tufts, props, text, border, drawn marks, matte, halo or shadow. True alpha zero outside the fur.
```

## `robin-feathers.png`

### Initial generation (delivered)

Reference images, in input order — `assets/topics/mammals/vocabulary/robin.png`, `docs/lookalikes/lesson-1-dolphin-shark/art/contact-sheet.png`.

```text
Use case: scientific-educational
Asset type: robin-feathers, a single macro cutout.
One photorealistic studio cutout for the Bat or Bird lesson, ages 4–7. Square PNG with genuine transparent background and fully transparent space around the subject. Centre subject at 85% along the longest dimension with comfortable padding and no clipped details. Natural colour and sheen, soft directional studio light, gentle depth of field, crisp detail on the clue and a clear thumbnail at 120 px. No human expression, text, labels, arrows, artificial outlines, flat matte, halo, drop shadow, or extras. The robin reference is for species and plumage palette only. The dolphin and shark contact sheet is for cutout finish only. Show only a close macro patch where the natural orange-red breast feathers of a European robin (Erithacus rubecula) meet the soft slate-grey feathers at the breast edge. Small overlapping contour feathers with individually visible fine barbs, vivid rust-orange occupying most of the patch and a clear slate-grey margin sweeping down one side. No bird silhouette, face, wings, or detached feathers. A low organic rounded patch with feathered edges fading gently into actual transparency, with feather barb detail tack-sharp across the colour transition.
```

## `bat-wing-xray.png`

### Initial generation

Reference image — `docs/lookalikes/lesson-1-dolphin-shark/art/child-hand-xray.png`.

```text
Use case: scientific-educational
Asset type: bat-wing-xray, a single 1024 × 1024 transparent PNG.
Input image: child-hand X-ray is solely a radiographic film, framing, and diagonal orientation reference. Depict the anatomy of one common pipistrelle's spread wing only.
A realistic monochrome medical radiograph on one opaque landscape 4:3 blue-black film with subtly rounded corners. The plate is centred, approximately 85% of the square's width, with true transparent alpha outside all four edges. White bone shafts with translucent grey ends and subtle internal structure. Faint smoky grey wing membrane connects the fingers and trails back to the hind leg at the wing root. Shoulder and elbow at lower left, forearm runs up and right toward wrist, digit tips fan along the upper and right edge as in the child hand orientation. The short upper arm humerus links shoulder and elbow, a long strong radius links elbow and wrist. From the same compact wrist, show exactly five separately traceable digits: four extra-long, slender articulated finger rays that fan across the membrane to the wing edge, and one very short free thumb with a curved claw, projecting down-right at the leading margin immediately beside the wrist. Four long rays from distinct origins, never fork or intersect. Natural chiropteran proportions: digit III reaches the far wingtip and digits IV and V support the trailing membrane. Make the distinction between the tiny exposed thumb and four long fingers unmistakable at small size. Retain enough framing to see the full wing without cutting off any digit. Plain medical film, no head, torso, labels, letters, borders, markers, arrows, halos, or shadows.
```

### Regeneration

Reference image — `docs/lookalikes/lesson-1-dolphin-shark/art/child-hand-xray.png`.

```text
Use case: scientific-educational
Asset type: one isolated simulated X-ray of a fully opened common pipistrelle wing, in a square transparent PNG.
Reference image is the look of the film and its lower-left-to-upper-right direction only. Anatomically faithful, clean medical radiography, white bones with a subtle light grey halo inside ONE dark blue-black opaque landscape 4:3 film with softly rounded corners, true alpha zero outside the plate. Wing root at lower left, one short humerus meeting a long radius at the elbow, then a compact wrist in the centre. From that wrist exactly four distinct, slim, jointed finger rays support the spread membrane that fills the RIGHT side of the film: the index ray angled up-right near the leading edge, the longest middle ray to the top-right wingtip, then two rays fanning progressively downward/right to the scalloped trailing edge. Four long rays, each separately traceable, without claws or branches. The short thumb is on the OPPOSITE side of the wrist from the membrane: an obvious tiny hooked free claw pointing UP-LEFT into empty dark film, completely outside the grey wing skin. The skin begins below/right of the short free thumb, subtly translucent grey between the four fingers and stretching back to the small hindleg near the wing root. All fingertips inside the plate. Aim for a natural hand-like fan and keep the four long rays and the tiny thumb legible in a teaching comparison at 120 pixels. No text, graphic marks, adornment, exterior rim, matte, or drop shadow.
```

### Follow-up edit (delivered)

Reference image — generated `bat-wing-xray` regeneration.

```text
Use case: precise-object-edit
Asset type: bat-wing-xray, a single radiograph-style wing teaching visual on transparent alpha.
The supplied radiograph is the edit target. Keep this single blue-black rounded film and the existing white skeletal structure, the same four separately traceable long rays, the small free clawed thumb sticking to the upper left of the wrist, the arm, and the membrane connected to the foot. Retouch only the tips of the long fingers inside the extended membrane. The tapers of all four long digits should end in smooth little rounded bony tips under the skin, with no hooked nail or claw visible on them. Preserve the thumb claw as the only claw on the hand, and preserve the claws on the rear foot. Keep the same natural X-ray tonality, exact wing orientation and framing, and fully transparent space beyond the rounded film. All digits and the full film stay within frame. No graphic marks, text, new anatomy, borders, matte or shadow.
```

## `bird-wing-xray.png`

### Initial generation (delivered)

Reference image — `docs/lookalikes/lesson-1-dolphin-shark/art/child-hand-xray.png`.

```text
Use case: scientific-educational
Asset type: bird-wing-xray, one 1024 × 1024 transparent PNG for the Bat or Bird lesson.
The child-hand radiograph is the film and lighting reference only. A real medical radiography look for one open wing of a European robin (Erithacus rubecula), displayed on a single opaque 4:3 blue-black landscape film with subtly rounded corners, centred at about 85% of the square width, genuine transparency outside the film. Angle wing root at lower left and wingtip at upper right. High-contrast white bone with realistic internal detail. Make the single humerus connect to the elbow, then clearly show both the slender radius and slightly broader ulna running separately and roughly parallel between the same elbow and wrist. After the wrist the fused short avian hand (carpometacarpus) and the tiny closely grouped reduced finger bones end close to the wrist, well before the outer feather tips. Three small avian digits, no long fingers, no finger bones in feathers, and no bat-style membrane. Many gently overlapping tapered flight feathers are faint grey silhouettes, with the secondary feathers rooted along the forearm and the primaries rooted at the short hand. Give the faint feather vanes a readable feathered edge without making them as bright as the bones. Keep the entire wing inside the film. No body, extra wings, labels, text, markers, graphics, exterior matte or shadow.
```

## `bat-teeth.png`

### Initial generation (delivered)

```text
Use case: scientific-educational
Asset type: bat-teeth, one head-and-shoulders cutout.
One photorealistic studio cutout for the Bat or Bird lesson, ages 4–7. Square PNG with genuine transparent background and fully transparent space around the subject. Centre subject at 85% along the longest dimension with comfortable padding and no clipped details. Natural colour and sheen, soft directional studio light, gentle depth of field, crisp detail on the clue and a clear thumbnail at 120 px. No human expression, text, labels, arrows, artificial outlines, flat matte, halo, drop shadow, or extras. Photograph the face of a common pipistrelle (Pipistrellus pipistrellus), with its characteristic fine warm brown fur, short dark blunt muzzle, small glossy eyes, relatively short rounded triangular ears and small tragus. Three-quarter view at the bat's eye level. Natural relaxed expression, the mouth modestly ajar in a small calm squeak, just open enough to see several genuinely tiny clean ivory teeth with pointed canines. Sharp focus specifically on the little teeth and muzzle, all facial anatomy in proportion. Avoid exaggerated fangs, wide gape, human grin, snarling, blood, or a human-like face. Show just the head and a little chest, which fades softly into the transparent canvas with no straight crop; natural silhouette around both ears. No visible wings, prey or scenery.
```

## `robin-beak.png`

### Initial generation (delivered)

Reference image — `assets/topics/mammals/vocabulary/robin.png`.

```text
Use case: scientific-educational
Asset type: robin-beak, one side-profile head cutout.
One photorealistic studio cutout for the Bat or Bird lesson, ages 4–7. Square PNG with genuine transparent background and fully transparent space around the subject. Centre subject at 85% along the longest dimension with comfortable padding and no clipped details. Natural colour and sheen, soft directional studio light, gentle depth of field, crisp detail on the clue and a clear thumbnail at 120 px. No human expression, text, labels, arrows, artificial outlines, flat matte, halo, drop shadow, or extras. Use the robin reference only for identity and plumage. Make a true side-profile close studio photograph of a European robin (Erithacus rubecula), looking left so it faces into the comparison. Reproduce the species' warm orange-red face and bib, a slate grey border, olive-brown crown and one dark round eye. Its fine, pointed dark upper and lower bill are slightly parted with a slim clear gap, in sharp focus; the edges and interior are entirely smooth and toothless. Calm posture, bright natural eye, realistic feather barbs. Only the head and upper breast, no legs, props, or background. Define the natural head silhouette while softly fading the cropped neck and chest into actual transparent alpha. No drawing, labels or markings.
```

## `bat-pup-mum.png`

### Initial generation

```text
Use case: scientific-educational
Asset type: bat-pup-mum, one mother-and-pup photograph on transparent alpha.
One photorealistic studio cutout for the Bat or Bird lesson, ages 4–7. Square PNG with genuine transparent background and fully transparent space around the subject. Centre subject at 85% along the longest dimension with comfortable padding and no clipped details. Natural colour and sheen, soft directional studio light, gentle depth of field, crisp detail on the clue and a clear thumbnail at 120 px. No human expression, text, labels, arrows, artificial outlines, flat matte, halo, drop shadow, or extras. A common pipistrelle mother, Pipistrellus pipistrellus, in her natural upside-down roosting posture with her two rear feet at top and her little brown face at bottom. Show both together from a gentle three-quarter front view, with just the animals isolated. Her dark wings are folded along her sides, leaving a clear view of one single tiny, nearly hairless, dusky-pink newborn pup held belly-to-belly against her front. The pup's folded newborn ears, small gripping paws and slender body make it unmistakably a baby bat. Its little muzzle is pressed against the mother's upper chest beside the shoulder where it is latched and suckling, and its face is visible in side profile. Her naturally folded wing lightly shelters the pup at one side. The adults and pup are right-sized in relation to one another. Naturalistic calm wildlife studio photo, fine brown adult fur and dark wing membrane, quiet and gentle. No dripping milk, props, debris, blood, other pups, or ground. No twig or bark in this picture.
```

### Regeneration

```text
Use case: scientific-educational
Asset type: bat-pup-mum, one realistic wildlife studio cutout.
One photorealistic studio cutout for the Bat or Bird lesson, ages 4–7. Square PNG with genuine transparent background and fully transparent space around the subject. Centre subject at 85% along the longest dimension with comfortable padding and no clipped details. Natural colour and sheen, soft directional studio light, gentle depth of field, crisp detail on the clue and a clear thumbnail at 120 px. No human expression, text, labels, arrows, artificial outlines, flat matte, halo, drop shadow, or extras. Show a small, compact common pipistrelle mother (Pipistrellus pipistrellus) hanging upside down from curled rear toes at the TOP of the image, her head and short ears at the BOTTOM, and her two dark wings folded along her sides. One small, nearly hairless dark pink bat pup hugs the mother's chest, belly to belly, with its own rump ABOVE its head. The pup's face appears in profile on the viewer's right, and is LOW in the picture, just above the mother's visible shoulder and immediately beside the base of her ear, under the fold of her armpit. Show its tiny muzzle touching the fur directly at this upper-chest attachment point, so it reads as nursing while both bats hang head-down. Two gripping paws visible, any other paws naturally occluded, and one folded infant ear. The pup is about a third as long as the mother's trunk. Keep a gentle, natural documentary feel with a small body and fine brown fur, folded wing texture and a calm dark eye. Only these two bats, no second pup, no branch, no backdrop, no blood, no visible milk drops.
```

### Follow-up edit (delivered)

Reference image — generated `bat-pup-mum` regeneration.

```text
Use case: precise-object-edit
Asset type: one finished transparent cutout, bat-pup-mum.
The input is the image to edit. Keep exactly the same calm mother common pipistrelle and her one small, nearly bare head-down pup gripping her chest and suckling next to her shoulder. Keep the wing folds, pose, skin, fur, scale relationship and lighting. Change only the framing: zoom OUT with ample genuine transparent space on all sides so the entire pair occupies at most 73% of the square's height, with at least 13% CLEAR TRANSPARENT MARGIN above the top of BOTH adult feet and below the bottom of her muzzle. Restore the small hooked tips of both adult rear feet with natural pipistrelle anatomy so their toes are complete in silhouette, locally detailed and curled inward. The whole of both feet must sit within the square, never touching or crossing any image edge. Plain true transparent alpha with no background, branch, shadows, vignette or props. Keep the pup's muzzle near the mother's ear in the lower section of the cutout. One output image only.
```

## `robin-eggs-nest.png`

### Initial generation (delivered)

```text
Use case: scientific-educational
Asset type: robin-eggs-nest, a single cutout of an occupied nest.
One photorealistic studio cutout for the Bat or Bird lesson, ages 4–7. Square PNG with genuine transparent background and fully transparent space around the subject. Centre subject at 85% along the longest dimension with comfortable padding and no clipped details. Natural colour and sheen, soft directional studio light, gentle depth of field, crisp detail on the clue and a clear thumbnail at 120 px. No human expression, text, labels, arrows, artificial outlines, flat matte, halo, drop shadow, or extras. Oblique studio macro photograph, looking slightly downward into a European robin's compact cup nest. The nest is made of soft moss, short dry blades of grass, fine rootlets and dry brown leaves, with a deeply cupped natural rim and a little moss on the exterior. Inside are EXACTLY FIVE separate small pale cream eggs naturally freckled with reddish-brown, especially at their blunt ends. All five have clear distinct contours and are easily counted, loosely arranged in a cluster without hiding one another. Pale cream shells and fine russet freckles, natural scale and sheen, dry leaves and soft strands of grass in sharp textures. Show the entire self-contained nest, a small natural cutout with an irregular organic edge against true transparency. No bird, chick, sixth egg, broken shell, ground, branch, décor, horizon, fake blue eggs, or text.
```

## `bat-ears.png`

### Initial generation (delivered)

Reference image — `assets/topics/mammals/vocabulary/brown-long-eared-bat.png`.

```text
Use case: scientific-educational
Asset type: bat-ears, a studio portrait cutout.
One photorealistic studio cutout for the Bat or Bird lesson, ages 4–7. Square PNG with genuine transparent background and fully transparent space around the subject. Centre subject at 85% along the longest dimension with comfortable padding and no clipped details. Natural colour and sheen, soft directional studio light, gentle depth of field, crisp detail on the clue and a clear thumbnail at 120 px. No human expression, text, labels, arrows, artificial outlines, flat matte, halo, drop shadow, or extras. Use the brown long-eared bat reference for species identity, lifelike ear anatomy, palette and texture. Photograph the head and shoulders only of one brown long-eared bat, Plecotus auritus, angled three-quarters toward the viewer and slightly to the right. Its two extraordinarily long, upright, softly pointed ears dominate the silhouette, with delicate natural veins, fine folds, and small inner tragi. Both ears and their full tips are sharp, proportional to this species, unobscured and separated by transparent space. Rounded short brown muzzle, small dark eyes, warm brown fur and neutral calm expression. The head's silhouette remains clear, and the shoulders and chest gently fade into true alpha with no hard straight crop. No spread wings or hands, props, text, or scenery.
```

## `robin-ears-hidden.png`

### Initial generation (delivered)

Reference image — `assets/topics/mammals/vocabulary/robin.png`.

```text
Use case: scientific-educational
Asset type: robin-ears-hidden, one close side-profile cutout.
One photorealistic studio cutout for the Bat or Bird lesson, ages 4–7. Square PNG with genuine transparent background and fully transparent space around the subject. Centre subject at 85% along the longest dimension with comfortable padding and no clipped details. Natural colour and sheen, soft directional studio light, gentle depth of field, crisp detail on the clue and a clear thumbnail at 120 px. No human expression, text, labels, arrows, artificial outlines, flat matte, halo, drop shadow, or extras. Match the species and palette of the supplied European robin photo. Show the head and upper chest of one European robin (Erithacus rubecula) in a calm left-facing side view at eye level, thin pointed dark beak CLOSED. Show the orange-red forehead, cheek and breast, grey bib border, olive-brown crown and one dark rounded eye. Keep the natural fine feather texture immediately behind and a little below the eye in sharp focus. The ear opening is completely hidden beneath those continuous smooth feathers, so there is no visible hole, bump, appendage, tuft or indentation. No arrow, circle, line, marker or mark of any kind. The intact crown and beak stay within frame, with the lower neck, back and upper breast subtly softer and gently fading to true transparent alpha without a straight crop. No props or separate wing.
```

## `bat-hanging.png`

### Initial generation

Reference image — generated `bat-teeth` initial image.

```text
Use case: scientific-educational
Asset type: bat-hanging, whole animal and one short bark piece as an isolated cutout.
One photorealistic studio cutout for the Bat or Bird lesson, ages 4–7. Square PNG with genuine transparent background and fully transparent space around the subject. Centre subject at 85% along the longest dimension with comfortable padding and no clipped details. Natural colour and sheen, soft directional studio light, gentle depth of field, crisp detail on the clue and a clear thumbnail at 120 px. No human expression, text, labels, arrows, artificial outlines, flat matte, halo, drop shadow, or extras. Reference image is for common pipistrelle fur and short ears only. Show the entire common pipistrelle (Pipistrellus pipistrellus) asleep in its natural roost posture, upside down. The animal hangs suspended by two rear feet alone, with small curved claws clearly curled over and gripping the underside edge of a short, narrow, horizontal rough brown bark fragment. The head is lowest and eyes are gently CLOSED. Its small short dark muzzle, short round-triangular ears, fine brown fur and natural dark folded wings are realistic. Both wings are folded close around its flanks, softly enveloping the body; small in scale and compact, with no spread wings. Show some off-centre frontal angle so the inverted head, clasp and wing folds read well at thumbnail size. Only the small bark strip and bat with comfortable margin above bark and below head. Plain alpha zero around both, no tree, trunk, wall, foliage, ground, drool, extras, or text.
```

### Follow-up edit (delivered)

Reference image — generated `bat-hanging` initial image.

```text
Use case: precise-object-edit
Asset type: bat-hanging, one transparent studio-photo cutout for a children's nature lesson.
The input is the image to edit. Change only the sleeping bat's mouth. Close it completely, hiding both ivory canines behind the lips, leaving a tiny natural closed mouth seam beneath the nostrils. No teeth or tongue should be visible. Keep the short blunt snout and its fur, both closed eyes, both ears, folded wings, two hind feet gripping the bark, and the single short rough bark strip exactly as shown. Maintain the same natural lighting, photorealism, centred scale, and genuine transparent background with no matte or shadow. Do not add text, frames, markings, a new pose or any objects.
```

## `robin-perching.png`

### Initial generation (delivered)

Reference image — `assets/topics/mammals/vocabulary/robin.png`.

```text
Use case: scientific-educational
Asset type: robin-perching, whole animal on a twig, one isolated cutout.
One photorealistic studio cutout for the Bat or Bird lesson, ages 4–7. Square PNG with genuine transparent background and fully transparent space around the subject. Centre subject at 85% along the longest dimension with comfortable padding and no clipped details. Natural colour and sheen, soft directional studio light, gentle depth of field, crisp detail on the clue and a clear thumbnail at 120 px. No human expression, text, labels, arrows, artificial outlines, flat matte, halo, drop shadow, or extras. Use the European robin reference for plumage and proportions. Show one whole European robin (Erithacus rubecula), facing left at a slight three-quarter angle, standing upright at rest on a single short thin horizontal twig. Natural orange-red face and bib, soft grey edge, olive-brown back, small pointed beak CLOSED, a white-grey lower belly and full unobstructed tail. Its visible eye is naturally HALF CLOSED in a calm, drowsy rest: show both the dark eye and the partially lowered eyelid. Show the bird's two pink-brown feet clearly gripping the twig, with the normal three forward toes curved around it and rear toe grasping opposite, naturally occluded where they wrap behind the twig. Twig thin enough to grasp and small compared with the bird, rough brown wood, simple straight piece and no forks, leaves, stump or background. Keep the whole figure and twig ends well inside the square and detached from the canvas edges. No unnatural eyebrows, human expressions, drawing or text.
```

## `flying-squirrel.png`

### Initial generation

```text
Use case: scientific-educational
Asset type: flying-squirrel, one whole animal cutout.
One photorealistic studio cutout for the Bat or Bird lesson, ages 4–7. Square PNG with genuine transparent background and fully transparent space around the subject. Centre subject at 85% along the longest dimension with comfortable padding and no clipped details. Natural colour and sheen, soft directional studio light, gentle depth of field, crisp detail on the clue and a clear thumbnail at 120 px. No human expression, text, labels, arrows, artificial outlines, flat matte, halo, drop shadow, or extras. Photorealistic natural history studio cutout of a single southern flying squirrel, Glaucomys volans, frozen in a steady glide. View from below and slightly off the front so the cream-white underside, grey-brown rim, cute but naturally proportioned pointed muzzle, small rounded ears, big dark eyes and the flat furry tail streaming aft all read together. Diagonal body orientation with head upper left and flattened tail trailing lower right. Its four distinct legs stretch wide, with one small natural squirrel paw at the end of each leg. The fur-covered patagium is one continuous lightly arched flap along each flank from foreleg to hindleg, stretched outward and taut like a little cape; the front and rear paws project beyond the skin. A shallow curved trailing edge and a cream fur texture, not bare leathery bat wings or feathers. Tail flattened like a broad rudder with fine fur and a somewhat tapered tip. Whole animal and all four paws and tail safely inside the frame. No flap motion, trails, branches, sky, shadow, props, or text.
```

### Follow-up edit (delivered)

Reference image — generated `flying-squirrel` initial image.

```text
Use case: precise-object-edit
Asset type: finished transparent studio wildlife cutout, flying-squirrel.
Edit the provided southern flying squirrel cutout. Keep the calm diagonal gliding pose from slightly below, four separate paws, large dark eyes, cream fur-covered skin between the foreleg and hindleg on each flank, charcoal-brown dorsal fur and camera angle. Refine only the features that need natural proportions and a clean silhouette. Replace the grey smudged fan beside the muzzle with completely transparent space and a few short, discrete, fine natural whisker hairs. Make the tail a slender, flattened, softly tapered furry rudder about half the breadth seen in the reference, still sweeping aft diagonally from behind the rump. The rump-to-tail transition should be anatomically natural. Keep each paw and tail tip in the frame with at least 8% clear transparent margin. true transparent alpha, no backdrop, matte, halo, outline, leaf, branch, shadow, motion trail, text, or other object. Make only one output picture.
```

