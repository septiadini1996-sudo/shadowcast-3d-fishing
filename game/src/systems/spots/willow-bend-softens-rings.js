// Willow Bend: soft current widens every strike ring a little.
export const rule = { id:'willow-bend', label:'Willow Bend softens rings', shadow:1, depth:1, price:1.12 };
export function apply(ctx){ return { ...ctx, window:ctx.window + 35 }; }
