export const rule = { id:'dec-cast', label:'Cast now priced', cost:0, minutes:20, bait:1 };
export function apply(ctx){ return { ...ctx, ev:ctx.ev + 0 }; }
