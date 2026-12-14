import { shadowTip } from './shadow-length-from-sun.js';
import { speciesNearDepth } from '../data/catalogue-of-72-species.js';
import { SPOTS } from '../data/spots-24-shadow-water.js';
import { LURES } from '../data/lures-48-silhouettes.js';
import { baitByKey } from '../data/baits-gear-and-shop.js';
import { hourAt, LAST_HOUR } from '../data/hours-12-and-weather-36.js';
import { ruleById, applySystem } from '../systems/all-systems-registry.js';
// PLAN before commit: four moves priced from the same forecast. EV is mean
// near-depth catalogue price x hour/spot/weather price x strike chance,
// minus real costs: bait eaten, travel/swap gold and minutes, and the
// fishing time a wait burns. No flat penalty anywhere.
export const CAST_MINUTES = 20;
export function strikeChance(tip){
  return Math.max(0.35, 0.95 - Math.max(0, tip.depth - 24) * 0.05
    - Math.max(0, 12 - tip.depth) * 0.02);
}
export function expectedGold(tip, hour, spot, weather, baitKey){
  const near = speciesNearDepth(tip.depth).slice(0, 6);
  const mean = near.reduce((a, s) => a + s.price, 0) / near.length;
  const baitFactor = baitKey ? 1 : 0.72;
  return Math.round(mean * hourAt(hour).price * spot.price * weather.price
    * strikeChance(tip) * baitFactor);
}
export function planMoves(state){
  const baitLeft = state.baitStock[state.bait] || 0;
  const baitKey = baitLeft > 0 ? state.bait : null;
  const baitCost = baitKey ? baitByKey(baitKey).price : 0;
  const now = shadowTip(state.hour, state.spot, state.weather, state.lure, state.gearReach);
  const castEv = expectedGold(now, state.hour, state.spot, state.weather, baitKey);
  const laterHour = Math.min(LAST_HOUR, state.hour + ruleById('dec-wait').hours);
  const later = shadowTip(laterHour, state.spot, state.weather, state.lure, state.gearReach);
  const laterEv = expectedGold(later, laterHour, state.spot, state.weather, baitKey);
  // Waiting burns an hour that could hold casts; with one bait left it
  // instead preserves that bait for deeper water, so time cost fades.
  const timeCost = baitLeft <= 1 ? 0 : Math.round(castEv * CAST_MINUTES / 60);
  const movedSpot = SPOTS[(SPOTS.indexOf(state.spot) + 5) % SPOTS.length];
  const moved = shadowTip(state.hour, movedSpot, state.weather, state.lure, state.gearReach);
  const swapLure = LURES[(LURES.indexOf(state.lure) + 13) % LURES.length];
  const swapped = shadowTip(state.hour, state.spot, state.weather, swapLure, state.gearReach);
  const ctx = ev => ({ shadow:0, depth:0, window:0, ev, tension:30, stamina:0 });
  const moves = [
    { key:'cast', label:'CAST NOW', tip:now,
      ev:applySystem('dec-cast', ctx(castEv - baitCost)).ev + baitCost,
      note:'tip ' + now.tip + 'm · bait ' + baitLeft + ' left' },
    { key:'wait', label:'WAIT 1H', tip:later, ev:laterEv - timeCost,
      note:'shadow ' + later.shadow + 'm at ' + laterHour + ':00' },
    { key:'move', label:'MOVE SPOT', tip:moved,
      ev:applySystem('dec-move', ctx(
        expectedGold(moved, state.hour, movedSpot, state.weather, baitKey)
        - Math.round(castEv * 20 / 60))).ev,
      note:movedSpot.name },
    { key:'swap', label:'SWAP LURE', tip:swapped,
      ev:applySystem('dec-swap', ctx(
        expectedGold(swapped, state.hour, state.spot, state.weather, baitKey)
        - Math.round(castEv * 10 / 60))).ev,
      note:swapLure.name },
  ];
  moves.sort((a, b) => b.ev - a.ev);
  moves[0].best = true;
  return moves;
}
export function forecastRows(state){
  const rows = ruleById('dec-forecast').rows;
  return Array.from({ length:rows }, (_, k) => {
    const hour = Math.min(LAST_HOUR, state.hour + k);
    const tip = shadowTip(hour, state.spot, state.weather, state.lure, state.gearReach);
    return { hour, label:String(hour).padStart(2, '0') + ':00',
      shadow:tip.shadow, tip:tip.tip };
  });
}
