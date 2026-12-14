// Decision: MOVE SPOT buys new shadow water for travel time.
export const rule = { id:'dec-move', label:'Move spot trade', cost:6 };
export function apply(ctx){ return { ...ctx, ev:ctx.ev - rule.cost }; }
