import { drawLake } from './lake-first-person-scene.js';
import { drawTopBar } from '../hud/top-bar-and-counter.js';
import { text, stars } from '../hud/panels-and-text.js';
import { drawFish } from '../world3d/fish-mesh-leaping.js';
import { speciesByName } from '../data/catalogue-of-72-species.js';
import { BAITS, GEAR } from '../data/baits-gear-and-shop.js';
// Frame 3: the day weighed and priced, with the tackle shop beside the ledger.
export function drawLedger(ctx, state, buttons){
  drawLake(ctx, state, 'calm');
  ctx.save(); ctx.fillStyle = 'rgba(16,20,34,0.45)'; ctx.fillRect(0, 0, 1024, 640); ctx.restore();
  drawTopBar(ctx, state, buttons);
  ctx.save();
  ctx.fillStyle = '#f6ecd7';
  ctx.beginPath(); ctx.roundRect(44, 92, 936, 500, 20); ctx.fill();
  ctx.strokeStyle = '#8a6a42'; ctx.lineWidth = 3; ctx.stroke();
  ctx.restore();
  text(ctx, 'Day 4 on Shadow Lake - the ledger', 76, 130, 34, '#2c2119');
  text(ctx, 'The buyer weighs the creel. The shadow did the hunting.', 76, 162, 17, '#6d5638');
  text(ctx, 'CAUGHT TODAY (' + state.caught + ')', 76, 200, 17, '#8a4a30');
  state.log.forEach((row, i) => {
    const y = 238 + i * 52;
    const species = speciesByName(row.name);
    if (species) drawFish(ctx, 118, y, 30, species, 0, state.time + i);
    text(ctx, String(row.hour).padStart(2,'0') + ':00', 168, y, 16, '#6d5638');
    text(ctx, row.name + ' · ' + row.form, 238, y, 19, '#2c2119');
    text(ctx, row.weight.toFixed(1) + ' kg', 468, y, 17, '#6d5638', 'right');
    text(ctx, '+' + row.gold + ' gold', 566, y, 19, '#2e6b34', 'right');
  });
  stars(ctx, 238, 238 + 2 * 52 + 26, 6, 15);
  text(ctx, 'mythic · ring 3 strike · Silver Shad', 348, 238 + 2 * 52 + 26, 14, '#6d5638');
  text(ctx, 'WHAT THE DAY WAS WORTH', 640, 200, 16, '#8a4a30');
  text(ctx, state.dayGold + ' GOLD', 640, 240, 44, '#2e6b34');
  text(ctx, 'purse ' + state.purse + ' · journal ' + state.journal + '/72 species', 640, 276, 16, '#6d5638');
  text(ctx, 'TACKLE SHOP', 640, 316, 17, '#8a4a30');
  const stock = [GEAR[1], GEAR[3], GEAR[4]];
  stock.forEach((item, i) => {
    const y = 348 + i * 44;
    const b = { x:640, y:y - 18, w:308, h:38, action:'buy:' + item.id };
    buttons.push(b);
    ctx.save(); ctx.fillStyle = '#efe0c2';
    ctx.beginPath(); ctx.roundRect(b.x, b.y, b.w, b.h, 10); ctx.fill(); ctx.restore();
    text(ctx, item.name, b.x + 14, y + 1, 16, '#2c2119');
    text(ctx, item.price + 'g', b.x + b.w - 14, y + 1, 16, '#8a4a30', 'right');
  });
  text(ctx, 'bait: ' + BAITS.slice(0,3).map(b => b.label + ' ' + b.price + 'g').join(' · '), 640, 486, 14.5, '#6d5638');
  text(ctx, BAITS.slice(3).map(b => b.label + ' ' + b.price + 'g').join(' · '), 640, 508, 14.5, '#6d5638');
  const next = { x:640, y:518, w:308, h:48, action:'next-day' };
  buttons.push(next);
  ctx.save(); ctx.fillStyle = '#2e6b8a';
  ctx.beginPath(); ctx.roundRect(next.x, next.y, next.w, next.h, 13); ctx.fill(); ctx.restore();
  text(ctx, 'NEXT DAY (Enter)', next.x + next.w / 2, next.y + 25, 18, '#ffffff', 'center');
  text(ctx, 'SELL · HOLD FOR DUSK · RELEASE = journal honour', 76, 548, 16, '#6d5638');
}
