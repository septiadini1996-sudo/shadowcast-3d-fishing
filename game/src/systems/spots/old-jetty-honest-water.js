// Old Jetty: honest water, no bonus, no trick - the measuring spot.
export const rule = { id:'old-jetty', label:'Old Jetty honest water', shadow:0, depth:0, price:1.12 };
export function apply(ctx){ return { ...ctx, note:'honest water' }; }
