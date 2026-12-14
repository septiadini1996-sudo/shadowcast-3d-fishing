export const rule = { id:'reed-fen', label:'Reed Fen lengthens shadow', shadow:2, depth:0, price:1.0,
  cover:0.82, window:0, hue:112 };
export function apply(ctx){ return { ...ctx, shadow:ctx.shadow + rule.shadow, cover:rule.cover, note:'reed gaps' }; }
