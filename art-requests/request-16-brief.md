# Request 16 — Painted battle effect sheets (replaces pixel effects)

The characters are painted illustrations, but hit / smoke / lightning effects are still pixel art. Please draw painted effect animations. Partial deliveries are fine; missing effects keep the old ones.

## Rules (every sheet)
- **One horizontal row of equal cells**, transparent background. Frame count per effect is in the table.
- Each cell about 256 × 256 px (bigger is fine). Same centre point in every cell; leave margin so nothing is cropped.
- Style: painted anime VFX that matches the characters — soft brush shapes, bright core, coloured edges, a little ink texture. Not pixel art, not photo, not 3D. **No characters, no weapons, no ground, no text.**
- Side view from slightly above (45°). The effect may fade to transparent in the last frames.

## Effects (file name = `<name>.png`)
| name | frames | what it is | anchor |
|---|---|---|---|
| hit | 6 | normal sword hit: short white-yellow slash spark + small burst | centre |
| crit | 8 | flank / rear critical hit: big golden slash star with flying sparks | centre |
| blunt | 6 | shield bash / blunt hit: round dust-white impact ring | centre |
| parry | 6 | blocked by shield: blue-white crescent flash with metal sparks | centre |
| poof | 8 | soldier knocked out: grey-brown dust cloud puff rising and fading | bottom |
| poofgui | 8 | undead soldier falls: purple-grey ash and ghost wisps rising | bottom |
| bolt | 8 | lightning strike from above onto one point, cyan-white | bottom (strike point) |
| heal | 8 | healing circle: green-gold light rising in soft petals | bottom |
| slam | 8 | heavy ground impact / cannon shot: shockwave ring, dust and small rocks | bottom |
| volley | 8 | arrow rain landing: several arrows striking the ground with small dust puffs | bottom |

## Prompt
> A {N}-frame painted VFX animation sheet of {WHAT}, anime game effect style matching hand-painted East Asian fantasy characters: soft brush shapes, bright glowing core, colored edges, subtle ink texture. {N} frames side by side in equal cells from start to fade-out, the same center point in every cell, nothing cropped. Transparent background, no characters, no weapons, no ground, no text, not pixel art.
