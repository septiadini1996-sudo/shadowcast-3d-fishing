// Mist: hides the hands, so deep fish commit.
export const rule = { id:'mist', label:'Mist hides the hands', shadow:-1, price:1.12 };
export function apply(ctx){ return { ...ctx, depth:ctx.depth + 1, window:ctx.window + 25 }; }
