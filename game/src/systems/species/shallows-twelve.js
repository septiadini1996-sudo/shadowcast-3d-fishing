export const rule = { id:'sp-shallows', label:'Shallows twelve', count:12, depth:8,
  body:[0.92,1.18,0.82,1.15], pattern:'bars', sat:44, light:3 };
export function apply(ctx){ return { ...ctx, depth:Math.min(ctx.depth, rule.depth + 4) }; }
