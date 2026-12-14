// Reed Fen: reed gaps let the evening shadow run two metres longer.
export const rule = { id:'reed-fen', label:'Reed Fen lengthens shadow', shadow:2, depth:0, price:1.0 };
export function apply(ctx){ return { ...ctx, shadow:ctx.shadow + rule.shadow, note:'reed gaps' }; }
