export const rule = { id:'willow-bend', label:'Willow Bend softens rings', shadow:1, depth:1, price:1.12,
  cover:0.64, window:46, hue:96 };
export function apply(ctx){ return { ...ctx, window:ctx.window + rule.window, cover:rule.cover }; }
