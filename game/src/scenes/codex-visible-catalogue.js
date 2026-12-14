import { drawLake } from './lake-first-person-scene.js';
import { drawTopBar } from '../hud/top-bar-and-counter.js';
import { text, stars } from '../hud/panels-and-text.js';
import { drawFish } from '../world3d/fish-mesh-leaping.js';
import { SPECIES } from '../data/catalogue-of-72-species.js';
import { FORM_KINDS } from '../data/forms-288-from-72-species.js';
import { LURE_SHAPES } from '../data/lures-48-silhouettes.js';
// Frame 4: the catalogue shown, not counted. Fish wear rotating forms so
// Plain/Bright/Old/Shadow read differently; modifier lines price the rest.
export function drawCodex(ctx, state, buttons){
  drawLake(ctx, state, 'calm');
  ctx.save(); ctx.fillStyle = 'rgba(14,18,32,0.52)'; ctx.fillRect(0, 0, 1024, 640); ctx.restore();
  drawTopBar(ctx, state, buttons);
  ctx.save();
  ctx.fillStyle = '#f6ecd7';
  ctx.beginPath(); ctx.roundRect(36, 86, 952, 522, 20); ctx.fill();
  ctx.strokeStyle = '#8a6a42'; ctx.lineWidth = 3; ctx.stroke();
  ctx.restore();
  text(ctx, 'SHADOW CODEX', 68, 118, 32, '#2c2119');
  text(ctx, '72 species · 288 forms · 48 lures · 24 spots · 12 lake hours 07-18 · 36 weather',
    68, 146, 16.5, '#8a4a30');
  text(ctx, 'forms price/window: ' + FORM_KINDS.map(f => f.label + ' x'
    + f.price.toFixed(2) + '/' + f.window + 'ms').join(' · ')
    + ' · stamina x1.0-x1.6', 68, 168, 13.5, '#6d5638');
  const page = SPECIES.slice(state.codexPage * 18, state.codexPage * 18 + 18);
  page.forEach((species, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const x = 68 + col * 304, y = 208 + row * 56;
    const form = FORM_KINDS[(i + state.codexPage) % 4];
    ctx.save(); ctx.fillStyle = i % 2 ? '#efe0c2' : '#fbf4e2';
    ctx.beginPath(); ctx.roundRect(x, y - 24, 288, 50, 10); ctx.fill(); ctx.restore();
    drawFish(ctx, x + 44, y + 1, 29, species, 0, state.time + i * 0.7, form);
    text(ctx, species.name, x + 88, y - 9, 16, '#2c2119');
    stars(ctx, x + 88, y + 13, species.rarity, 12);
    text(ctx, form.label, x + 276, y - 9, 12.5, '#8a4a30', 'right');
    text(ctx, species.depth + 'm · ' + species.bait + ' · ' + species.price + 'g',
      x + 276, y + 13, 12.5, '#6d5638', 'right');
  });
  text(ctx, 'lures reach/window: ' + LURE_SHAPES.map(s => s.label + ' r' + s.reach
    + '/' + s.window + 'ms ' + s.draws).join(' · '),
    68, 548, 13.5, '#6d5638');
  const prev = { x:68, y:566, w:150, h:34, action:'codex-prev' };
  const next = { x:806, y:566, w:150, h:34, action:'codex-next' };
  buttons.push(prev, next);
  for (const [b,label] of [[prev,'◀ PREV 18'],[next,'NEXT 18 ▶']]){
    ctx.save(); ctx.fillStyle = '#2e6b8a';
    ctx.beginPath(); ctx.roundRect(b.x, b.y, b.w, b.h, 10); ctx.fill(); ctx.restore();
    text(ctx, label, b.x + b.w / 2, b.y + 18, 15, '#ffffff', 'center');
  }
  text(ctx, 'page ' + (state.codexPage + 1) + ' / 4 · weather moves shadow, window and price',
    512, 584, 14.5, '#6d5638', 'center');
}
