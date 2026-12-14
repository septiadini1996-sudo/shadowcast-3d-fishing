// Mist Hollow: mist hides the tip; fish commit before they see hands.
export const rule = { id:'mist-hollow', label:'Mist Hollow hides tip', shadow:2, depth:1, price:1.04 };
export function apply(ctx){ return { ...ctx, shadow:ctx.shadow + 2, window:ctx.window + 20 }; }
