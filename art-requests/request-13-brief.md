# Request 13 — Action frames (attack / walk) for the battle sprites

The game shows each battle character as one still image and fakes motion in code. Please draw short animation sheets so units visibly swing, thrust, shoot and walk. Partial deliveries are fine; anything missing keeps the current look.

## Rules (all sheets)
- Attach the existing image of the same character **in the same direction** (paths below). Same face, hair, outfit, weapon, colours and chibi SD proportions.
- Style: cute SD anime illustration, dark-brown outlines, soft cel shading. No pixel art, no 3D, no photo style.
- Transparent background (or plain white). No shadow, ground, text, frame, motion lines or glow.
- One horizontal row, equal-width cells. **Same ground line, same foot position and same body size in every cell**; only body pose and weapon move. Leave room so weapon tips, feet and hooves are not cropped.
- 45° diagonal view from slightly above. **Never mirror**: the weapon stays in the same hand as the attachment.
- Directions: fr (front-right), fl (front-left), br (back-right), bl (back-left) — match the attachment.

## Part 1 — Soldier attack, 3 frames, 20 sheets (do this first)
Frames: 1 wind-up (weapon drawn back), 2 strike at full extension, 3 follow-through.

| type | attach fr | attach fl/br/bl | motion |
|---|---|---|---|
| shield | `shield.webp` | `characters/soldier-dir/shield/<dir>.webp` | shield pushed forward, sword chop |
| spear | `spear.webp` | `characters/soldier-dir/spear/<dir>.webp` | pull back, long thrust |
| bow | `bow.webp` | `characters/soldier-dir/bow/<dir>.webp` | draw, release, lower bow |
| horse | `horse.webp` | `characters/soldier-dir/horse/<dir>.webp` | swing lance from horseback, horse lifts forelegs slightly |
| eng | `eng.webp` | `characters/soldier-dir/eng/<dir>.webp` | raise hammer, smash down |

Save as `<type>-<dir>-attack.png` (e.g. `spear-fl-attack.png`).

## Part 2 — Hero attack, 3 frames, 84 sheets
Attach `characters/illust/dir/<name>/<dir>.webp`. Names: baekryun bai-ruler biyeon dansim dogyeom eunrang gui-ruler haerin hero heukcheol hongyeom hoyeon mujin mukcheol sayul seolhwa unhak wichang xuan-ruler yeonbaek zhu-ruler. Use each character's own weapon (archers shoot, riders swing from horseback). Save as `<name>-<dir>-attack.png`.

## Part 3 — Hero walk, 4 frames, 84 sheets (optional)
Frames: right foot forward, feet together, left foot forward, feet together (riders: four-leg horse walk). Save as `<name>-<dir>-walk.png`.

## Prompt (one attachment per sheet)
> A {N}-frame {ACTION} animation sheet of the same character as the attached image, facing the same direction as the attachment. {N} poses side by side in equal cells, left to right: {POSES}. Same character size, same ground line and same foot position in every cell; only the body and weapon move. Same face, hairstyle, outfit, armor, weapon, colors and cute chibi SD proportions as the reference; the weapon stays in the same hand (do not mirror). If the character rides a horse, the whole horse is visible. Clean dark-brown outlines, soft cel shading, anime illustration (not pixel art). Transparent background, no shadow, no ground, no motion lines, no text, nothing cropped.

- attack: N=3, ACTION=attack, POSES=`wind-up with the weapon drawn back, the strike at full extension, follow-through`
- walk: N=4, ACTION=walk cycle, POSES=`right foot forward, feet together, left foot forward, feet together`

## Order
Part 1 (20) → Part 2 (84) → Part 3 (84). Start with `shield-fr-attack.png` and continue in the table order.
