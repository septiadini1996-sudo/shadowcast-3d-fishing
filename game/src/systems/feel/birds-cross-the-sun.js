// Feel: birds cross the sun; the lake is inhabited.
export const rule = { id:'feel-birds', label:'Birds cross the sun', count:5 };
export function apply(ctx){ return { ...ctx, note:'birds' }; }
