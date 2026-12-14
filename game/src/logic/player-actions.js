import { makeRng } from '../core/seeded-rng.js';
import { shadowTip } from './shadow-length-from-sun.js';
import { speciesAtTip, formAtTip, weightFor } from './species-at-the-shadow-tip.js';
import { judgeHook, junkOnFailedCast, strikeRing } from './hook-window-and-rings.js';
import { staminaFor, fightStep } from './fight-tension-and-stamina.js';
import { settleCatch, sellHeldAtDusk } from './economy-sell-hold-release.js';
import { SPOTS } from '../data/spots-24-shadow-water.js';
import { LURES } from '../data/lures-48-silhouettes.js';
import { weatherAt } from '../data/hours-12-and-weather-36.js';
import { gearById } from '../data/baits-gear-and-shop.js';
// Every button does real work: cast, wait, move, swap, hook, reel, ease, sell, buy.
export function applyAction(state, action){
  const rng = makeRng(state.seed + state.caught * 97 + state.hour * 13 + state.log.length);
  if (action === 'sound'){ state.sound = !state.sound; return 'sound'; }
  if (action === 'start'){ state.phase = 'plan'; return 'cast'; }
  if (action === 'menu'){ state.phase = 'menu'; return null; }
  if (action === 'codex'){ state.phase = 'codex'; return null; }
  if (action === 'ledger'){ state.phase = 'ledger'; return null; }
  if (action === 'help'){ state.phase = 'help'; return null; }
  if (action === 'codex-next'){ state.codexPage = (state.codexPage + 1) % 4; return null; }
  if (action === 'codex-prev'){ state.codexPage = (state.codexPage + 3) % 4; return null; }
  if (action === 'wait'){
    state.hour = Math.min(17, state.hour + 1);
    state.weather = weatherAt(state.hour * 3 + state.day);
    state.phase = 'plan'; state.message = 'The shadow grows longer.';
    return null;
  }
  if (action === 'move'){
    state.spot = SPOTS[(SPOTS.indexOf(state.spot) + 5) % SPOTS.length];
    state.phase = 'plan'; state.message = 'Moved to ' + state.spot.name + '.';
    return null;
  }
  if (action === 'swap'){
    state.lure = LURES[(LURES.indexOf(state.lure) + 13) % LURES.length];
    state.phase = 'plan'; state.message = 'Tied on ' + state.lure.name + '.';
    return null;
  }
  if (action === 'cast'){
    const tip = shadowTip(state.hour, state.spot, state.weather, state.lure, state.gearReach);
    const species = speciesAtTip(tip, state.lure, state.bait, rng);
    const form = formAtTip(tip, rng);
    state.pending = { species, form, name:species.name, weight:weightFor(species, form, rng),
      base:species.price, formPrice:form.price };
    state.ring = 1; state.phase = 'bite'; state.message = 'Something reads the shadow...';
    return 'cast';
  }
  if (action === 'hook'){
    const verdict = judgeHook(state.ring, state.pending.species, 0, 400);
    if (!verdict.ok){
      state.junk = junkOnFailedCast(rng);
      state.message = state.junk.name + ' +0 GOLD - ' + state.junk.note;
      state.pending = null; state.phase = 'plan';
      return 'splash';
    }
    const stamina = staminaFor(state.pending.species, state.pending.form);
    state.fight = { stamina, maxStamina:stamina, tension:30, distance:9.7, zone:'SAFE', done:false, snapped:false };
    state.phase = 'fight'; state.message = verdict.why + '!';
    return 'hook';
  }
  if (action === 'reel' || action === 'ease'){
    state.fight = fightStep(state.fight, action, rng);
    if (state.fight.snapped){
      state.message = 'The line snapped in the red.';
      state.pending = null; state.phase = 'plan';
      return 'snap';
    }
    if (state.fight.done){ state.phase = 'caught'; state.message = 'Landed with weight.'; return 'splash'; }
    return null;
  }
  if (action === 'sell' || action === 'hold' || action === 'release'){
    settleCatch(state, action);
    state.phase = 'ledger';
    return 'coin';
  }
  if (action.startsWith('buy:')){
    const item = gearById(action.slice(4));
    if (state.purse >= item.price){
      state.purse -= item.price;
      state.gearReach += item.reach;
      state.gearTension += item.tension;
      state.shopNote = 'Bought ' + item.name + '.';
      return 'coin';
    }
    state.shopNote = 'Not enough gold for ' + item.name + '.';
    return null;
  }
  if (action === 'next-day'){
    sellHeldAtDusk(state);
    state.day += 1; state.hour = 6; state.caught = 0; state.dayGold = 0; state.log = [];
    state.weather = weatherAt(state.day * 7);
    state.phase = 'plan';
    return null;
  }
  return null;
}
export function tickBite(state, dt){
  if (state.phase !== 'bite' || !state.pending) return;
  state.ringTimer = (state.ringTimer || 0) + dt;
  if (state.ringTimer > 0.85){
    state.ringTimer = 0;
    state.ring = state.ring % 3 + 1;
    if (state.ring === strikeRing(state.pending.species)) state.message = 'STRIKE RING - HOOK!';
  }
}
