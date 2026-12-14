export const rule = { id:'feel-bite', label:'Bite reads in frame', splash:3, ring:2 };
export function apply(ctx){ return { ...ctx, window:ctx.window + 10 }; }
