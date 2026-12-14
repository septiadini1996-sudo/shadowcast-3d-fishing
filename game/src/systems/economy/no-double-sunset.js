// Economy: hold then sell earns one dusk bonus, never two.
export const rule = { id:'eco-once', label:'No double sunset', bonus:1.1 };
export function apply(ctx){ return { ...ctx, ev:Math.round(ctx.ev * rule.bonus) }; }
