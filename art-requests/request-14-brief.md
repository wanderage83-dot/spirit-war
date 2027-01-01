# Request 14 — Action frames for the undead (Ghost King) soldiers

Same job as Request 13, for the four undead soldier types the enemy Ghost King army uses. Partial deliveries are fine; anything missing keeps the current still image.

## Rules (all sheets)
- Attach the existing undead soldier image **in the same direction**: `characters/soldier-gui/<type>/<dir>.webp` (raw PNGs in `characters/soldier-gui/raw/gui-<type>-<dir>.png`). Same skull face, rags, rusted armor, weapon, colours and chibi SD proportions.
- Style: cute SD anime illustration, dark-brown outlines, soft cel shading, gloomy undead palette (ash grey, bone, faded purple). No pixel art, no 3D, no photo style, no gore.
- Transparent background (or plain white). No shadow, ground, text, frame, motion lines or glow.
- One horizontal row, equal-width cells. **Same ground line, same foot position and same body size in every cell**; only body pose and weapon move. Leave room so weapon tips, feet and hooves are not cropped.
- 45° diagonal view from slightly above. **Never mirror**: the weapon stays in the same hand as the attachment.
- Directions: fr (front-right), fl (front-left), br (back-right), bl (back-left).

## Part 1 — Attack, 3 frames, 16 sheets (do this first)
Frames: 1 wind-up (weapon drawn back), 2 strike at full extension, 3 follow-through.

| type | motion |
|---|---|
| shield | shield pushed forward, rusty sword chop |
| spear | pull back, long thrust |
| bow | draw, release, lower bow |
| horse | undead rider swings lance, skeletal horse lifts forelegs slightly |

Save as `gui-<type>-<dir>-attack.png` (e.g. `gui-spear-fl-attack.png`).

## Part 2 — Walk, 4 frames, 16 sheets
Frames: right foot forward, feet together, left foot forward, feet together (horse: four-leg walk). A slightly stiff, shambling undead gait is good, but keep it readable. Save as `gui-<type>-<dir>-walk.png`.

## Prompt (one attachment per sheet)
> A {N}-frame {ACTION} animation sheet of the same undead soldier as the attached image, facing the same direction as the attachment. {N} poses side by side in equal cells, left to right: {POSES}. Same character size, same ground line and same foot position in every cell; only the body and weapon move. Same skull face, rags, armor, weapon, colors and cute chibi SD proportions as the reference; the weapon stays in the same hand (do not mirror). If it rides a horse, the whole horse is visible. Clean dark-brown outlines, soft cel shading, anime illustration (not pixel art), no gore. Transparent background, no shadow, no ground, no motion lines, no text, nothing cropped.

- attack: N=3, ACTION=attack, POSES=`wind-up with the weapon drawn back, the strike at full extension, follow-through`
- walk: N=4, ACTION=walk cycle, POSES=`right foot forward, feet together, left foot forward, feet together`

## Delivery
Put the PNGs in `art-requests/request-14-gui-actions/` on a branch and push. Order: Part 1 (16) → Part 2 (16), starting with `gui-shield-fr-attack.png`.
