// World: two mountain ridges layer the horizon.
export const rule = { id:'world-ridges', label:'Mountain ridges two', ridges:2 };
export function apply(ctx){ return { ...ctx, note:'ridges' }; }
