// Species: twelve deep fish only long shadows reach.
export const rule = { id:'sp-deep', label:'Deep twelve', count:12, depth:24 };
export function apply(ctx){ return { ...ctx, ev:ctx.ev + 6 }; }
