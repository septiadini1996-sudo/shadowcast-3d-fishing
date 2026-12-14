// World: strike rings flatten into perspective ellipses.
export const rule = { id:'world-rings', label:'Rings ellipse perspective', flat:0.24 };
export function apply(ctx){ return { ...ctx, window:ctx.window + 5 }; }
