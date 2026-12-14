// Species: twelve marsh fish for cut-shadow spots.
export const rule = { id:'sp-marsh', label:'Marsh twelve', count:12, depth:13 };
export function apply(ctx){ return { ...ctx, window:ctx.window + 15 }; }
