export const rule = { id:'world-fish', label:'Fish facets shaded', facets:9,
  rim:0.58, reflect:0.34, wet:0.72, atmosphere:0.18, shadow:0.42 };
export function apply(ctx){
  return { ...ctx, wet:rule.wet, atmosphere:rule.atmosphere,
    reflect:rule.reflect, note:'wet faceted fish' };
}
