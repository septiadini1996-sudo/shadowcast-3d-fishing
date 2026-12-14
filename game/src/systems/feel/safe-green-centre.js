// Feel: green SAFE narrows as rarity rises; mythic hands get 31-53.
export const rule = { id:'feel-safe', label:'Safe green centre',
  zones:[[16,72],[19,68],[22,64],[25,60],[28,56],[31,53]] };
export function apply(ctx){
  const z = rule.zones[Math.min(6, Math.max(1, ctx.rarity || 3)) - 1];
  return { ...ctx, safe:z, note:ctx.tension >= z[0] && ctx.tension <= z[1] ? 'SAFE' : 'edge' };
}
