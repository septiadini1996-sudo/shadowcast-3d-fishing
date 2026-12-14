export const rule = { id:'feel-glitter', label:'Sun glitter on water', lanes:130,
  alpha:0.62, width:1.35, road:0.86, reflection:0.78 };
export function apply(ctx){
  return { ...ctx, ev:ctx.ev + 1, sunRoad:rule.road,
    reflection:rule.reflection };
}
