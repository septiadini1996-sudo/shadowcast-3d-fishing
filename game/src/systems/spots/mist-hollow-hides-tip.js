export const rule = { id:'mist-hollow', label:'Mist Hollow hides tip', shadow:2, depth:1, price:1.04,
  cover:0.9, window:28, hue:168 };
export function apply(ctx){ return { ...ctx, shadow:ctx.shadow + 2, window:ctx.window + rule.window, cover:rule.cover }; }
