# 3D spin-around mockup viewer — Mint model preview

**Status:** separate preview only. The live viewer at
`../3d-viewer/` is untouched, nothing pushed, nothing live changed.
**Product:** Shadow Sentinel hoodie ($59.99, dark series flagship).
**Open it:** serve this folder over HTTP, then open `index.html`
(e.g. `python3 -m http.server` in this folder). Opening the file directly
with `file://` will NOT work — the browser blocks loading the model that way.

## Fix round — after the ?v=1 live check (Dec 9)

The first build was browser-checked live Dec 9, 12:07–12:30. It rendered,
the buttons held, the hood interior was light, and there were no discs at
normal angles — but the check found six flaws, and this build fixes all
six. **The software rasterizer's claims are not trusted here**: it called
the first build "centred" and "no black blob" while the live eye saw the
opposite, three times running. Everything below is measured on the real
print file and the real GLB, plus a headless three.js check of the spin
mechanism — and the live visual check is still owed (no headless WebGL
in this workspace).

| # | Live flaw (?v=1) | Cause (measured) | Fix in this build |
|---|---|---|---|
| 1 | Figure off-centre RIGHT, both sides; head right of centreline, blank white left chest | uC = 0.448 is the centre of the figure's BODY (feet/legs mass-u 0.448), not the head. The figure leans: head at u 0.540–0.565. The rasterizer measured the whole-panel ink bbox (u 0.123–0.878, centre 0.50), contaminated by the panel's black border strips — not the figure | Re-centred on the HEAD (uC = 0.55) and scaled to 50% (see below) |
| 2 | Drawstrings cross the FACE (left: hair/hat, right: face) | Head landed 0.16 raw right of centreline; face centre was at x +0.197, right cord at +0.097 | Figure at 50% about the head centre: face skin clears cords by 0.030, face+hair by 0.013, hat dome by 0.011 (cord inner edges ±0.080). Outermost hair/brim tips still grazed (0.018–0.037) — full tip clearance needs 37% scale, not recommended |
| 3 | Jagged pale-blue/grey sawtooth along both cords and the neckline/shoulder seam | The model's own diffuse is BLUE-GREY (mean RGB 196,204,212; 97.6% of pixels B>R+10) and its material is metallic (metallicFactor 1.0). The white mesh used that material, so the per-triangle classification boundary showed blue-grey against the print's pure white | White parts now use a fresh plain-white material (metalness 0, no map) — boundary is white-on-white, invisible. Cord boxes tightened to hug the tubes (x ±0.075–0.12) |
| 4 | Auto-spin DEAD (70+ s, still front-on, toggle on) | NOT the controls code: verified headless against three r160 (120 updates at speed 2.5 rotate the camera 27°, update() fires no 'start' events) and the code is identical to the vinish viewer, which turns. The old code latched autoRotate OFF on the first drag/Front/Back tap ('start' → setSpin(false)) and nothing ever turned it back on | Spin is now a preference (spinWanted) that survives drags: a drag only pauses it, it resumes 2.5 s after release. Front/Back still switch it off so a snapped view holds. Speed bumped 2.5 → 3.0 (20 s/orbit) |
| 5 | Black void looking straight up into hem/cuffs | The shell IS watertight (0 welded boundary edges, verified) — but the hem/cuffs are open rings into a hollow interior, and the interior bottom dome (up to y −0.683) faces away from every light, so its underside read black. Single-sided material + dark hemisphere ground | Print + white materials now double-sided; hemisphere ground lifted 0x2a241f → 0x8f8a83; gentle uplight added below (0.5, warm) |
| 6 | (kept) Light hood interior, no discs at normal angles, buttons holding, hat clear of rim, upright art, spin/zoom, credit line | — | All kept. Hat top now y 0.195, clearance to front rim 0.447, back rim 0.466 |

### New art-fit numbers (measured, supersede the table below)

**Superseded Dec 9 by the large-size restore below** — uC is now 0.50
at full scale (uSpan 1.698, vSpan 1.868). These numbers describe the
?v=2 build only.

- uC = 0.55 (head centre: face skin u 0.52–0.61 centre 0.565; face+hair
  u 0.49–0.63; hat dome u 0.47–0.62 centre 0.545; head hair+brim
  u 0.413–0.667 centre 0.540). Back mirror is now about uC = 0.55
  (`2×uC − uFront`); the old `1 − uFront` would shift the back figure
  left by 0.085 raw.
- Scale 50%: uSpan 0.848, vSpan 0.933 (ratio 0.909 = 2048/2253,
  undistorted). Figure spans y +0.195 (hat top) to −0.504 (feet),
  centred on the panel (yC −0.15): 46% of the panel height, dark ink
  16% of the chest width. Half the first build's size — the price of
  clearing the face on this wide-chest model.
- Cord clearance (cord inner edges x ±0.080, centres ±0.097): face skin
  +0.030 / +0.053, face+hair +0.013 / +0.028, hat dome +0.011 / +0.022
  (right / left). Hair/brim tips crossed by 0.018 (right) / 0.037 (left).

### Claims from the first build that the live check disproved

- "Figure centred on the chest" (README table + page note) — wrong:
  the head was 0.16 raw right. Corrected above.
- "Closed shell — no open hems/cuffs to close" — true as topology (0
  welded boundary edges), false as a visual claim: the hem/cuffs are
  open rings and the underside read as a black void. Corrected above.
- "Hood + cords keep the model's own UVs and material: plain white
  fabric, exactly as the model ships" — wrong: the model's material is
  blue-grey and metallic, and it drew the sawtooth. Now plain white.
- The "Art fit" table below is the FIRST build's numbers (hat top
  0.566, clearance 0.076/0.095) — its SCALE numbers are current again
  after the large-size restore below, but its centring claim (uC = 0.448)
  is still disproved; the current numbers are in the large-size section.

## Large size restored — Dec 9, Christopher's call (after the ?v=2 check)

Christopher looked at ?v=2 and said: **"The large size was perfect,
don't mind the drawstrings."** The 50% shrink is undone — the
first-build scale is back, and the drawstrings crossing the face are
accepted. Everything else from the fix round above is UNCHANGED
(plain-white material, spin idle-resume at 3.0, double-sided materials +
uplight, tightened cord boxes), so the ?v=2 live check's verdicts on
sawtooth, spin and the underside still stand for this build; only the
art mapping changed.

- Scale back to 100%: uSpan 1.698, vSpan 1.868 (ratio 0.909, undistorted).
  ART_Y −0.88..0.566 (first-build constants, recovered from the git blob
  `cd59fb2c`). Figure spans y +0.566 (hat top) to −0.88 (feet): 91% of
  the panel height (hem −0.9419 to front rim 0.642), dark ink ~32% of
  the chest width. Hat clearance to front rim 0.076, back rim 0.095;
  feet sit 0.062 above the hem bottom.
- Centring is a COMPROMISE: uC = 0.50. The figure leans (body centre
  u 0.448, head centre u 0.540–0.565), so neither centre can sit on the
  line at once. At uC 0.50 the head sits ~0.09 raw right of the
  centreline and the feet ~0.09 raw left — each ~0.05 in texture-u off
  centre, the lean split evenly (first build: head 0.16 right; fix
  round: head centred, feet would read left).
- Back mirror: at uC 0.50, `2×uC − uFront` IS `1 − uFront`, so the mirror
  is exact either way — no shift on either side.
- CORDS (accepted by Christopher): the right cord (x +0.075..0.12,
  centre +0.097) crosses the face — face skin spans x +0.034..+0.187,
  face centre +0.110 — and both cords cross the outer hair/brim tips
  (head spans x −0.148..+0.284). The left cord does not reach the face
  or hat dome (face+hair left edge −0.017, hat dome −0.051 vs left cord
  inner edge −0.080). This is how drawstrings hang over an all-over
  print on the real garment.
- The "New art-fit numbers" subsection above (uC 0.55, 50% scale) is
  now superseded by this section; the fix-round table's rows 1–2
  describe the ?v=2 build, not this one.

## Fix round 2 — after the ?v=3 live check (Dec 9)

The ?v=3 check passed size/centring/hat/hem/sawtooth but found three
flaws, all fixed in this build and verified with real WebGL renders
from the live Pages URL (front view, from-below hem view, spin check).

| # | Live flaw (?v=3) | Cause (measured) | Fix in this build |
|---|---|---|---|
| 1 | Drawstrings read as white bars over the figure — the art is on TOP of the cords, not ON them (fix-list item 3) | Cords were classified plain white by bounding box, so they sat white over the print | Cord boxes removed. Cords now fall into the front print bucket (they hang at z 0.15–0.38, in front of the chest) and take the **same projective UVs as the chest behind them**, so each point on a cord samples exactly the texel the chest shows behind it. Verified on the real GLB: 562/562 cord-region triangles in the front bucket, 0 white; live front render pixel samples: the right cord over the dark cap reads mid-grey (137–209) carrying the cap's hatch pattern, vs the cap beside it (57–125) — not white (~240). Cords read slightly lighter than the flat chest because the round tube catches the overhead key light — a natural 3D effect, not a defect. Above y 0.65 cords stay white with the hood (the print there is white panel anyway, so the boundary is invisible) |
| 2 | Viewed from directly below, heavy vertical black/grey/beige streaking inside the hem | Misdiagnosed at first: the first pass made the print materials FrontSide plus a plain-white BackSide lining — but the shell is watertight, so from below you see the bottom dome's **exterior**, not the interior, and the lining cannot cover it. The streaks are the front print smeared across the dome's curve by the projective UVs | Triangles whose average normal points down (`ny < −0.5`; 1,610 of them — dome + sleeve undersides + hem rim) are classified plain white. The dome is not a printed surface; white reads as pale fabric, like the cuffs. Safety-checked against the real GLB: 0 figure impact (the figure sits on vertical panels); of 287 figure-zone down-facing triangles, 268 are the dome band and 19 are cord undersides (invisible from the front). Below render: dome uniform pale warm-grey, no streaks; art still wraps the outer lower front/back around the rim. The lining from the first pass was kept — it covers the true interior (cuff and pocket insides). New triangle split: white 4,506 / front 8,631 / back 5,303 |
| 3 | Spin "works but very slow" — ~0.3°/s, effectively dead | NOT the speed value. OrbitControls r160 rotates a FIXED angle per `update()` when called with no argument, so the wall-clock turn is proportional to the frame rate — and SwiftShader renders this scene at ~1 fps in the cloud browser (the frame counter proved it: 7–9 frames in 8 s). A minimal repro (same controls setup, trivial box scene) rotated at 35°/s under the same driver and throttling, so the library, the driver and the environment are fine — the viewer page's heavy scene is what starves the frame rate. The first fix attempt (scaling `autoRotateSpeed` by 60/fpsEMA) could not work: the fps EMA read 21–27 while the true rate was ~1 fps, because frames arrive in bursts and the EMA weights frames, not wall-clock seconds — it under-compensated ~60× | Pass the real elapsed seconds to `controls.update(dt)` — r160's own deltaTime mechanism, which scales the auto-rotation angle by seconds. `autoRotateSpeed` stays a constant 3.0 (20 s/orbit); no speed scaling, no cap. Verified live, throttled ×4 and unthrottled: azimuth moved ~79–81° in 8 s (~10°/s, ramping to ~17°/s steady state as the damping converges over ~12 frames — at 60 fps on a real GPU that's 0.2 s). Before the fix: ~0.3°/s. At ~1 fps the turn is still a slideshow, but it advances at the right speed; on a real GPU this scene renders at 60 fps, where it was always correct |

**Verification tooling added in this round:** `?view=below` test mode
(camera under the hem at max polar, spin off, UI hidden) for the hem
check; `?snap=front` kept for store-card stills.
`window.__VIEWER_DEBUG__` (azimuth, polar, true fps, live speed,
autoRotate, spinWanted, spin start/end counts, frameCount),
`window.__VIEWER_READY__`, `window.__CONTROLS__`. The fps in the debug
readout is now frames / wall-clock seconds since load — the old EMA
lied (it read 21–27 at ~1 fps), which is what hid the spin root cause
for a full round. `spin-test.html` (a temporary repro used in the
diagnosis) was deleted from the repo after the fix.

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
Caveat (fix round): "closed" is topology — the hem/cuffs are still open
rings into a hollow interior, and the underside read as a black void from
below until the materials went double-sided with an uplight.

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
  - hood (centroid y > 0.65) uses a fresh PLAIN-WHITE material (no map,
    metalness 0, double-sided). Fix round: the first build kept the
    model's own material, but that material is blue-grey and metallic
    and it drew the sawtooth — see the fix-round section above.
    Drawstrings are NOT white any more (fix round 2): the cord boxes
    were removed, so cords take the front print with the chest's own
    projective UVs — the art is ON the strings, not on top of them.
    Triangles whose average normal points down (ny < −0.5 — the bottom
    dome, sleeve undersides, hem rim) are also plain white (fix round
    2): the dome is not a printed surface, and the print smeared across
    it by the projective UVs was the hem-interior streaking;
  - everything else takes the print, split front/back by centroid
    z-sign, mapped from the vertex position exactly like the live viewer
    (u across the width, v down the height, clamped into the white panel
    u 0.137–0.869, v 0.045–0.822).
  - sleeves (|x| > 0.45) get the print wrapped around them, the same as
    the live viewer; the figure's dark ink spans x −0.12..+0.10, so the
    sleeves show white panel. The kangaroo pocket gets the print by
    position, which is correct for all-over print.
- **Back-mirror fix.** The live viewer mirrors the back with `1 − uFront`,
  which mirrors about u 0.5 — but the figure's head is centred at u 0.55
  on the vinish build, so the live back figure sits shifted left by
  2×(0.5−0.55)×uSpan (0.073 units on vinish). This preview mirrors about
  the compromise centre instead (`2×uC − uFront`, uC = 0.50) — and at
  uC 0.50 that IS `1 − uFront`, so the mirror is exact either way, no
  shift on either side; the white-panel shift that causes is invisible.
  The live viewer was NOT changed — it still carries the ~0.073 shift,
  flagged here for a separate call. (First build used uC = 0.448, the
  body's centre — that was the off-centre bug; the ?v=2 build used
  uC = 0.55, the head's centre — see the fix-round section.)
- **Kept from the live viewer:** drag/touch spin, zoom, auto-rotate
  (now 3.0, ≈20 s/orbit, with idle-resume — a drag only pauses it and it
  picks back up 2.5 s after release; see the fix-round section; fix
  round 2 made the turn time-based by passing real elapsed seconds to
  `controls.update(dt)`, so it holds ~20 s/orbit at any frame rate),
  Front/Back/Reset buttons that snap the CAMERA with momentum flush
  (round-4 fix, so Back holds), the round-5 light studio floor (10×10
  radial-gradient cyclorama, no horizon line), the round-5 key light
  (0.5, 2.2, 1.0 — shadows fall straight down under the garment), the
  low warm fill, the capped 0.55 bottom gradient, and the honest on-page
  note (updated for Mint).

## Art fit — measured, not guessed

**Superseded in part:** this table is the FIRST build's numbers (uC = 0.448,
hat top 0.566). The live check disproved its centring claim (uC is now
0.50, a compromise — see the large-size restore section above), but its
scale numbers (hat top 0.566, clearance 0.076/0.095) are current again,
because the large size was restored.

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
- Triangle split: 8,631 front-print / 5,303 back-print / 4,506 white
  (hood + down-facing dome/undersides + cord undersides). Fix round 2
  moved the dome and sleeve undersides from print to white; the
  front/back asymmetry is the hood: most of it sits behind z 0, so more
  back triangles go white.
- The software renders (front/back/side/low) were eyeballed: figure
  centred on the chest, hat fully clear of the hood rim, drawstrings
  hanging over the figure carrying the print (fix round 2 — they were
  white in the first build), hood up with a light interior,
  sleeves straight, side profile deep-bodied (no slab), no spike, no
  discs, no slits. The side view shows the print wrapping around the
  side, as the page says.

## What the software check cannot confirm — needs the live look

- **Bottom cap dome from a low angle — CONFIRMED LIVE, then fixed.**
  The ?v=1 check saw a black void looking straight up into the hem/cuffs
  (the interior dome's underside, unlit and single-sided). Fix round:
  print + white materials double-sided, hemisphere ground lifted to
  mid-grey, uplight added below. The ?v=3 check then saw heavy vertical
  streaking from below — the print smeared across the dome's exterior
  by the projective UVs — and fix round 2 classified the down-facing
  dome triangles plain white; the live from-below render now shows a
  uniform pale warm-grey dome, no streaks.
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
  code is identical to the live viewer's round-5 state. Fix round 2
  verified all of it live: button snap, cyclorama fade, and the spin —
  which is now time-based (`controls.update(dt)`) and holds ~20 s/orbit
  at any frame rate (see the fix-round-2 section).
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
