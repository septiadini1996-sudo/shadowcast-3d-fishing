export const rule = { id:'dec-sell', label:'Sell now cash', bonus:1.0 };
export function apply(ctx){ return { ...ctx, ev:Math.round(ctx.ev * rule.bonus) }; }
