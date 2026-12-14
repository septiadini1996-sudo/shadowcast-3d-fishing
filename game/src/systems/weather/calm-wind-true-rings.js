export const rule = { id:'calm', label:'Calm wind true rings', shadow:0, window:0, gust:0.08, lean:0 };
export function apply(ctx){ return { ...ctx, note:'true rings' }; }
