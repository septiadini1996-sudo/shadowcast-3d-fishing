// World: sixty-four pines stand at real shore depth.
export const rule = { id:'world-pines', label:'Pine shore depth', trees:64 };
export function apply(ctx){ return { ...ctx, note:'pine shore' }; }
