// Feel: SAFE is the green centre the hands aim for.
export const rule = { id:'feel-safe', label:'Safe green centre', low:30, high:70 };
export function apply(ctx){ return { ...ctx, note:ctx.tension >= 30 && ctx.tension <= 70 ? 'SAFE' : 'edge' }; }
