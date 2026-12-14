export const rule = { id:'overcast', label:'Overcast short shadow', shadow:-2, price:0.95,
  light:0.48, cloud:1, rain:0, mist:0.18 };
export function apply(ctx){ return { ...ctx, shadow:ctx.shadow - 2 }; }
