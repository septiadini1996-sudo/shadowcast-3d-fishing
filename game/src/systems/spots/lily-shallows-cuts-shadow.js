// Lily Shallows: pads cut the shadow short but calm the strike rings.
export const rule = { id:'lily-shallows', label:'Lily Shallows cuts shadow', shadow:-1, depth:0, price:1.08 };
export function apply(ctx){ return { ...ctx, shadow:ctx.shadow + rule.shadow, window:ctx.window + 40 }; }
