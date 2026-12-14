export const rule = { id:'world-fish', label:'Fish facets shaded', facets:9, rim:0.58, reflect:0.34 };
export function apply(ctx){ return { ...ctx, note:'faceted fish' }; }
