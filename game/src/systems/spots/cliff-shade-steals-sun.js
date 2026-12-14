export const rule = { id:'cliff-shade', label:'Cliff Shade steals sun', shadow:-2, depth:1, price:1.04 };
export function apply(ctx){ return { ...ctx, shadow:ctx.shadow - 2, window:ctx.window - 30 }; }
