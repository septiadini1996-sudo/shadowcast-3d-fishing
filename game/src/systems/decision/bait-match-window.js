// Decision: matching bait widens the window and is eaten.
export const rule = { id:'dec-bait', label:'Bait match window', window:120 };
export function apply(ctx){ return { ...ctx, window:ctx.window + rule.window }; }
