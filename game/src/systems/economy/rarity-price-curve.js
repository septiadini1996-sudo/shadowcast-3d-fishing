// Economy: rarity base prices curve toward the mythic. The Sturgeon's
// catalogue base is 178 gold; the dusk buyer turns it into 210.
export const rule = { id:'eco-rarity', label:'Rarity price curve', mythic:178 };
export function apply(ctx){ return { ...ctx, ev:ctx.ev + 6 }; }
