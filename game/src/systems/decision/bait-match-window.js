export const rule = { id:'dec-bait', label:'Bait match window', window:120, score:7 };
export function apply(ctx){ return { ...ctx, window:ctx.window + rule.window }; }
