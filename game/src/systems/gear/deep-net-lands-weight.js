export const rule = { id:'net-deep', label:'Deep net lands weight', reach:0, tension:-4, price:65, landing:1.8 };
export function apply(ctx){ return { ...ctx, ev:ctx.ev + 5 }; }
