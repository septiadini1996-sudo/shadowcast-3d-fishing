export const rule = { id:'world-bow', label:'Boat bow foreground', planks:4 };
export function apply(ctx){ return { ...ctx, note:'bow' }; }
