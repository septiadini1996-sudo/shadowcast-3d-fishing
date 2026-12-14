export const rule = { id:'dec-move', label:'Move spot trade', cost:6, minutes:20, step:5 };
export function apply(ctx){ return { ...ctx, ev:ctx.ev - rule.cost }; }
