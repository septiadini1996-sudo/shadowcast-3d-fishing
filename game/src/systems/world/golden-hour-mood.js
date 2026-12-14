// World: golden hour mood carries sky and water together.
export const rule = { id:'world-golden', label:'Golden hour mood', hour:16 };
export function apply(ctx){ return { ...ctx, ev:ctx.ev + 3 }; }
