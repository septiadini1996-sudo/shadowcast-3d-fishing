import { drawLake } from './lake-first-person-scene.js';
import { drawTopBar, drawCatalogueStrip } from '../hud/top-bar-and-counter.js';
import { panel, text, chip } from '../hud/panels-and-text.js';
import { shadowTip } from '../logic/shadow-length-from-sun.js';
import { planMoves } from '../logic/plan-four-moves-with-ev.js';
import { drawMoveButtons } from '../hud/plan-card-and-forecast.js';
// Frame 2: the bite reads in the frame; ring 2 is the strike ring for deep fish.
export function drawBite(ctx, state, buttons){
  const { tip } = drawLake(ctx, state, 'bite');
  drawTopBar(ctx, state, buttons);
  ctx.save();
  ctx.font = '900 76px Georgia, serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(255,190,90,0.9)'; ctx.shadowBlur = 26;
  ctx.fillStyle = '#fff3c4';
  ctx.strokeStyle = 'rgba(70,45,20,0.85)'; ctx.lineWidth = 7;
  ctx.strokeText('BITE!', 512, 178);
  ctx.fillText('BITE!', 512, 178);
  ctx.restore();
  panel(ctx, 252, 216, 520, 58, 0.88);
  text(ctx, 'READ THE RINGS · HOOK ON RING 2', 512, 238, 22, '#ffffff', 'center');
  text(ctx, 'cast ' + tip.cast + 'm + shadow ' + tip.shadow + 'm = tip ' + tip.tip + 'm · bait eaten on cast',
    512, 261, 15, '#ffd166', 'center');
  let x = 30;
  x += chip(ctx, x, 96, 'SPOT ' + state.spot.name.toUpperCase(), '#bfe3c8') + 10;
  x += chip(ctx, x, 96, 'LURE ' + state.lure.name.toUpperCase(), '#cfe0f2') + 10;
  chip(ctx, x, 96, 'BAIT SILVER SHAD', '#f2c9c0');
  panel(ctx, 668, 448, 326, 74, 0.84);
  text(ctx, 'WHY THIS CAST WORKS', 686, 468, 15, '#ffd166');
  text(ctx, 'Long shadow reaches deep water.', 686, 491, 15, '#f7efdd');
  text(ctx, 'Wrong ring hooks OLD SANDAL +0.', 686, 511, 15, '#f7efdd');
  const hook = { x:392, y:520, w:240, h:52, action:'hook' };
  buttons.push(hook);
  ctx.save(); ctx.fillStyle = '#e2543e';
  ctx.beginPath(); ctx.roundRect(hook.x, hook.y, hook.w, hook.h, 14); ctx.fill(); ctx.restore();
  text(ctx, 'HOOK! (Space)', 512, hook.y + 27, 20, '#ffffff', 'center');
  drawCatalogueStrip(ctx);
}
