// Feel: splash crown marks the exact strike point.
export const rule = { id:'feel-splash', label:'Splash crown at tip', drops:14 };
export function apply(ctx){ return { ...ctx, window:ctx.window + 5 }; }
