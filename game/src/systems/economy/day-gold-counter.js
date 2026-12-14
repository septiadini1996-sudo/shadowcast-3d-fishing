export const rule = { id:'eco-counter', label:'Day gold counter', visible:1 };
export function apply(ctx){ return { ...ctx, note:'DAY ' + ctx.ev + ' GOLD' }; }
