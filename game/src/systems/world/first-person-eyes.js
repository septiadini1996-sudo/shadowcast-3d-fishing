// World: camera sits at the angler's eyes over the bow.
export const rule = { id:'world-eyes', label:'First person eyes', height:2.15 };
export function apply(ctx){ return { ...ctx, note:'eye height ' + rule.height }; }
