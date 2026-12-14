export const rule = { id:'dec-swap', label:'Swap lure trade', cost:3, minutes:10, step:13 };
export function apply(ctx){ return { ...ctx, ev:ctx.ev - rule.cost }; }
