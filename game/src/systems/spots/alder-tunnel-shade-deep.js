// Alder Tunnel: shade makes a short shadow fish deep.
export const rule = { id:'alder-tunnel', label:'Alder Tunnel shade deep', shadow:-1, depth:1, price:1.12 };
export function apply(ctx){ return { ...ctx, depth:ctx.depth + 1, shadow:ctx.shadow - 1 }; }
