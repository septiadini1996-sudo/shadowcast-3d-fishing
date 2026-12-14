export const rule = { id:'clear', label:'Clear sky sharp shadow', shadow:2, price:1.05,
  light:1, cloud:0.25, rain:0, mist:0 };
export function apply(ctx){ return { ...ctx, shadow:ctx.shadow + 2 }; }
