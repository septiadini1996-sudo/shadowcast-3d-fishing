// World: twenty-six water bands carry the eye to the shore.
export const rule = { id:'world-bands', label:'Water depth bands', bands:26 };
export function apply(ctx){ return { ...ctx, depth:ctx.depth + 0 }; }
