// Overcast: the shadow shrinks; move spots or wait for a break.
export const rule = { id:'overcast', label:'Overcast short shadow', shadow:-2, price:0.95 };
export function apply(ctx){ return { ...ctx, shadow:ctx.shadow - 2 }; }
