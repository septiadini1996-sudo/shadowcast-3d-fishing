// Rain veil: dim shadow, bold fish, honest prices.
export const rule = { id:'rain-veil', label:'Rain veil bold fish', shadow:-3, price:1.1 };
export function apply(ctx){ return { ...ctx, shadow:ctx.shadow - 3, window:ctx.window + 30 }; }
