export const rule = { id:'sp-deep', label:'Deep twelve', count:12, depth:24,
  body:[1.08,0.9,1.05,1.28], pattern:'spots', sat:30, light:-5 };
export function apply(ctx){ return { ...ctx, ev:ctx.ev + 6 }; }
