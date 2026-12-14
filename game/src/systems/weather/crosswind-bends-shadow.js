// Crosswind: bends the shadow sideways off the deep line.
export const rule = { id:'crosswind', label:'Crosswind bends shadow', shadow:-1, window:-20 };
export function apply(ctx){ return { ...ctx, bend:0.7, window:ctx.window - 20 }; }
