// Brass reel: smooth drag turns panic into pressure.
export const rule = { id:'reel-brass', label:'Brass reel smooth drag', reach:0, tension:-10, price:80 };
export function apply(ctx){ return { ...ctx, window:ctx.window + 20 }; }
