// Frog silhouette: patient rise, wide window.
export const rule = { id:'lure-frog', label:'Frog lure patient rise', reach:1, window:40 };
export function apply(ctx){ return { ...ctx, window:ctx.window + 40 }; }
