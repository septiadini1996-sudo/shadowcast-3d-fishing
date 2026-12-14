// Decision: deep fish wait for ring two.
export const rule = { id:'dec-ring2', label:'Ring two deep', ring:2, depth:14 };
export function apply(ctx){ return { ...ctx, note:ctx.depth >= rule.depth ? 'ring 2' : 'shallow' }; }
