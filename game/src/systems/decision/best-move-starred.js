// Decision: the best move is starred and matches the cover PLAN.
export const rule = { id:'dec-best', label:'Best move starred', star:1 };
export function apply(ctx){ return { ...ctx, note:'★ BEST' }; }
