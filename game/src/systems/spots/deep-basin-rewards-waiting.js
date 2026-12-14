// Deep Basin: waiting for a long shadow pays in basin species.
export const rule = { id:'deep-basin', label:'Deep Basin rewards waiting', shadow:3, depth:2, price:1.12 };
export function apply(ctx){ return { ...ctx, shadow:ctx.shadow + 3, depth:ctx.depth + 2 }; }
