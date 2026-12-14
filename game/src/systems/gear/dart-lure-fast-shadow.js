export const rule = { id:'lure-dart', label:'Dart lure fast shadow', reach:3, window:-30,
  profile:[1.25,0.34,0.5,0.16], action:'dart', sink:0.7 };
export function apply(ctx){ return { ...ctx, depth:ctx.depth + 2, window:ctx.window - 30 }; }
