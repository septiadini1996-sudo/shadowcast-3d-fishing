// Economy: purse gold carries into tomorrow's gear.
export const rule = { id:'eco-purse', label:'Purse carries forward', start:212 };
export function apply(ctx){ return { ...ctx, ev:ctx.ev + 0 }; }
