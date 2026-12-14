// World: perspective projection scales by true depth.
export const rule = { id:'world-project', label:'Perspective projection', focal:560 };
export function apply(ctx){ return { ...ctx, depth:ctx.depth + 0 }; }
