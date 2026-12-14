// Decision: REEL drains stamina and climbs tension.
export const rule = { id:'dec-reel', label:'Reel drains stamina', drain:9, climb:17 };
export function apply(ctx){ return { ...ctx, stamina:ctx.stamina - rule.drain, tension:ctx.tension + rule.climb }; }
