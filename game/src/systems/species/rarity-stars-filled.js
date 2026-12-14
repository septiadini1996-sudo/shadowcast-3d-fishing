// Species: rarity stars filled and empty, mythic six.
export const rule = { id:'sp-stars', label:'Rarity stars filled', max:6 };
export function apply(ctx){ return { ...ctx, note:'★★★★★☆' }; }
