// Species: twelve river fish where current bends shadow.
export const rule = { id:'sp-river', label:'River twelve', count:12, depth:14 };
export function apply(ctx){ return { ...ctx, bend:0.4 }; }
