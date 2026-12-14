export const rule = { id:'sp-river', label:'River twelve', count:12, depth:14,
  body:[1.14,0.82,1.18,0.9], pattern:'stripe', sat:38, light:0 };
export function apply(ctx){ return { ...ctx, bend:0.4 }; }
