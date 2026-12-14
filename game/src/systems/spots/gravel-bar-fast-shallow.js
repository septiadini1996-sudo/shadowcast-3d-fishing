// Gravel Bar: fast shallow strikes on ring one.
export const rule = { id:'gravel-bar', label:'Gravel Bar fast shallow', shadow:0, depth:-1, price:1.0 };
export function apply(ctx){ return { ...ctx, depth:ctx.depth - 1, ev:ctx.ev + 3 }; }
