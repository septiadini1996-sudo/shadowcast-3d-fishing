// Economy: bait is eaten, so every cast has a small cost.
export const rule = { id:'eco-bait', label:'Bait cost per cast', low:2, high:6 };
export function apply(ctx){ return { ...ctx, ev:ctx.ev - rule.low }; }
