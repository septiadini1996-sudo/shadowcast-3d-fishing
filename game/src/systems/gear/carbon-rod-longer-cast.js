export const rule = { id:'rod-carbon', label:'Carbon rod longer cast', reach:2, tension:-6, price:120, drag:0.82 };
export function apply(ctx){ return { ...ctx, shadow:ctx.shadow + 0, depth:ctx.depth + 2 }; }
