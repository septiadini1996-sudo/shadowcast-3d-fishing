// Otter Run: stirred prey makes predators careless.
export const rule = { id:'otter-run', label:'Otter Run stirs prey', shadow:1, depth:0, price:1.0 };
export function apply(ctx){ return { ...ctx, ev:ctx.ev + 5, window:ctx.window + 15 }; }
