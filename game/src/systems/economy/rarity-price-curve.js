// Economy: rarity prices curve steeply toward the mythic.
export const rule = { id:'eco-rarity', label:'Rarity price curve', mythic:210 };
export function apply(ctx){ return { ...ctx, ev:ctx.ev + 6 }; }
