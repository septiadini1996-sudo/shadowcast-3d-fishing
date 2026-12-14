export const rule = { id:'lure-frog', label:'Frog lure patient rise', reach:1, window:40,
  profile:[0.82,0.62,0.28,0.3], action:'hop', sink:0.08 };
export function apply(ctx){ return { ...ctx, window:ctx.window + 40 }; }
