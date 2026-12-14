export const rule = { id:'headwind', label:'Headwind shortens all', shadow:-2, window:-35, gust:0.66, lean:-0.55 };
export function apply(ctx){ return { ...ctx, shadow:ctx.shadow - 2, window:ctx.window - 35 }; }
