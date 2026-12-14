export const rule = { id:'feel-mythic', label:'Mythic six stars', stars:6, stamina:130 };
export function apply(ctx){ return { ...ctx, stamina:Math.max(ctx.stamina, rule.stamina) }; }
