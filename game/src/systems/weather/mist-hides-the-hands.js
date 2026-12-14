export const rule = { id:'mist', label:'Mist hides the hands', shadow:-1, price:1.12,
  light:0.68, cloud:0.62, rain:0, mist:1 };
export function apply(ctx){ return { ...ctx, depth:ctx.depth + 1, window:ctx.window + 25 }; }
