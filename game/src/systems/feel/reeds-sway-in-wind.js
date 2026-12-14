// Feel: reeds sway so wind is seen, not only priced.
export const rule = { id:'feel-reeds', label:'Reeds sway in wind', amp:0.08 };
export function apply(ctx){ return { ...ctx, note:'swaying' }; }
