// Stone Point: the tip drops over a stone shelf into colder water.
export const rule = { id:'stone-point', label:'Stone Point deepens tip', shadow:0, depth:1, price:1.04 };
export function apply(ctx){ return { ...ctx, depth:ctx.depth + rule.depth, note:'stone shelf' }; }
