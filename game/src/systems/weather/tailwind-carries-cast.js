export const rule = { id:'tailwind', label:'Tailwind carries cast', shadow:2, window:15, gust:0.42, lean:0.3 };
export function apply(ctx){ return { ...ctx, shadow:ctx.shadow + 2, window:ctx.window + 15 }; }
