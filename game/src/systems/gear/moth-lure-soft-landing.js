// Moth silhouette: soft landing for fly feeders.
export const rule = { id:'lure-moth', label:'Moth lure soft landing', reach:0, window:70 };
export function apply(ctx){ return { ...ctx, window:ctx.window + 70, depth:ctx.depth - 1 }; }
