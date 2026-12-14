// Species: every species names its favourite bait.
export const rule = { id:'sp-bait', label:'Bait per species', baits:5 };
export function apply(ctx){ return { ...ctx, window:ctx.window + 30 }; }
