export const rule = { id:'world-pines', label:'Pine shore depth', trees:64, haze:0.36, rim:0.62 };
export function apply(ctx){ return { ...ctx, note:'pine shore' }; }
