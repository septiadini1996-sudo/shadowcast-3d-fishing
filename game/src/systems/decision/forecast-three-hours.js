// Decision: forecast shows now, next and then shadow lengths.
export const rule = { id:'dec-forecast', label:'Forecast three hours', rows:3 };
export function apply(ctx){ return { ...ctx, shadow:ctx.shadow + 0 }; }
