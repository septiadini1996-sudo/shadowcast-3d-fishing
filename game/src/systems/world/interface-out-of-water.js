// World: interface panels hug edges and stay out of the water.
export const rule = { id:'world-interface', label:'Interface out of water', panels:5 };
export function apply(ctx){ return { ...ctx, note:'edges' }; }
