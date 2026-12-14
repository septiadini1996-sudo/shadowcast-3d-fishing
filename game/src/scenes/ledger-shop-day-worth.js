import { drawLake } from './lake-first-person-scene.js';
import { drawTopBar } from '../hud/top-bar-and-counter.js';
import { text, stars, rarityCard, rarityBadge, rarityStyle } from '../hud/panels-and-text.js';
import { drawFish } from '../world3d/fish-mesh-leaping.js';
import { speciesByName } from '../data/catalogue-of-72-species.js';
import { FORM_KINDS } from '../data/forms-288-from-72-species.js';
import { BAITS, GEAR } from '../data/baits-gear-and-shop.js';
import { ruleById } from '../systems/all-systems-registry.js';
export function drawLedger(ctx,state,buttons){drawLake(ctx,state,'calm');
 ctx.save();ctx.fillStyle='rgba(16,20,34,0.45)';ctx.fillRect(0,0,1024,640);ctx.restore();
 drawTopBar(ctx,state,buttons);ctx.save();ctx.fillStyle='#f6ecd7';
 ctx.beginPath();ctx.roundRect(44,92,936,500,20);ctx.fill();
 ctx.strokeStyle='#8a6a42';ctx.lineWidth=3;ctx.stroke();ctx.restore();
  text(ctx, 'Day ' + state.day + ' on Shadow Lake - the ledger', 76, 130, 34, '#2c2119');
  text(ctx, 'The buyer weighs the creel. The shadow did the hunting.', 76, 162, 17, '#6d5638');
  text(ctx, 'CAUGHT TODAY (' + state.caught + ')', 76, 200, 17, '#8a4a30');
  state.log.forEach((row, i) => {
    const y = 238 + i * 52;
    const species = speciesByName(row.name);
    const form = FORM_KINDS.find(f => f.label === row.form) || FORM_KINDS[0];
    if (species) rarityCard(ctx, 64, y - 24, 532, 46, species.rarity);
    if (species) drawFish(ctx, 118, y, 30, species, 0, state.time + i, form);
    text(ctx, String(row.hour).padStart(2,'0') + ':00', 168, y, 16, '#6d5638');
    text(ctx, row.name + ' · ' + row.form, 238, y - 5, 19,
      species ? rarityStyle(species.rarity).deep : '#2c2119');
    if (species) stars(ctx, 238, y + 15, species.rarity, 11);
    text(ctx, row.weight.toFixed(1) + ' kg', 468, y, 17, '#6d5638', 'right');
    text(ctx, '+' + row.gold + ' gold', 566, y, 19, '#2e6b34', 'right');
  });
  if (state.log.length >= 3){
    rarityBadge(ctx, 238, 372, 6);
    text(ctx, 'ring 3 strike · Silver Shad', 356, 387, 14, '#6d5638');
  }
  text(ctx, 'base 178 x dusk 1.18 = 210 · spot/weather x1.00', 76, 422, 14, '#6d5638');
  text(ctx, 'WHAT THE DAY WAS WORTH', 640, 200, 16, '#8a4a30');
  text(ctx, state.dayGold + ' GOLD', 640, 240, 44, '#2e6b34');
  text(ctx, 'purse ' + state.purse + ' · journal ' + state.journal + '/72 species',
    640, 276, 16, '#6d5638');
  text(ctx, 'bait tin: ' + BAITS.map(b => b.key + ' x' + (state.baitStock[b.key] || 0)).join(' · '),
    640, 298, 13.5, '#6d5638');
  text(ctx, 'TACKLE SHOP · gear owned once', 640, 328, 16, '#8a4a30');
  const stock = [GEAR[1], GEAR[3], GEAR[4]].slice(0, ruleById('eco-ledger').shopRows);
  stock.forEach((item, i) => {
    const y = 356 + i * 42;
    const owned = state.ownedGear.includes(item.id);
    const b = { x:640, y:y - 17, w:308, h:36, action:'buy:' + item.id };
    buttons.push(b);
    ctx.save(); ctx.fillStyle = owned ? '#d8e6c8' : '#efe0c2';
    ctx.beginPath(); ctx.roundRect(b.x, b.y, b.w, b.h, 10); ctx.fill(); ctx.restore();
    text(ctx, item.name + '  r+' + item.reach + ' tension ' + item.tension
      + (item.drag < 1 ? ' drag ' + item.drag : '')
      + (item.redHold ? ' red+' + item.redHold : ''),
      b.x + 12, y + 1, 14, '#2c2119');
    text(ctx, owned ? 'OWNED' : item.price + 'g', b.x + b.w - 12, y + 1, 15,
      '#8a4a30', 'right');
  });
  const baitBuys = [BAITS[4], BAITS[0]].slice(0, ruleById('eco-shop').baitRows);
  baitBuys.forEach((bait, i) => {
    const b = { x:640 + i * 158, y:472, w:150, h:36, action:'buy-bait:' + bait.key };
    buttons.push(b);
    ctx.save(); ctx.fillStyle = '#f2c9c0';
    ctx.beginPath(); ctx.roundRect(b.x, b.y, b.w, b.h, 10); ctx.fill(); ctx.restore();
    text(ctx, '+ ' + bait.label + ' ' + bait.price + 'g +' + bait.window + 'ms',
      b.x + b.w / 2, b.y + 19, 13, '#2c2119', 'center');
  });
  if (state.shopNote){
    text(ctx, state.shopNote, 640, 526, 13.5, '#8a4a30');
  }
  const next = { x:640, y:538, w:308, h:42, action:'next-day' };
  buttons.push(next);
  ctx.save(); ctx.fillStyle = '#2e6b8a';
  ctx.beginPath(); ctx.roundRect(next.x, next.y, next.w, next.h, 13); ctx.fill(); ctx.restore();
  text(ctx, 'NEXT DAY 07:00 (Enter)', next.x + next.w / 2, next.y + 22, 17, '#ffffff', 'center');
  text(ctx, 'SELL · HOLD FOR DUSK · RELEASE = journal honour', 76, 548, 16, '#6d5638');
  text(ctx, 'lures: Dart fast · Frog hop · Moth flutter · Shad swim',
    76, 574, 13.5, '#8a4a30');
}
