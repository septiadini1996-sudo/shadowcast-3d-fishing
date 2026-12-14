// Shad silhouette: the shape a sturgeon reads as food.
export const rule = { id:'lure-shad', label:'Shad lure mythic bait', reach:2, window:0 };
export function apply(ctx){ return { ...ctx, depth:ctx.depth + 2, ev:ctx.ev + 7 }; }
