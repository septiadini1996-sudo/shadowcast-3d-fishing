// Headwind: shortens cast, shadow and patience.
export const rule = { id:'headwind', label:'Headwind shortens all', shadow:-2, window:-35 };
export function apply(ctx){ return { ...ctx, shadow:ctx.shadow - 2, window:ctx.window - 35 }; }
