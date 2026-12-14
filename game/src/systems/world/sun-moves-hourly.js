// World: the sun moves every lake hour and writes shadow.
export const rule = { id:'world-sun', label:'Sun moves hourly', hours:12 };
export function apply(ctx){ return { ...ctx, shadow:ctx.shadow + 1 }; }
