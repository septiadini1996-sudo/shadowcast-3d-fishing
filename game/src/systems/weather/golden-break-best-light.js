// Golden break: best light, longest shadow, richest buyer.
export const rule = { id:'golden-break', label:'Golden break best light', shadow:3, price:1.15 };
export function apply(ctx){ return { ...ctx, shadow:ctx.shadow + 3, ev:ctx.ev + 10 }; }
