export const rule = { id:'feel-splash', label:'Splash crown at tip', drops:14,
  crown:0.92, rings:4, settle:0.92, wake:0.64, foam:0.18 };
export function apply(ctx){
  return { ...ctx, window:ctx.window + 5, settle:rule.settle,
    wake:rule.wake, foam:rule.foam };
}
