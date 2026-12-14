// Birch Inlet: current bends the shadow toward the far bank.
export const rule = { id:'birch-inlet', label:'Birch Inlet bends shadow', shadow:1, depth:0, price:1.0 };
export function apply(ctx){ return { ...ctx, shadow:ctx.shadow + 1, bend:0.4 }; }
