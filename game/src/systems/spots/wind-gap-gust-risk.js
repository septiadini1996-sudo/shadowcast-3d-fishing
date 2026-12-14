// Wind Gap: gusts shove the shadow and shrink the window.
export const rule = { id:'wind-gap', label:'Wind Gap gust risk', shadow:-2, depth:-1, price:1.04 };
export function apply(ctx){ return { ...ctx, window:ctx.window - 45, ev:ctx.ev + 4 }; }
