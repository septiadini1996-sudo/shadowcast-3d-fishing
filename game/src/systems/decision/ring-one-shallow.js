// Decision: shallow fish strike ring one; hook early or lose them.
export const rule = { id:'dec-ring1', label:'Ring one shallow', ring:1, depth:14 };
export function apply(ctx){ return { ...ctx, note:ctx.depth < rule.depth ? 'ring 1' : 'deeper' }; }
