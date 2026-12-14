import { drawLake } from './lake-first-person-scene.js';
import { drawTopBar, drawCatalogueStrip } from '../hud/top-bar-and-counter.js';
import { panel, text, chip } from '../hud/panels-and-text.js';
import { strikeRing, hookWindow, hookOffsetMs } from '../logic/hook-window-and-rings.js';
import { baitByKey } from '../data/baits-gear-and-shop.js';
// Frame 2: the bite reads in the frame. Ring phase moves in real time and
// the printed window is the exact window HOOK will be judged against.
export function drawBite(ctx, state, buttons){
  const { tip } = drawLake(ctx, state, 'bite');
  drawTopBar(ctx, state, buttons);
  const species = state.pending ? state.pending.species : null;
  const ring = species ? strikeRing(species) : 3;
  const win = species
    ? hookWindow(species, state.pending.form, state.lure, state.bait,
      state.weather, tip.windowBonus)
    : state.hookWindowMs;
  const offset = species ? hookOffsetMs(state.ringPhaseMs, species) : 0;
  ctx.save();
  ctx.font = '900 76px Georgia, serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(255,190,90,0.9)'; ctx.shadowBlur = 26;
  ctx.fillStyle = '#fff3c4';
  ctx.strokeStyle = 'rgba(70,45,20,0.85)'; ctx.lineWidth = 7;
  ctx.strokeText('BITE!', 512, 178);
  ctx.fillText('BITE!', 512, 178);
  ctx.restore();
  panel(ctx, 242, 216, 540, 58, 0.88);
  text(ctx, 'READ THE RINGS · HOOK ON RING ' + ring, 512, 238, 22, '#ffffff', 'center');
  text(ctx, 'cast ' + tip.cast + 'm + shadow ' + tip.shadow + 'm = tip ' + tip.tip
    + 'm · window ' + win + 'ms · offset ' + offset + 'ms',
    512, 261, 15, '#ffd166', 'center');
  let x = 30;
  x += chip(ctx, x, 96, 'SPOT ' + state.spot.name.toUpperCase(), '#bfe3c8') + 10;
  x += chip(ctx, x, 96, 'LURE ' + state.lure.name.toUpperCase(), '#cfe0f2') + 10;
  chip(ctx, x, 96, 'BAIT ' + baitByKey(state.bait).label.toUpperCase()
    + ' x' + (state.baitStock[state.bait] || 0) + ' LEFT', '#f2c9c0');
  panel(ctx, 648, 448, 346, 74, 0.84);
  text(ctx, 'WHY THIS CAST WORKS', 666, 468, 15, '#ffd166');
  text(ctx, 'Bait eaten on cast widens the window.', 666, 491, 15, '#f7efdd');
  text(ctx, 'Wrong ring hooks OLD SANDAL +0.', 666, 511, 15, '#f7efdd');
  const hook = { x:392, y:520, w:240, h:52, action:'hook' };
  buttons.push(hook);
  ctx.save(); ctx.fillStyle = '#e2543e';
  ctx.beginPath(); ctx.roundRect(hook.x, hook.y, hook.w, hook.h, 14); ctx.fill(); ctx.restore();
  text(ctx, 'HOOK! (Space)', 512, hook.y + 27, 20, '#ffffff', 'center');
  drawCatalogueStrip(ctx);
}
