export const rule = { id:'bait-worm', label:'Worm bait honest window', window:120, price:2 };
export function apply(ctx){ return { ...ctx, window:ctx.window + 120 }; }
