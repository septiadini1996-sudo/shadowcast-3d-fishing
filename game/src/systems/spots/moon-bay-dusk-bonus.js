// Moon Bay: the dusk bonus is written on the water here.
export const rule = { id:'moon-bay', label:'Moon Bay dusk bonus', shadow:2, depth:2, price:1.0 };
export function apply(ctx){ return { ...ctx, shadow:ctx.shadow + 2, ev:ctx.ev + 8 }; }
