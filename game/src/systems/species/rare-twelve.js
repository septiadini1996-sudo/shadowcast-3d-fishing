// Species: twelve rare fish ending in the six-star mythic.
export const rule = { id:'sp-rare', label:'Rare twelve', count:12, depth:26 };
export function apply(ctx){ return { ...ctx, ev:ctx.ev + 9 }; }
