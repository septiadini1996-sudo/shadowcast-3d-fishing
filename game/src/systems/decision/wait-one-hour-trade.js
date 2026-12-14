// Decision: WAIT spends one real lake hour; its EV is priced from the
// forecast shadow, the hour's price factor and the casts that hour could
// have held, never from a flat penalty.
export const rule = { id:'dec-wait', label:'Wait one hour trade', hours:1 };
export function apply(ctx){
  return { ...ctx, shadow:ctx.shadow + 5, hoursLeft:Math.max(0, (ctx.hoursLeft ?? 12) - rule.hours) };
}
