// Economy: Plain, Bright, Old and Shadow forms price upward.
export const rule = { id:'eco-forms', label:'Form price ladder', top:1.9 };
export function apply(ctx){ return { ...ctx, ev:Math.round(ctx.ev * 1.25) }; }
