// Heron Roost: where the heron watches, the shadow finds fish sooner.
export const rule = { id:'heron-roost', label:'Heron Roost marks fish', shadow:2, depth:0, price:1.04 };
export function apply(ctx){ return { ...ctx, shadow:ctx.shadow + 2, ev:ctx.ev + 6 }; }
