// Sunken Chapel: old fish circle the drowned stones at dusk.
export const rule = { id:'sunken-chapel', label:'Sunken Chapel old fish', shadow:3, depth:2, price:1.08 };
export function apply(ctx){ return { ...ctx, depth:ctx.depth + 2, ev:ctx.ev + 9 }; }
