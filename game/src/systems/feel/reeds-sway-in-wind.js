export const rule = { id:'feel-reeds', label:'Reeds sway in wind', amp:0.08, blur:7, rim:0.42 };
export function apply(ctx){ return { ...ctx, note:'swaying' }; }
