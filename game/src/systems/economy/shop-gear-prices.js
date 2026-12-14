// Economy: shop gear prices are real purse decisions.
export const rule = { id:'eco-shop', label:'Shop gear prices', items:6 };
export function apply(ctx){ return { ...ctx, note:'shop open' }; }
