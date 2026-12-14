// Willow rod: soft first hands, honest bend.
export const rule = { id:'rod-willow', label:'Willow rod first hands', reach:0, tension:0, price:40 };
export function apply(ctx){ return { ...ctx, note:'soft hands' }; }
