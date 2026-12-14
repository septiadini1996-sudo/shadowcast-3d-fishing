// Calm wind: rings stay true circles.
export const rule = { id:'calm', label:'Calm wind true rings', shadow:0, window:0 };
export function apply(ctx){ return { ...ctx, note:'true rings' }; }
