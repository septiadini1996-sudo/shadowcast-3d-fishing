# SHADOWCAST 3D - fish strike the shadow, never the lure: 72 species, 288 forms, 48 lures, 24 spots, 12 lake hours, 36 weather turns

[![make.fun](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/c/best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/septiadini1996-sudo/shadowcast-3d-fishing/rank.svg)](https://make.fun/c/best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/septiadini1996-sudo/shadowcast-3d-fishing/reward.svg)](https://make.fun/c/best-fishing-game-20261213-1200)

A 3D first-person fishing game for [make.fun](https://make.fun). You sit in the
boat, gloved hand on the rod, and cast a lure whose shadow stretches across
reflective water as the sun moves through 12 lake hours, 07:00-18:00. Fish
strike the shadow tip, never the lure. Waiting grows a longer, deeper shadow
and bigger fish, but burns the hours that could hold casts. Spots bend or cut
the shadow, lure silhouettes draw species families, weather moves shadow,
hook window and price, and the right bait widens the hook window before it
is eaten from your stocked tin.

## Catalogue

- 72 species in six habitats, each habitat with its own body proportions,
  pattern (bars, stripe, spots, bands, scutes, mottle), saturation and light;
  rarity stars 1-5 plus one six-star mythic
- 288 forms (Plain/clean, Bright/flash, Old/scars, Shadow/veil) differing in
  price, stamina, hook window, markings and eye colour in the frame
- 48 lures: twelve bodies in four silhouettes (Dart, Frog, Moth, Shad), each
  with reach, window, drawn family, flash hue, profile, action and sink depth,
  drawn as distinct silhouettes on the water and in the codex
- 24 spots that bend, cut or lengthen the shadow, each with cover density,
  hook-window shift, shore hue and price from its rule
- 12 lake hours moving the sun, 36 weather turns (six skies, six winds) that
  change shadow, window, price and the visible sky/water: light, cloud, rain
  rings, mist, gust and wind lean
- PLAN before commit: four moves priced in expected gold from the forecast,
  bait stock, travel minutes and strike chance; THEN is reachable at 18:00
- Real-time ring hook judged by millisecond offset, reel/ease fight calmed
  by owned gear; tension gauge DANGER-CAUTION-SAFE-CAUTION-DANGER, with the
  green SAFE zone narrowing by fish rarity (16-72 at one star, 31-53 mythic)
- Bait tin, gear owned once (rod drag, braid red-hold, net landing all read
  by the fight), sell/hold/release, ledger and tackle shop
- Failed casts can hook an OLD SANDAL or LAKE WEED for +0 gold
- 120 one-task system rules under `game/src/systems/` are the rule table:
  decision minutes/steps, species bodies, spot cover, weather visuals, gear
  drag, feel and world renderer parameters are consumed through the registry
  by data, logic, renderer, scenes and selftest

## Play

```sh
node serve.ts
# open http://localhost:8080
```

Space casts and hooks, Space reels, E eases, W waits, M moves spot, S swaps
lure, C opens the codex, L opens the ledger. Mouse and touch work too.

## Verify

```sh
node game/src/tests/selftest-shadowcast-3d.js
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed. Built for the make.fun Best Fishing Game bounty.
