# SHADOWCAST 3D - fish strike the shadow, never the lure: 72 species, 288 forms, 48 lures, 24 spots, 12 lake hours, 36 weather turns

[![make.fun](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/c/best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/septiadini1996-sudo/shadowcast-3d-fishing/rank.svg)](https://make.fun/c/best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/septiadini1996-sudo/shadowcast-3d-fishing/reward.svg)](https://make.fun/c/best-fishing-game-20261213-1200)

A 3D first-person fishing game for [make.fun](https://make.fun). You sit in the
boat, rod in hand, and cast a lure whose shadow stretches across the water as
the sun moves. Fish strike the shadow tip, never the lure. Waiting grows a
longer, deeper shadow and bigger fish, but burns lake hours and cools the
price. Spots bend or cut the shadow, lure silhouettes draw species families,
and the right bait widens the hook window before it is eaten.

## Catalogue

- 72 species in six habitats, rarity stars 1-5 plus one six-star mythic
- 288 forms (Plain, Bright, Old, Shadow) with price and stamina modifiers
- 48 lures: twelve bodies in four silhouettes
- 24 spots that bend, cut or lengthen the shadow
- 12 lake hours moving the sun, 36 weather turns (six skies, six winds)
- PLAN before commit: four moves priced in expected gold, three-hour forecast
- Ring-timing hook, reel/ease fight, tension gauge with SAFE centre
- Sell, hold for dusk, or release; ledger and tackle shop show the day's worth
- Failed casts can hook an OLD SANDAL or LAKE WEED for +0 gold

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
