import { drawLake } from './lake-first-person-scene.js';
import { panel, text } from '../hud/panels-and-text.js';
import { drawSoundButton, drawCatalogueStrip } from '../hud/top-bar-and-counter.js';
// Full main menu over the living lake; the game stays visible behind it.
export function drawMenu(ctx, state, buttons){
  drawLake(ctx, state, 'fight');
  ctx.save(); ctx.fillStyle = 'rgba(14,18,32,0.34)'; ctx.fillRect(0, 0, 1024, 640); ctx.restore();
  panel(ctx, 262, 96, 500, 430, 0.9);
  text(ctx, 'SHADOWCAST 3D', 512, 150, 46, '#ffd166', 'center');
  text(ctx, 'Fish strike the shadow, never the lure.', 512, 192, 20, '#f7efdd', 'center');
  text(ctx, 'Cast the lure. Grow its shadow. Read the rings.', 512, 224, 16, '#cfd8e6', 'center');
  const items = [
    ['start','▶  START FISHING'],['codex','SHADOW CODEX · 72 SPECIES'],
    ['ledger','LEDGER & TACKLE SHOP'],['help','HOW THE SHADOW WORKS'],
  ];
  items.forEach(([action,label], i) => {
    const b = { x:332, y:258 + i * 62, w:360, h:50, action };
    buttons.push(b);
    ctx.save(); ctx.fillStyle = i === 0 ? '#ffd166' : '#33415c';
    ctx.beginPath(); ctx.roundRect(b.x, b.y, b.w, b.h, 13); ctx.fill(); ctx.restore();
    text(ctx, label, 512, b.y + 26, 18, i === 0 ? '#2c2119' : '#f7efdd', 'center');
  });
  drawSoundButton(ctx, state, buttons);
  drawCatalogueStrip(ctx);
}
export function drawHelp(ctx, state, buttons){
  drawLake(ctx, state, 'bite');
  ctx.save(); ctx.fillStyle = 'rgba(14,18,32,0.45)'; ctx.fillRect(0, 0, 1024, 640); ctx.restore();
  panel(ctx, 212, 110, 600, 420, 0.92);
  text(ctx, 'HOW THE SHADOW WORKS', 512, 156, 30, '#ffd166', 'center');
  const lines = [
    '1 · The sun moves through 12 lake hours, 07:00-18:00.',
    '2 · A low sun throws a long lure shadow.',
    '3 · Fish strike the shadow tip, never the lure.',
    '4 · Waiting deepens the tip but burns casting time.',
    '5 · Spots and weather bend shadow, window and price.',
    '6 · Right bait widens the window, then is eaten.',
    '7 · Hook on the strike ring, judged in milliseconds.',
    '8 · Sell, hold for dusk, or release for the journal.',
  ];
  lines.forEach((line, i) => text(ctx, line, 262, 206 + i * 34, 18, '#f7efdd'));
  const back = { x:412, y:486, w:200, h:42, action:'menu' };
  buttons.push(back);
  ctx.save(); ctx.fillStyle = '#ffd166';
  ctx.beginPath(); ctx.roundRect(back.x, back.y, back.w, back.h, 12); ctx.fill(); ctx.restore();
  text(ctx, 'BACK', 512, back.y + 22, 17, '#2c2119', 'center');
}
