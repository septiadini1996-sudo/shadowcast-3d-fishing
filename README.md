# SHADOWCAST 3D - fish strike the shadow, never the lure: 72 species, 288 forms, 48 lures, 24 spots, 12 lake hours, 36 weather turns

[![make.fun](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/c/best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/septiadini1996-sudo/shadowcast-3d-fishing/rank.svg)](https://make.fun/c/best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/septiadini1996-sudo/shadowcast-3d-fishing/reward.svg)](https://make.fun/c/best-fishing-game-20261213-1200)

3D first-person fishing for [make.fun](https://make.fun). A raw WebGL shader
renders the lake space: perspective water plane, moving normals, reflected
sky, ridges and pines, a broken gold sun road, fog and a ghost fish below.
Expanding rings, gravity droplets and a thin crown follow lure entry, bite
and fish leap, then settle. Canvas 2D draws fish, rod, boat and HUD, and is
the full fallback if WebGL is unavailable (`?webgl=0`). Cast a lure whose shadow stretches
over still water, 07:00-18:00. Fish strike the shadow tip, never the lure.
Waiting deepens shadow and fish but burns hours; spots and weather move
shadow, window and price; matched bait widens the hook window.

## Catalogue

- 72 species in six habitats, own body/pattern/light; stars 1-5, one mythic 6
- 288 forms (Plain, Bright, Old, Shadow): price, stamina, window, markings
- 48 lures: twelve bodies, four silhouettes, reach/window/flash/action/sink
- 24 spots bending, cutting or lengthening the shadow, each priced by rule
- 12 lake hours, 36 weather turns changing shadow, window, price, sky/water
- PLAN before commit: four moves priced in expected gold; THEN reachable 18:00
- Millisecond ring hook, reel/ease fight, gear-calmed tension; SAFE green
  narrows by rarity (16-72 one star, 31-53 mythic)
- Bait tin, gear owned once, sell/hold/release, ledger and tackle shop
- Failed casts hook OLD SANDAL or LAKE WEED, +0 gold
- 120 one-task system rules consumed by data, logic, renderer, selftest

## Play

```sh
node serve.ts
# open http://localhost:8080
```

Space cast/hook/reel, E ease, W wait, M move, S swap, C codex, L ledger.

## Verify

```sh
node game/src/tests/selftest-shadowcast-3d.js
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT. Built for make.fun Best Fishing Game.
