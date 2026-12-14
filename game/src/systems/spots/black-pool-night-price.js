// Black Pool: night species and a buyer who pays for darkness.
export const rule = { id:'black-pool', label:'Black Pool night price', shadow:3, depth:1, price:1.04 };
export function apply(ctx){ return { ...ctx, shadow:ctx.shadow + 3, ev:ctx.ev + 7 }; }
