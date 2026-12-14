// Feel: the catch lands with weight - splash crown and boat dip.
export const rule = { id:'feel-weight', label:'Catch lands with weight', splash:74, dip:3 };
export function apply(ctx){ return { ...ctx, ev:ctx.ev + 2 }; }
