// Longshadow rod: built to throw a shadow into mythic water.
export const rule = { id:'rod-longshadow', label:'Longshadow rod deep tip', reach:4, tension:-12, price:260 };
export function apply(ctx){ return { ...ctx, depth:ctx.depth + 4, ev:ctx.ev + 10 }; }
