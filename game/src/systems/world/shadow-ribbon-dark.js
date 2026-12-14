// World: the shadow ribbon is dark, long and unmissable.
export const rule = { id:'world-ribbon', label:'Shadow ribbon dark', alpha:0.62 };
export function apply(ctx){ return { ...ctx, shadow:ctx.shadow + 0 }; }
