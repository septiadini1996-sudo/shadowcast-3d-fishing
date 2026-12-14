export const rule = { id:'feel-splash', label:'Splash crown at tip', drops:14, crown:0.92, rings:3 };
export function apply(ctx){ return { ...ctx, window:ctx.window + 5 }; }
