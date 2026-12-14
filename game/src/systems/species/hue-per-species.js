export const rule = { id:'sp-hue', label:'Hue per species', hues:72 };
export function apply(ctx){ return { ...ctx, note:'species colour' }; }
