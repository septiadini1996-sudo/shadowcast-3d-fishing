// World: reed beds edge the view without burying the water.
export const rule = { id:'world-reeds', label:'Reed beds edges', reeds:26 };
export function apply(ctx){ return { ...ctx, note:'reeds' }; }
