// Dart silhouette: fast shadow, minnow hunters rise.
export const rule = { id:'lure-dart', label:'Dart lure fast shadow', reach:3, window:-30 };
export function apply(ctx){ return { ...ctx, depth:ctx.depth + 2, window:ctx.window - 30 }; }
