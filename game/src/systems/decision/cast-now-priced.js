// Decision: CAST NOW is priced in expected gold before commit.
export const rule = { id:'dec-cast', label:'Cast now priced', cost:0 };
export function apply(ctx){ return { ...ctx, ev:ctx.ev + 0 }; }
