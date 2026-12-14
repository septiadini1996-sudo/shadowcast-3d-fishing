// WAIT EV: forecast shadow, hour price, casts forgone.
export const rule = { id:'dec-wait', label:'Wait one hour trade', hours:1 };
export function apply(ctx){
  return { ...ctx, shadow:ctx.shadow + 5, hoursLeft:Math.max(0, (ctx.hoursLeft ?? 12) - rule.hours) };
}
