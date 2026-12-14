// World: fish are shaded facets, species-coloured, never sprites.
export const rule = { id:'world-fish', label:'Fish facets shaded', facets:9 };
export function apply(ctx){ return { ...ctx, note:'faceted fish' }; }
