// Decision: WAIT trades an hour for shadow and loses price heat.
export const rule = { id:'dec-wait', label:'Wait one hour trade', cost:60 };
export function apply(ctx){ return { ...ctx, ev:ctx.ev - rule.cost, shadow:ctx.shadow + 5 }; }
