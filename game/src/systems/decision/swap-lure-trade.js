// Decision: SWAP LURE changes silhouette and species drawn.
export const rule = { id:'dec-swap', label:'Swap lure trade', cost:3 };
export function apply(ctx){ return { ...ctx, ev:ctx.ev - rule.cost }; }
