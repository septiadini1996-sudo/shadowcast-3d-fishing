export const rule = { id:'world-ribbon', label:'Shadow ribbon dark', alpha:0.62, edge:0.72, bend:0.3 };
export function apply(ctx){ return { ...ctx, shadow:ctx.shadow + 0 }; }
