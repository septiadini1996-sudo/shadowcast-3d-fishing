export const rule = { id:'feel-glitter', label:'Sun glitter on water', lanes:130, alpha:0.62, width:1.35 };
export function apply(ctx){ return { ...ctx, ev:ctx.ev + 1 }; }
