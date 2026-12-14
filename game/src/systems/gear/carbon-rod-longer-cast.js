// Carbon rod: two metres more cast, calmer tension.
export const rule = { id:'rod-carbon', label:'Carbon rod longer cast', reach:2, tension:-6, price:120 };
export function apply(ctx){ return { ...ctx, shadow:ctx.shadow + 0, depth:ctx.depth + 2 }; }
