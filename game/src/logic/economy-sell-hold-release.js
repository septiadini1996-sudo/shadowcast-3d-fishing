import { hourAt, LAST_HOUR } from '../data/hours-12-and-weather-36.js';
import { applySystem, ruleById } from '../systems/all-systems-registry.js';
// Sell now, hold for the dusk buyer, or release for journal honour. Price is
// catalogue base x form x hour x spot x weather, so weather and spot rules
// move real gold. One dusk bonus, never two.
export function priceCatch(catchRow, hour, spot, weather){
  const weatherPrice = weather ? weather.price : 1;
  return Math.round(catchRow.base * catchRow.formPrice
    * hourAt(hour).price * spot.price * weatherPrice);
}
export function settleCatch(state, choice){
  const row = state.pending;
  if (!row) return state;
  if (choice === 'release'){
    const ruled = applySystem('dec-release',
      { shadow:0, depth:0, window:0, ev:0, tension:30, stamina:0 });
    state.journal = Math.min(ruleById('eco-journal').total,
      state.journal + ruleById('dec-release').journal);
    state.log.push({ ...row, gold:ruled.ev, fate:'released', hour:state.hour });
  } else if (choice === 'hold'){
    state.held.push(row);
    state.log.push({ ...row, gold:0, fate:'held for dusk', hour:state.hour });
  } else {
    const gold = priceCatch(row, state.hour, state.spot, state.weather);
    state.dayGold += gold;
    state.purse += gold;
    state.log.push({ ...row, gold, fate:'sold', hour:state.hour });
  }
  state.caught += 1;
  state.pending = null;
  return state;
}
export function sellHeldAtDusk(state){
  let total = 0;
  for (const row of state.held){
    const duskPrice = priceCatch(row, LAST_HOUR, state.spot, state.weather);
    total += applySystem('eco-once',
      { shadow:0, depth:0, window:0, ev:duskPrice, tension:30, stamina:0 }).ev;
  }
  state.dayGold += total;
  state.purse += total;
  state.held = [];
  return total;
}
