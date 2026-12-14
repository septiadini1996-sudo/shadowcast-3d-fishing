export const rule = { id:'feel-birds', label:'Birds cross the sun', count:5, altitude:96, spacing:58 };
export function apply(ctx){ return { ...ctx, note:'birds' }; }
