// Species: weight follows rarity and form.
export const rule = { id:'sp-weight', label:'Weight by rarity', mythic:11.7 };
export function apply(ctx){ return { ...ctx, ev:ctx.ev + 4 }; }
