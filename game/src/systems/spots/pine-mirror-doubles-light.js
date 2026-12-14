// Pine Mirror: still water doubles the light and sharpens the shadow edge.
export const rule = { id:'pine-mirror', label:'Pine Mirror doubles light', shadow:2, depth:1, price:1.08 };
export function apply(ctx){ return { ...ctx, shadow:ctx.shadow + 2, window:ctx.window + 25 }; }
