# SHADOWCAST 3D - fish strike the shadow, never the lure: 72 species, 288 forms, 48 lures, 24 spots, 12 lake hours, 36 weather turns

[![make.fun competition](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/c/best-fishing-game-20261213-1200)
[![live rank](https://make.fun/badge/best-fishing-game-20261213-1200/septiadini1996-sudo/shadowcast-3d-fishing/rank.svg)](https://make.fun/c/best-fishing-game-20261213-1200)
[![live reward](https://make.fun/badge/best-fishing-game-20261213-1200/septiadini1996-sudo/shadowcast-3d-fishing/reward.svg)](https://make.fun/c/best-fishing-game-20261213-1200)

3D first-person fishing: WebGL water/shore/sun road/fog, Canvas fish/HUD
and fallback (`?webgl=0`). Fish strike the shadow tip, never the lure.

## Catalogue and rarity colours

- 72 species, six habitats; rarity cards silver/green/blue/violet/orange,
  mythic 6 gold-prismatic, in cover/bite/ledger/codex
- 288 forms, 48 lures, 24 shadow-bending spots, 12 hours, 36 weather turns
- PLAN first: four moves priced in expected gold, THEN forecast to 18:00
- Millisecond ring hook, reel/ease fight; SAFE narrows by rarity (31-53 mythic)
- Bait/gear shop, sell/hold/release, ledger; failed casts hook junk +0
- 120 one-task system rules consumed by data, logic, renderer, selftest

Play: `node serve.ts`, open localhost:8080. Space cast/hook/reel, E ease,
W wait, M move, S swap, C codex, L ledger.
Verify: `node game/src/tests/selftest-shadowcast-3d.js`.

MIT licence. Built for the make.fun Best Fishing Game bounty.
