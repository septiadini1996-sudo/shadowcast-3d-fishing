export const rule = { id:'ferry-crossing', label:'Ferry Crossing wake cuts', shadow:-2, depth:0, price:1.12 };
export function apply(ctx){ return { ...ctx, shadow:ctx.shadow - 2, window:ctx.window - 25 }; }
