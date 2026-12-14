// Species: twelve shallows fish for short morning shadows.
export const rule = { id:'sp-shallows', label:'Shallows twelve', count:12, depth:8 };
export function apply(ctx){ return { ...ctx, depth:Math.min(ctx.depth, rule.depth + 4) }; }
