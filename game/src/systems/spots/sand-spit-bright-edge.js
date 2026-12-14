// Sand Spit: bright edge, short shadow, honest small fish.
export const rule = { id:'sand-spit', label:'Sand Spit bright edge', shadow:0, depth:-1, price:1.08 };
export function apply(ctx){ return { ...ctx, depth:ctx.depth - 1 }; }
