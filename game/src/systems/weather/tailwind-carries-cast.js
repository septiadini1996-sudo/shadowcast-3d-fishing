// Tailwind: carries the cast and the shadow with it.
export const rule = { id:'tailwind', label:'Tailwind carries cast', shadow:2, window:15 };
export function apply(ctx){ return { ...ctx, shadow:ctx.shadow + 2, window:ctx.window + 15 }; }
