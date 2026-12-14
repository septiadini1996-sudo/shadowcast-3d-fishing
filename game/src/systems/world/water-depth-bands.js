export const rule = { id:'world-bands', label:'Water depth bands', bands:26, reflect:0.34, nearDark:0.38 };
export function apply(ctx){ return { ...ctx, depth:ctx.depth + 0 }; }
