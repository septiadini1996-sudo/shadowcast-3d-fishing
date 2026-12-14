// Decision: HOLD waits for the dusk buyer, one bonus only.
export const rule = { id:'dec-hold', label:'Hold for dusk', bonus:1.1 };
export function apply(ctx){ return { ...ctx, ev:Math.round(ctx.ev * rule.bonus) }; }
