// Clear sky: the sharpest shadow edge of the day.
export const rule = { id:'clear', label:'Clear sky sharp shadow', shadow:2, price:1.05 };
export function apply(ctx){ return { ...ctx, shadow:ctx.shadow + 2 }; }
