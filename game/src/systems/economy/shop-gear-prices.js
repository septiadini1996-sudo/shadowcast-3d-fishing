export const rule = { id:'eco-shop', label:'Shop gear prices', items:6, baitRows:2 };
export function apply(ctx){ return { ...ctx, note:'shop open' }; }
