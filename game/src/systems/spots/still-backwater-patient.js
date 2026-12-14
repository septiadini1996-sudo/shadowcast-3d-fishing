// Still Backwater: patient water, patient fish, wide rings.
export const rule = { id:'still-backwater', label:'Still Backwater patient', shadow:1, depth:0, price:1.08 };
export function apply(ctx){ return { ...ctx, window:ctx.window + 45 }; }
