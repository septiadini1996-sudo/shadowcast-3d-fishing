// Thin cloud: a soft edge fish trust sooner.
export const rule = { id:'thin-cloud', label:'Thin cloud soft edge', shadow:1, price:1.0 };
export function apply(ctx){ return { ...ctx, window:ctx.window + 20 }; }
