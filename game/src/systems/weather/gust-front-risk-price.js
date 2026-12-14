// Gust front: risky window, fish feed before the blow.
export const rule = { id:'gust-front', label:'Gust front risk price', shadow:1, window:-50 };
export function apply(ctx){ return { ...ctx, window:ctx.window - 50, ev:ctx.ev + 8 }; }
