// Rarity prices curve to mythic base 178, dusk 210.
export const rule = { id:'eco-rarity', label:'Rarity price curve', mythic:178 };
export function apply(ctx){ return { ...ctx, ev:ctx.ev + 6 }; }
