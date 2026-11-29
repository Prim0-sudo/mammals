# Landing animation plan (29 November 2026)

Why the last scenes looked laggy: the computer was not dropping frames (a steady 240 fps on the owner's PC). The animals themselves were choppy:
- Each walker had only 8 drawings, cross-faded about 12 times a second while its body glided smoothly along the path. That reads as stuttering and skating.
- The standing animals jumped between 4 to 6 poses with fades instead of moving.
- The zebra was drawn at 85% of the elephant's width, and the warthog at 60%.

## The plan for the chosen scene
1. **Redraw every animal from scratch with twice as many frames.** Delete the old images.
   - Walk cycles go to 16 frames.
   - Idle loops (trunk, ears, drinking, grazing) go to 12 to 16 frames with real in-between poses.
   - Each animal is painted as one strip so every frame is the same individual at the same size.
2. **Small and true to size.** The owner's call: draw the animals as small as they can be while still easy to recognise. Our Town and the insects in the Plants and Insects apps look good partly because they are small. On a 1366-wide PC the elephant is about 8 to 9% of the screen width, the zebra about 60% of the elephant and the warthog about 40%. A scene full of small animals feels lively rather than empty. Sprites are painted at about twice their on-screen size, not larger. The owner confirmed (29 November) that they need not be as small as Our Town: keep the elephant at about 8 to 9%.
3. **Clean frame steps, no fades.** Frames switch at about 20 a second, the way game sprites do. Each animal uses one picture strip, not many stacked pictures.
4. **No sliding feet.** Walking speed is set from the stride: one cycle moves the animal exactly one stride along the road.
5. **Smooth on school tablets.** Movement uses GPU transforms only, never page layout. Nothing is masked or blurred. Everything stops while the tab is hidden.
6. **The jeep (ideas 1 and 2).** It is a rigid shape, so it moves perfectly smoothly:
   - it drives in, slows and stops with a small bounce;
   - the child lifts the camera and there is a soft white flash;
   - it waits a moment, then drives off;
   - the animals cross the road while it is stopped.
   - Wheels turn with a 4-frame loop, and the body bobs slightly on the road.
7. **Reduced motion.** Everything stands still in a nice pose.
8. **Effects made for this scene.** Small CSS touches are welcome, but they must be the savanna's own, never copied from another app:
   - dust puffs at the walkers' hooves and behind the jeep's wheels;
   - slow light glints and a ripple on the water;
   - a faint heat shimmer;
   - the camera flash.
   Each is placed on the painting, in layer coordinates, not pinned to fixed screen spots.
