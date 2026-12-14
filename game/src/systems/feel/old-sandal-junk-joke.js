// Feel: a failed cast can hook an OLD SANDAL for +0 gold.
export const rule = { id:'feel-sandal', label:'Old sandal junk joke', gold:0 };
export function apply(ctx){ return { ...ctx, ev:ctx.ev + 0, note:'OLD SANDAL +0' }; }
