// Sturgeon Trench: the only water where a six-star shadow can land.
export const rule = { id:'sturgeon-trench', label:'Sturgeon Trench mythic', shadow:4, depth:3, price:1.12 };
export function apply(ctx){ return { ...ctx, shadow:ctx.shadow + 4, depth:ctx.depth + 3, ev:ctx.ev + 12 }; }
