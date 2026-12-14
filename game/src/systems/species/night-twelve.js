export const rule = { id:'sp-night', label:'Night twelve', count:12, depth:18,
  body:[1.22,0.72,1.12,0.78], pattern:'bands', sat:26, light:-9 };
export function apply(ctx){ return { ...ctx, ev:ctx.ev + 5 }; }
