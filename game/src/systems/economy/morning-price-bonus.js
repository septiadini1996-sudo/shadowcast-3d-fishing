// Economy: morning market pays eight percent more.
export const rule = { id:'eco-morning', label:'Morning price bonus', bonus:1.08 };
export function apply(ctx){ return { ...ctx, ev:Math.round(ctx.ev * rule.bonus) }; }
