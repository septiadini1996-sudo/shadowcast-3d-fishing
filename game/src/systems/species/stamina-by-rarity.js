// Species: stamina grows with rarity squared.
export const rule = { id:'sp-stamina', label:'Stamina by rarity', curve:3.1 };
export function apply(ctx){ return { ...ctx, stamina:ctx.stamina + 10 }; }
