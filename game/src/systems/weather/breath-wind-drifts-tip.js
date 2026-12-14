// Breath wind: drifts the tip one metre deeper.
export const rule = { id:'breath', label:'Breath wind drifts tip', shadow:1, window:10 };
export function apply(ctx){ return { ...ctx, shadow:ctx.shadow + 1, window:ctx.window + 10 }; }
