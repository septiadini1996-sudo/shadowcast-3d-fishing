// Feel: SAFE is the green centre the hands aim for, 22-62 on the gauge,
// with CAUTION and DANGER mirrored on both sides.
export const rule = { id:'feel-safe', label:'Safe green centre', low:22, high:62 };
export function apply(ctx){
  return { ...ctx, note:ctx.tension >= rule.low && ctx.tension <= rule.high ? 'SAFE' : 'edge' };
}
