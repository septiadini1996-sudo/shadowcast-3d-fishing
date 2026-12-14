// Economy: each spot carries its own price factor.
export const rule = { id:'eco-spot', label:'Spot price factor', step:0.04 };
export function apply(ctx){ return { ...ctx, ev:Math.round(ctx.ev * (1 + rule.step)) }; }
