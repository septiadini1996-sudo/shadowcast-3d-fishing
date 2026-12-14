import { shadowTip } from './shadow-length-from-sun.js';
import { speciesNearDepth } from '../data/catalogue-of-72-species.js';
import { SPOTS } from '../data/spots-24-shadow-water.js';
import { LURES } from '../data/lures-48-silhouettes.js';
// PLAN before commit: four moves, each priced in expected gold from the same forecast.
export function expectedGold(tip, hour){
  const near = speciesNearDepth(tip.depth).slice(0, 6);
  const mean = near.reduce((a,s) => a + s.price, 0) / near.length;
  const dusk = hour >= 16 ? 1.18 : 1;
  return Math.round(mean * dusk * (0.72 + Math.min(0.5, tip.tip / 90)));
}
export function planMoves(state){
  const now = shadowTip(state.hour, state.spot, state.weather, state.lure, state.gearReach);
  const later = shadowTip(state.hour + 1, state.spot, state.weather, state.lure, state.gearReach);
  const movedSpot = SPOTS[(SPOTS.indexOf(state.spot) + 5) % SPOTS.length];
  const moved = shadowTip(state.hour, movedSpot, state.weather, state.lure, state.gearReach);
  const swapLure = LURES[(LURES.indexOf(state.lure) + 13) % LURES.length];
  const swapped = shadowTip(state.hour, state.spot, state.weather, swapLure, state.gearReach);
  const moves = [
    { key:'cast', label:'CAST NOW', tip:now, ev:expectedGold(now, state.hour), note:'tip ' + now.tip + 'm' },
    { key:'wait', label:'WAIT 1H', tip:later, ev:expectedGold(later, state.hour + 1) - 60, note:'shadow ' + later.shadow + 'm, price cools' },
    { key:'move', label:'MOVE SPOT', tip:moved, ev:expectedGold(moved, state.hour) - 6, note:movedSpot.name },
    { key:'swap', label:'SWAP LURE', tip:swapped, ev:expectedGold(swapped, state.hour) - 3, note:swapLure.name },
  ];
  moves.sort((a,b) => b.ev - a.ev);
  moves[0].best = true;
  return moves;
}
export function forecastRows(state){
  return [0,1,2].map(k => {
    const hour = state.hour + k;
    const tip = shadowTip(hour, state.spot, state.weather, state.lure, state.gearReach);
    return { hour, label: String(hour).padStart(2,'0') + ':00', shadow: tip.shadow, tip: tip.tip };
  });
}
