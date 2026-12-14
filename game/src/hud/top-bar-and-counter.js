import { panel, text, chip } from './panels-and-text.js';
import { baitByKey } from '../data/baits-gear-and-shop.js';
// Title, hour, spot, the one main counter, lure plus bait tin, sound toggle.
export function drawTopBar(ctx, state, buttons){
  panel(ctx, 14, 12, 996, 54, 0.78);
  text(ctx, 'SHADOWCAST 3D', 28, 40, 24, '#ffd166');
  let x = 238;
  x += chip(ctx, x, 24, String(state.hour).padStart(2,'0') + ':'
    + String(state.minute || 0).padStart(2,'0') + ' · '
    + state.spot.name.toUpperCase()) + 8;
  x += chip(ctx, x, 24, 'CAUGHT ' + state.caught + ' · DAY ' + state.dayGold + ' GOLD', '#bfe3c8') + 8;
  chip(ctx, x, 24, state.lure.name.toUpperCase() + ' · '
    + baitByKey(state.bait).label.toUpperCase() + ' x'
    + (state.baitStock[state.bait] || 0), '#cfe0f2');
  drawSoundButton(ctx, state, buttons);
}
export function drawSoundButton(ctx, state, buttons){
  const b = { x:884, y:20, w:112, h:38, action:'sound' };
  buttons.push(b);
  panel(ctx, b.x, b.y, b.w, b.h, 0.9);
  drawSpeaker(ctx, b.x + 17, b.y + 19, state.sound);
  text(ctx, state.sound ? 'SOUND ON' : 'SOUND OFF', b.x + 72, b.y + 20, 13, '#f7efdd', 'center');
}
function drawSpeaker(ctx, x, y, on){
  ctx.save(); ctx.fillStyle = '#ffd166'; ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 9, y - 4); ctx.lineTo(x - 3, y - 4); ctx.lineTo(x + 5, y - 11);
  ctx.lineTo(x + 5, y + 11); ctx.lineTo(x - 3, y + 4); ctx.lineTo(x - 9, y + 4);
  ctx.closePath(); ctx.fill();
  if (on){
    ctx.beginPath(); ctx.arc(x + 6, y, 6, -0.9, 0.9); ctx.stroke();
    ctx.beginPath(); ctx.arc(x + 6, y, 10, -0.9, 0.9); ctx.stroke();
  } else {
    ctx.strokeStyle = '#ff8a75';
    ctx.beginPath(); ctx.moveTo(x + 8, y - 8); ctx.lineTo(x + 20, y + 8); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 20, y - 8); ctx.lineTo(x + 8, y + 8); ctx.stroke();
  }
  ctx.restore();
}
export function drawCatalogueStrip(ctx){
  panel(ctx, 448, 596, 562, 34, 0.85);
  text(ctx, '72 SPECIES · 288 FORMS · 48 LURES · 24 SPOTS · 12 HOURS · 36 WEATHER',
    729, 614, 14, '#f3d9a4', 'center');
}
