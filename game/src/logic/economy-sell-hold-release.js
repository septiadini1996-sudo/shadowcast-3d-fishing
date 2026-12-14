// Sell now, hold for the dusk buyer, or release for journal honour. One bonus, never two.
export function priceCatch(catchRow, hour, spot){
  const dusk = hour >= 16 ? 1.18 : hour <= 8 ? 1.08 : 1;
  return Math.round(catchRow.base * catchRow.formPrice * dusk * spot.price);
}
export function settleCatch(state, choice){
  const row = state.pending;
  if (!row) return state;
  if (choice === 'release'){
    state.journal += 1;
    state.log.push({ ...row, gold:0, fate:'released' });
  } else if (choice === 'hold'){
    state.held.push(row);
    state.log.push({ ...row, gold:0, fate:'held for dusk' });
  } else {
    const gold = priceCatch(row, state.hour, state.spot);
    state.dayGold += gold;
    state.purse += gold;
    state.log.push({ ...row, gold, fate:'sold' });
  }
  state.caught += 1;
  state.pending = null;
  return state;
}
export function sellHeldAtDusk(state){
  let total = 0;
  for (const row of state.held) total += Math.round(priceCatch(row, 17, state.spot) * 1.1);
  state.dayGold += total;
  state.purse += total;
  state.held = [];
  return total;
}
