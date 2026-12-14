// World: painter sorting draws far shore before near bow.
export const rule = { id:'world-painter', label:'Painter depth sort', layers:9 };
export function apply(ctx){ return { ...ctx, note:'far to near' }; }
