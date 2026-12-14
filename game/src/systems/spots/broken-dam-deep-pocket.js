// Broken Dam: a deep pocket under the spillway holds old fish.
export const rule = { id:'broken-dam', label:'Broken Dam deep pocket', shadow:-1, depth:2, price:1.08 };
export function apply(ctx){ return { ...ctx, depth:ctx.depth + 2, stamina:ctx.stamina + 8 }; }
