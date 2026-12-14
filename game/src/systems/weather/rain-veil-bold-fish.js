export const rule = { id:'rain-veil', label:'Rain veil bold fish', shadow:-3, price:1.1,
  light:0.55, cloud:0.9, rain:1, mist:0.22 };
export function apply(ctx){ return { ...ctx, shadow:ctx.shadow - 3, window:ctx.window + 30 }; }
