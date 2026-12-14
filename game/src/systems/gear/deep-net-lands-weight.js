// Deep net: the last metre stops being a coin flip.
export const rule = { id:'net-deep', label:'Deep net lands weight', reach:0, tension:-4, price:65 };
export function apply(ctx){ return { ...ctx, ev:ctx.ev + 5 }; }
