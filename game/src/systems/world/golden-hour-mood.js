export const rule = { id:'world-golden', label:'Golden hour mood', hour:16, wash:0.14, vignette:0.34 };
export function apply(ctx){ return { ...ctx, ev:ctx.ev + 3 }; }
