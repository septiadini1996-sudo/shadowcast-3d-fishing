// Feel: sun glitter lanes point at the shadow water.
export const rule = { id:'feel-glitter', label:'Sun glitter on water', lanes:130 };
export function apply(ctx){ return { ...ctx, ev:ctx.ev + 1 }; }
