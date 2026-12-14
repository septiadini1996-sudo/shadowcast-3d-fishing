export const rule = { id:'thin-cloud', label:'Thin cloud soft edge', shadow:1, price:1.0,
  light:0.82, cloud:0.55, rain:0, mist:0.08 };
export function apply(ctx){ return { ...ctx, window:ctx.window + 20 }; }
