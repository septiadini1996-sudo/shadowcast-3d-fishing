import { drawLake } from './lake-first-person-scene.js';
import { drawTopBar } from '../hud/top-bar-and-counter.js';
import { text, stars } from '../hud/panels-and-text.js';
import { drawFish } from '../world3d/fish-mesh-leaping.js';
import { SPECIES } from '../data/catalogue-of-72-species.js';
import { FORM_KINDS } from '../data/forms-288-from-72-species.js';
import { LURES, LURE_SHAPES } from '../data/lures-48-silhouettes.js';
import { drawLure } from '../world3d/shadow-strike-on-water.js';
export function drawCodex(ctx,state,buttons){drawLake(ctx,state,'calm');
 ctx.save();ctx.fillStyle='rgba(14,18,32,0.52)';ctx.fillRect(0,0,1024,640);ctx.restore();
 drawTopBar(ctx,state,buttons);ctx.save();ctx.fillStyle='#f6ecd7';
 ctx.beginPath();ctx.roundRect(36,86,952,522,20);ctx.fill();
 ctx.strokeStyle='#8a6a42';ctx.lineWidth=3;ctx.stroke();ctx.restore();
  text(ctx, 'SHADOW CODEX', 68, 118, 32, '#2c2119');
  text(ctx, '72 species · 288 forms · 48 lures · 24 spots · 12 lake hours 07-18 · 36 weather',
    68, 146, 16.5, '#8a4a30');
  FORM_KINDS.forEach((f, i) => {
    const x = 68 + i * 226;
    ctx.save(); ctx.fillStyle = f.eye; ctx.beginPath();
    ctx.arc(x + 7, 163, 7, 0, 7); ctx.fill(); ctx.restore();
    text(ctx, f.label + '/' + f.pattern + ' x' + f.price.toFixed(2)
      + ' ' + f.window + 'ms s' + f.stamina, x + 20, 168, 12.5, '#6d5638');
  });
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
    text(ctx, form.label + '/' + form.pattern, x + 276, y - 9, 12.5, '#8a4a30', 'right');
    text(ctx, species.habitat.split(' ')[0] + '·' + species.pattern + '·'
      + species.depth + 'm·' + species.bait + '·' + species.price + 'g',
      x + 278, y + 13, 10, '#6d5638', 'right');
  });
  LURE_SHAPES.forEach((shape, i) => {
    const lure = LURES.find(l => l.shape === shape.key && l.body === 'Ember');
    const sx = 112 + i * 218, cam = { x:0, y:2.15, focal:560, horizon:252 };
    drawLure(ctx, cam, { x:(sx - 512) * 10 / 560, y:2.15 - (540 - 266) * 10 / 560, z:10 },
      lure, state.time);
    text(ctx, shape.label + ' r' + shape.reach + '/' + shape.window + 'ms '
      + shape.draws + ' ' + shape.action, sx + 34, 543, 12.5, '#6d5638');
  });
  const prev = { x:68, y:566, w:150, h:34, action:'codex-prev' };
  const next = { x:806, y:566, w:150, h:34, action:'codex-next' };
  buttons.push(prev, next);
  for (const [b,label] of [[prev,'◀ PREV 18'],[next,'NEXT 18 ▶']]){
    ctx.save(); ctx.fillStyle = '#2e6b8a';
    ctx.beginPath(); ctx.roundRect(b.x, b.y, b.w, b.h, 10); ctx.fill(); ctx.restore();
    text(ctx, label, b.x + b.w / 2, b.y + 18, 15, '#ffffff', 'center');
  }
  text(ctx, 'page ' + (state.codexPage + 1) + ' / 4 · weather ' + state.weather.name
    + ' light ' + state.weather.light + ' gust ' + state.weather.gust
    + ' rain ' + state.weather.rain + ' mist ' + state.weather.mist
    + ' price x' + state.weather.price,
    512, 584, 13.5, '#6d5638', 'center');
}
