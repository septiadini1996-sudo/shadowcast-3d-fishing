// Decision: lure silhouette draws its own species family.
export const rule = { id:'dec-silhouette', label:'Silhouette draws species', families:4 };
export function apply(ctx){ return { ...ctx, ev:ctx.ev + 4 }; }
