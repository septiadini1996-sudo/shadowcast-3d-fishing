export const rule = { id:'breath', label:'Breath wind drifts tip', shadow:1, window:10, gust:0.28, lean:0.18 };
export function apply(ctx){ return { ...ctx, shadow:ctx.shadow + 1, window:ctx.window + 10 }; }
