import { makeRng } from '../core/seeded-rng.js';
import { shadowTip } from './shadow-length-from-sun.js';
import { speciesAtTip, formAtTip, weightFor } from './species-at-the-shadow-tip.js';
import { judgeHook, junkOnFailedCast, strikeRing, hookWindow, ringAtPhase,
  hookOffsetMs } from './hook-window-and-rings.js';
import { staminaFor, safeZone, fightStep } from './fight-tension-and-stamina.js';
import { settleCatch, sellHeldAtDusk } from './economy-sell-hold-release.js';
import { CAST_MINUTES } from './plan-four-moves-with-ev.js';
import { SPOTS } from '../data/spots-24-shadow-water.js';
import { LURES } from '../data/lures-48-silhouettes.js';
import { weatherAt, FIRST_HOUR, LAST_HOUR } from '../data/hours-12-and-weather-36.js';
import { gearById, gearTotals, baitByKey } from '../data/baits-gear-and-shop.js';
import { ruleById } from '../systems/all-systems-registry.js';
function advanceMinutes(state, minutes){
  state.minute += minutes;
  while (state.minute >= 60){ state.minute -= 60; state.hour += 1; }
  if (state.hour > LAST_HOUR){
    state.hour = LAST_HOUR; state.minute = 59; state.phase = 'ledger';
    state.message = 'Last light. The ledger closes the day.';
    return false;
  }
  return true;
}
export function applyAction(state, action){
  const rng = makeRng(state.seed + state.caught * 97 + state.hour * 13
    + state.log.length + state.casts * 31);
  const simple = { start:'plan', menu:'menu', codex:'codex', ledger:'ledger', help:'help' };
  if (action === 'sound'){ state.sound = !state.sound; return 'sound'; }
  if (simple[action]){ state.phase = simple[action]; return action === 'start' ? 'cast' : null; }
  if (action === 'codex-next'){ state.codexPage = (state.codexPage + 1) % 4; return null; }
  if (action === 'codex-prev'){ state.codexPage = (state.codexPage + 3) % 4; return null; }
  if (action.startsWith('bait:')){
    state.bait = action.slice(5);
    state.message = baitByKey(state.bait).label + ' on the hook, '
      + (state.baitStock[state.bait] || 0) + ' in the tin.';
    return null;
  }
  if (action === 'wait'){
    if (state.hour >= LAST_HOUR){
      state.message = 'No lake hours left today.'; state.phase = 'ledger'; return null;
    }
    state.hour += 1; state.minute = 0;
    state.weather = weatherAt(state.hour * 3 + state.day);
    state.phase = 'plan'; state.message = 'The shadow grows longer.';
    return null;
  }
  if (action === 'move' || action === 'swap'){
    const rule = ruleById(action === 'move' ? 'dec-move' : 'dec-swap');
    if (action === 'move'){
      state.spot = SPOTS[(SPOTS.indexOf(state.spot) + rule.step) % SPOTS.length];
      state.message = 'Moved to ' + state.spot.name + '.';
    } else {
      state.lure = LURES[(LURES.indexOf(state.lure) + rule.step) % LURES.length];
      state.message = 'Tied on ' + state.lure.name + '.';
    }
    state.phase = 'plan'; advanceMinutes(state, rule.minutes);
    return null;
  }
  if (action === 'cast'){
    const baitKey = (state.baitStock[state.bait] || 0) > 0 ? state.bait : null;
    if (baitKey) state.baitStock[baitKey] -= 1;
    state.casts += 1;
    const tip = shadowTip(state.hour, state.spot, state.weather, state.lure, state.gearReach);
    const species = speciesAtTip(tip, state.lure, baitKey, rng);
    const form = formAtTip(tip, rng);
    state.pending = { species, form, name:species.name,
      weight:weightFor(species, form, rng), base:species.price,
      formPrice:form.price, baitUsed:baitKey };
    state.hookWindowMs = hookWindow(species, form, state.lure, baitKey,
      state.weather, tip.windowBonus);
    state.ringPhaseMs = 0; state.ring = 1; state.phase = 'bite';
    state.castAt = state.time || 0;
    state.message = baitKey
      ? baitByKey(baitKey).label + ' eaten. Something reads the shadow...'
      : 'No ' + baitByKey(state.bait).label + ' left - bare cast, narrow window.';
    advanceMinutes(state, CAST_MINUTES);
    if (state.phase === 'ledger') state.phase = 'bite';
    return 'cast';
  }
  if (action === 'hook'){
    if (!state.pending) return null;
    state.ring = ringAtPhase(state.ringPhaseMs);
    state.lastHookOffsetMs = hookOffsetMs(state.ringPhaseMs, state.pending.species);
    const verdict = judgeHook(state.ring, state.pending.species,
      state.lastHookOffsetMs, state.hookWindowMs);
    if (!verdict.ok){
      state.junk = junkOnFailedCast(rng);
      state.message = state.junk.name + ' +0 GOLD - ' + verdict.why
        + ' (' + state.lastHookOffsetMs + 'ms)';
      state.pending = null; state.phase = 'plan';
      return 'splash';
    }
    const stamina = staminaFor(state.pending.species, state.pending.form);
    const rarity = state.pending.species.rarity, safe = safeZone(rarity);
    state.fight = { stamina, maxStamina:stamina, rarity,
      tension:(safe.low + safe.high) / 2, distance:9.7,
      zone:'SAFE', done:false, snapped:false };
    state.phase = 'fight'; state.hookAt = state.time || 0;
    state.fightAt = state.time || 0;
    state.message = verdict.why + ' (' + state.lastHookOffsetMs + 'ms)!';
    return 'hook';
  }
  if (action === 'reel' || action === 'ease'){
    if (!state.fight) return null;
    state.fightAt = state.time || 0;
    state.fight = fightStep(state.fight, action, rng, gearTotals(state.ownedGear));
    if (state.fight.snapped){
      state.message = 'The line snapped in the red.';
      state.pending = null; state.fight = null; state.phase = 'plan';
      return 'snap';
    }
    if (state.fight.done){
      state.phase = 'caught'; state.message = 'Landed with weight.'; return 'splash';
    }
    return null;
  }
  if (action === 'sell' || action === 'hold' || action === 'release'){
    settleCatch(state, action); state.fight = null; state.phase = 'ledger';
    return 'coin';
  }
  if (action.startsWith('buy-bait:')){
    const bait = baitByKey(action.slice(9));
    if (state.purse < bait.price){
      state.shopNote = 'Not enough gold for ' + bait.label + '.'; return null;
    }
    state.purse -= bait.price;
    state.baitStock[bait.key] = (state.baitStock[bait.key] || 0) + 1;
    state.shopNote = 'Bought ' + bait.label + ' x1 (' + state.baitStock[bait.key] + ' in tin).';
    return 'coin';
  }
  if (action.startsWith('buy:')){
    const item = gearById(action.slice(4));
    if (state.ownedGear.includes(item.id)){
      state.shopNote = item.name + ' already owned.'; return null;
    }
    if (state.purse < item.price){
      state.shopNote = 'Not enough gold for ' + item.name + '.'; return null;
    }
    state.purse -= item.price; state.ownedGear.push(item.id);
    const totals = gearTotals(state.ownedGear);
    state.gearReach = totals.reach; state.gearTension = totals.tension;
    state.shopNote = 'Bought ' + item.name + ' (owned once, reach +'
      + totals.reach + ', tension ' + totals.tension + ').';
    return 'coin';
  }
  if (action === 'next-day'){
    sellHeldAtDusk(state);
    state.day += 1; state.hour = FIRST_HOUR; state.minute = 0;
    state.caught = 0; state.dayGold = 0; state.log = []; state.casts = 0;
    state.weather = weatherAt(state.day * 7); state.phase = 'plan';
    state.message = 'Day ' + state.day + '. Bait and gear carried over.';
    return null;
  }
  return null;
}
export function tickBite(state, dt){
  if (state.phase !== 'bite' || !state.pending) return;
  state.ringPhaseMs += dt * 1000;
  state.ring = ringAtPhase(state.ringPhaseMs);
  const offset = hookOffsetMs(state.ringPhaseMs, state.pending.species);
  if (state.ring === strikeRing(state.pending.species)
      && Math.abs(offset) <= state.hookWindowMs / 2)
    state.message = 'STRIKE RING - HOOK! (' + offset + 'ms)';
}
