// Decision: mythic depth strikes ring three, latest and riskiest.
export const rule = { id:'dec-ring3', label:'Ring three mythic', ring:3, depth:24 };
export function apply(ctx){ return { ...ctx, note:ctx.depth >= rule.depth ? 'ring 3' : 'not mythic water' }; }
