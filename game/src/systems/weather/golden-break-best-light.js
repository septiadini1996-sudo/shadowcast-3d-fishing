export const rule = { id:'golden-break', label:'Golden break best light', shadow:3, price:1.15,
  light:1.25, cloud:0.42, rain:0, mist:0.04 };
export function apply(ctx){ return { ...ctx, shadow:ctx.shadow + 3, ev:ctx.ev + 10 }; }
