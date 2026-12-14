// Species: twelve night fish priced by falling light.
export const rule = { id:'sp-night', label:'Night twelve', count:12, depth:18 };
export function apply(ctx){ return { ...ctx, ev:ctx.ev + 5 }; }
