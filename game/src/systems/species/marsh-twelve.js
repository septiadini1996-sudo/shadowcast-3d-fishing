export const rule = { id:'sp-marsh', label:'Marsh twelve', count:12, depth:13,
  body:[0.98,1.08,0.9,1.02], pattern:'mottle', sat:36, light:-3 };
export function apply(ctx){ return { ...ctx, window:ctx.window + 15 }; }
