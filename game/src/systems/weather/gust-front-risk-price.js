export const rule = { id:'gust-front', label:'Gust front risk price', shadow:1, window:-50, gust:1, lean:0.88 };
export function apply(ctx){ return { ...ctx, window:ctx.window - 50, ev:ctx.ev + 8 }; }
