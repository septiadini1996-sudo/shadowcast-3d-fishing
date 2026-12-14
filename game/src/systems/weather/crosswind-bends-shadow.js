export const rule = { id:'crosswind', label:'Crosswind bends shadow', shadow:-1, window:-20, gust:0.58, lean:0.72 };
export function apply(ctx){ return { ...ctx, bend:0.7, window:ctx.window - 20 }; }
