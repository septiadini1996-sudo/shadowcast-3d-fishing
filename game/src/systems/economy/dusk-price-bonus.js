// Economy: dusk buyers pay eighteen percent more.
export const rule = { id:'eco-dusk', label:'Dusk price bonus', bonus:1.18 };
export function apply(ctx){ return { ...ctx, ev:Math.round(ctx.ev * rule.bonus) }; }
