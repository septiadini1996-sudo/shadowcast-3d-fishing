import { drawLake } from './lake-first-person-scene.js';
import { drawTopBar, drawCatalogueStrip } from '../hud/top-bar-and-counter.js';
import { panel, text, stars } from '../hud/panels-and-text.js';
import { priceCatch } from '../logic/economy-sell-hold-release.js';
import { planMoves, forecastRows } from '../logic/plan-four-moves-with-ev.js';
import { drawPlanBanner, drawForecast, drawMoveButtons } from '../hud/plan-card-and-forecast.js';
// The catch lands with visible weight, then sell, hold or release decides its fate.
export function drawCaught(ctx, state, buttons){
  drawLake(ctx, state, 'fight');
  drawTopBar(ctx, state, buttons);
  const row = state.pending;
  if (row){
    panel(ctx, 262, 150, 500, 150, 0.92);
    text(ctx, 'LANDED!', 512, 184, 34, '#ffd166', 'center');
    stars(ctx, 392, 222, row.species.rarity, 20);
    text(ctx, row.name.toUpperCase() + ' ' + row.weight.toFixed(1) + 'kg', 512, 252, 25, '#ffffff', 'center');
    text(ctx, 'worth ' + priceCatch(row, state.hour, state.spot, state.weather)
      + ' gold now · hold for the dusk buyer',
      512, 282, 16, '#f3d9a4', 'center');
  }
  const items = [['sell','SELL NOW','#ffd166'],['hold','HOLD FOR DUSK','#bfe3c8'],['release','RELEASE','#cfe0f2']];
  items.forEach(([action,label,fill], i) => {
    const b = { x:222 + i * 205, y:520, w:190, h:52, action };
    buttons.push(b);
    ctx.save(); ctx.fillStyle = fill;
    ctx.beginPath(); ctx.roundRect(b.x, b.y, b.w, b.h, 13); ctx.fill(); ctx.restore();
    text(ctx, label, b.x + b.w / 2, b.y + 27, 17, '#2c2119', 'center');
  });
  drawCatalogueStrip(ctx);
}
export function drawPlan(ctx, state, buttons){
  const { tip } = drawLake(ctx, state, 'calm');
  const moves = planMoves(state);
  drawTopBar(ctx, state, buttons);
  drawPlanBanner(ctx, state, tip, moves);
  drawForecast(ctx, forecastRows(state));
  if (state.message){
    panel(ctx, 262, 470, 500, 44, 0.88);
    text(ctx, state.message, 512, 493, 17, '#ffffff', 'center');
  }
  drawMoveButtons(ctx, moves, buttons);
  drawCatalogueStrip(ctx);
  return tip;
}
