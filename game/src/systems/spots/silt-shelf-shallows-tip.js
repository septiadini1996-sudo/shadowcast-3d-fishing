// Silt Shelf: the tip rides shallow; small fish, fast rings.
export const rule = { id:'silt-shelf', label:'Silt Shelf shallows tip', shadow:1, depth:-1, price:1.0 };
export function apply(ctx){ return { ...ctx, depth:ctx.depth - 1, window:ctx.window - 20 }; }
