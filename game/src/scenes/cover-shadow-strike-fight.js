import { drawLake } from './lake-first-person-scene.js';
import { drawTopBar, drawCatalogueStrip } from '../hud/top-bar-and-counter.js';
import { drawTensionGauge, drawStamina } from '../hud/tension-gauge-safe-centre.js';
import { drawPlanBanner, drawForecast, drawMoveButtons } from '../hud/plan-card-and-forecast.js';
import { panel, text, stars } from '../hud/panels-and-text.js';
import { planMoves, forecastRows } from '../logic/plan-four-moves-with-ev.js';
import { hookWindow, strikeRing } from '../logic/hook-window-and-rings.js';
import { priceCatch } from '../logic/economy-sell-hold-release.js';
import { baitByKey } from '../data/baits-gear-and-shop.js';
// Frame 1: the mythic strikes the shadow tip while the PLAN prices the next
// cast. Caught 2 / day 18: the +210 is pending, not yet in the ledger.
export function drawCover(ctx, state, buttons){
  const { tip } = drawLake(ctx, state, 'fight');
  const moves = planMoves(state);
  drawTopBar(ctx, state, buttons);
  drawPlanBanner(ctx, state, tip, moves);
  drawTensionGauge(ctx, state.fight);
  if (state.pending){
    drawStamina(ctx, state.fight, state.pending.species);
    const s = state.pending.species;
    const win = hookWindow(s, state.pending.form, state.lure, state.bait,
      state.weather, tip.windowBonus);
    const gold = priceCatch(state.pending, state.hour, state.spot, state.weather);
    panel(ctx, 556, 452, 454, 66, 0.9);
    stars(ctx, 576, 476, s.rarity, 19);
    text(ctx, s.name.toUpperCase() + ' ' + state.pending.weight.toFixed(1)
      + 'kg · +' + gold + ' GOLD', 692, 476, 20, '#ffffff');
    text(ctx, 'pending · RING ' + strikeRing(s) + ' · ' + baitByKey(state.bait).label
      + ' x' + (state.baitStock[state.bait] || 0) + ' left · window ' + win + 'ms',
      783, 502, 14.5, '#f3d9a4', 'center');
  }
  drawForecast(ctx, forecastRows(state));
  if (state.phase === 'fight'){
    const items = [['reel','REEL IN','#ffd166'],['ease','EASE LINE','#bfe3c8']];
    items.forEach(([action,label,fill], i) => {
      const b = { x:24 + i * 205, y:578, w:190, h:46, action };
      buttons.push(b);
      ctx.save(); ctx.fillStyle = fill;
      ctx.beginPath(); ctx.roundRect(b.x, b.y, b.w, b.h, 13); ctx.fill(); ctx.restore();
      text(ctx, label, b.x + b.w / 2, b.y + 24, 17, '#2c2119', 'center');
    });
  } else {
    drawMoveButtons(ctx, moves, buttons);
  }
  drawCatalogueStrip(ctx);
  return moves;
}
