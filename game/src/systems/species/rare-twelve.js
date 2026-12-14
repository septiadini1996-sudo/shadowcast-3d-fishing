export const rule = { id:'sp-rare', label:'Rare twelve', count:12, depth:26,
  body:[1.05,1.02,1.16,1.22], pattern:'scutes', sat:34, light:-2 };
export function apply(ctx){ return { ...ctx, ev:ctx.ev + 9 }; }
