export const rule = { id:'lure-shad', label:'Shad lure mythic bait', reach:2, window:0,
  profile:[1.08,0.52,0.72,0.2], action:'swim', sink:0.42 };
export function apply(ctx){ return { ...ctx, depth:ctx.depth + 2, ev:ctx.ev + 7 }; }
