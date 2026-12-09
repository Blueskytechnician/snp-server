# 3D spin-around mockup viewer — Mint model preview

**Status:** separate preview only. The live viewer at
`../3d-viewer/` is untouched, nothing pushed, nothing live changed.
**Product:** Shadow Sentinel hoodie ($59.99, dark series flagship).
**Open it:** serve this folder over HTTP, then open `index.html`
(e.g. `python3 -m http.server` in this folder). Opening the file directly
with `file://` will NOT work — the browser blocks loading the model that way.

## What it is

The same viewer as `../3d-viewer/` (real 3D spin, drag/touch, zoom,
auto-rotate, Front/Back/Reset buttons, light studio floor), but built on
Mint's free **White Hoodie** model (CC0 1.0, 18,440 triangles, 1.3 MB)
instead of the vinish.dev hoodie. Same Shadow Sentinel print textures.
Built Dec 9 so Christopher can compare the two models live, side by side,
instead of declaring a winner from measurements alone.

## Why Mint was worth testing

The vinish model needed four fix rounds for defects that are all properties
of that model: a shallow slab torso (fixed by `wornShape()` reshaping),
open hem/cuff ends (fixed by cap discs, which then read as black discs),
and a centre-back slit in the hood (fixed by an interior patch, which then
read as a black triangle through the opening). Mint's model removes all
three as whole problem classes — see EVAL.md in
`../3d-viewer/candidates/mint-white-hoodie/` for the full measured
evaluation. In short: deep-bodied as delivered (depth/width 0.524 vs 0.483
for the reshaped vinish), sleeves hanging straight at the sides, hood up
behind the neck, and a closed watertight shell (0 welded boundary edges).

## What changed vs the vinish viewer

- **Model:** `white-hoodie.glb` (Mint, CC0) instead of `hoodie.glb`
  (vinish.dev, CC BY 4.0). Credit line on the page says so.
- **Scale + lift:** the model is delivered 1.904 m tall with its hem at
  y −0.9419. The group is scaled ×0.51 (→ 0.971 tall, same framing as the
  live viewer) and lifted 0.5004 so the hem sits at y 0.02 in world space,
  on the studio floor.
- **`wornShape()` is gone.** Mint needs no reshape; the vinish shaping is
  keyed to vinish's proportions and must NOT be applied here.
- **All cap and patch code is gone.** Closed shell — no open hems/cuffs
  to close, no centre-back slit to plug, no neck slot to cover.
- **Position-based classification (single mesh, single material).**
  The model has one mesh under one unnamed material and a proper 0–1
  unwrap (411 islands, no clean front/back panel island), so island
  remapping is out. At load time every triangle is classified by its
  centroid (all thresholds in the model's own units):
  - hood (centroid y > 0.65) and drawstrings (two bounding boxes,
    x ∈ ±[0.07, 0.12], y ∈ [0.05, 0.75], z ∈ [0.15, 0.38] — measured:
    427/396 verts inside them) keep the model's own UVs and material:
    plain white fabric, exactly as the model ships;
  - everything else takes the print, split front/back by centroid
    z-sign, mapped from the vertex position exactly like the live viewer
    (u across the width, v down the height, clamped into the white panel
    u 0.137–0.869, v 0.045–0.822).
  - sleeves (|x| > 0.45) get the print wrapped around them, the same as
    the live viewer; the figure's ink only spans x ±0.37, so the sleeves
    show white panel. The kangaroo pocket gets the print by position,
    which is correct for all-over print.
- **Back-mirror fix.** The live viewer mirrors the back with `1 − uFront`,
  which mirrors about u 0.5 — but the figure's ink is centred at u 0.448,
  so the live back figure sits shifted right by 2×(0.5−0.448)×uSpan
  (0.073 units on vinish, 0.177 raw here). This preview mirrors about the
  figure's centre instead (`2×uC − uFront`), so the figure is centred on
  both sides; the white-panel shift that causes is invisible. The live
  viewer was NOT changed — it still carries the ~0.073 shift, flagged
  here for a separate call.
- **Kept from the live viewer:** drag/touch spin, zoom, auto-rotate
  2.5 (≈24 s/orbit — the round-5 speed), Front/Back/Reset buttons that
  snap the CAMERA with momentum flush (round-4 fix, so Back holds),
  the round-5 light studio floor (10×10 radial-gradient cyclorama, no
  horizon line), the round-5 key light (0.5, 2.2, 1.0 — shadows fall
  straight down under the garment), the low warm fill, the capped
  0.55 bottom gradient, and the honest on-page note (updated for Mint).

## Art fit — measured, not guessed

Rim heights by ray-cast on the real file: front rim y 0.642, back rim
y 0.661 (raw units). The print is sized so the hat top sits at y 0.566
and the feet at y −0.88 — the same margin round 3 used on vinish.

Verified in software (script `../analysis/raycast_mint.py`, which
replicates this page's exact mapping and camera, then rasterizes
front/back/side/low-angle views and shades them with the page's lights
and the real print textures):

| | front | back |
|---|---|---|
| Rim (raw) | 0.642 | 0.661 |
| Hat top (raw) | 0.566 | 0.566 |
| Clearance (raw / world) | 0.076 / 0.0388 | 0.095 / 0.0485 |
| Topmost visible ink (raw) | 0.5628 | 0.5661 |

- Topmost visible ink sits at or just below the nominal hat top in all
  four views (front 0.5628, back 0.5661, side 0.5635, low 0.5616) —
  nothing is painted on the hood opening, front or back.
- Ink world-x range is symmetric after the mirror fix: front
  −0.352..+0.366, back −0.368..+0.351 (raw). No ink on the sleeves
  (|x| > 0.45). Before the fix the back range was −0.189..+0.424.
- Triangle split: 8,950 front-print / 5,736 back-print / 3,754 white
  (hood + cords). The front/back asymmetry is the hood: most of it sits
  behind z 0, so more back triangles go white.
- The software renders (front/back/side/low) were eyeballed: figure
  centred on the chest, hat fully clear of the hood rim, white
  drawstrings hanging over the figure, hood up with a light interior,
  sleeves straight, side profile deep-bodied (no slab), no spike, no
  discs, no slits. The side view shows the print wrapping around the
  side, as the page says.

## What the software check cannot confirm — needs the live look

- **Bottom cap dome from a low angle.** The interior bottom domes up to
  y −0.683 raw (world 0.152), hidden inside the closed shell. From the
  low-angle software view the only dark thing under the hem is a thin
  correctly-shaded line: 28 of 446 under-hem pixels below brightness 30,
  all with normals pointing straight down (the hem band's underside) —
  a shadow line, not a disc, and no black blob is visible in the render.
  But "reads as white fabric" needs a real eye at a low angle.
- **Light hood interior.** The single material cannot be darkened for the
  interior (no second material in this build). The software render shows
  it light grey-white, which matches Mint's own preview renders — but
  whether it reads too bright/flat next to the print needs the live eye.
  Optional polish (not built): split the interior triangles (19.7% have
  inward normals) into a second, darker material at load.
- **Diffuse specks.** The model's diffuse texture carries 0.366% dark
  specks (baked dirt/AO pepper), concentrated bottom-right. They show in
  the software render as faint dots on the white hood. Negligible on the
  print-covered front/back; visible if you look for them on the hood.
  Optional cleanup: paint the specks out of a copy of the diffuse.
- **Sleeve length.** Cuffs reach hem level (cuff bottom y −0.942, same as
  the hem) — the same "very long sleeves" look the live viewer has. It
  is the model's proportion, not a break.
- **Floor, gradient, buttons, spin speed.** The floor/gradient/button
  code is identical to the live viewer's round-5 state, but this build
  has never been rendered in a real browser — the button snap, the
  cyclorama fade and the 24 s/orbit spin all need the live check, same
  as any viewer change.
- **No real cloth drape or folds.** Same limit as the live viewer. The
  hood is plain base fabric; sleeves/sides show wrapped art, not the
  exact sleeve/panel prints. Not a print proof.

## Files

- `index.html` — the viewer (Three.js via CDN import map)
- `white-hoodie.glb` — Mint White Hoodie, CC0 1.0 (1,296,780 B)
- `textures/shadow-sentinel-hoodie-front.jpg` — front print, 2048 px
- `textures/shadow-sentinel-hoodie-back.jpg` — back print, 2048 px
- `CREDITS.txt` — model + library credits
- `README.md` — this file
- Verification: `../analysis/raycast_mint.py` (run it to re-check);
  source evaluation: `../3d-viewer/candidates/mint-white-hoodie/EVAL.md`
